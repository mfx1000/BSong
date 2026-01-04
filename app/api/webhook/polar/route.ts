import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { getPendingOrder, deletePendingOrder } from '@/lib/pendingOrders';
import * as admin from 'firebase-admin';
import { validateEvent, WebhookVerificationError } from '@polar-sh/sdk/webhooks';

export async function POST(request: Request) {
  const bodyText = await request.text();
  const headers = request.headers;
  const secret = process.env.POLAR_WEBHOOK_SECRET;

  // Debug logging
  console.log('Webhook headers received:', {
    'webhook-id': headers.get('webhook-id'),
    'webhook-timestamp': headers.get('webhook-timestamp'),
    'webhook-signature': headers.get('webhook-signature')?.substring(0, 20) + '...',
    hasSecret: !!secret
  });

  if (!secret) {
    console.error('Missing webhook secret');
    return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
  }

  // Convert headers to plain object for Polar SDK
  const headerObject = {
    'webhook-id': headers.get('webhook-id') || '',
    'webhook-timestamp': headers.get('webhook-timestamp') || '',
    'webhook-signature': headers.get('webhook-signature') || ''
  };

  // Verify webhook signature using Polar SDK
  let event;
  try {
    // The validateEvent function handles all the signature verification
    event = validateEvent(bodyText, headerObject, secret);
    
    console.log('✅ Webhook signature verified successfully');
  } catch (error) {
    console.error("❌ Webhook signature verification failed:", error);
    
    // Return 403 for verification failures (not 401)
    if (error instanceof WebhookVerificationError) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
    }
    
    return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
  }

  console.log(`📨 Webhook event: ${event.type}`);

  // Handle checkout created events (when checkout is opened)
  if (event.type === 'checkout.created') {
    const checkoutStatus = event.data?.status;
    const orderId = event.data?.metadata?.orderId;
    
    console.log(`🔍 Checkout created with status: ${checkoutStatus}, Order ID: ${orderId || 'not found'}`);
    
    if (checkoutStatus === 'open') {
      console.log('💡 Checkout opened but not paid yet - waiting for payment completion');
      return NextResponse.json({ received: true, message: 'Checkout opened, waiting for payment' });
    } else {
      console.log(`ℹ️  Unhandled checkout status: ${checkoutStatus}`);
    }
  }
  
  // Handle order paid events (when payment succeeds)
  else if (event.type === 'order.paid') {
    console.log('🎉 Payment succeeded! Processing order...');
    
    const orderId = event.data?.metadata?.orderId;
    
    if (!orderId) {
      console.error('❌ No orderId found in order.paid webhook metadata');
      return NextResponse.json({ error: 'No orderId in metadata' }, { status: 400 });
    }

    console.log(`🔍 Order ID from order.paid: ${orderId}`);

    try {
      // Retrieve Survey Data from In-Memory Storage
      const pendingOrder = getPendingOrder(orderId);

      if (!pendingOrder) {
        console.warn(`⚠️  Pending order not found for ${orderId} - already processed or expired`);
        return NextResponse.json({ warning: 'Pending order not found' });
      }

      const { email, surveyData } = pendingOrder;
      console.log(`📝 Found pending order for ${email} - saving to database`);

      // Save to Permanent 'orders' Collection in Firestore
      const orderData = {
        orderId,
        customerEmail: email,
        recipientName: surveyData.recipientName,
        recipientType: surveyData.recipientType,
        genre: surveyData.genre,
        qualities: surveyData.qualities,
        memories: surveyData.memories,
        specialMessage: surveyData.specialMessage,
        paymentStatus: 'paid',
        amountPaid: event.data.amount / 100,
        songStatus: 'pending',
        songFileUrl: null,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        paidAt: admin.firestore.FieldValue.serverTimestamp(),
        polarCheckoutId: event.data.checkout?.id || event.data.id,
        polarOrderId: event.data.id
      };

      await db.collection('orders').doc(orderId).set(orderData);
      console.log(`✅ Order ${orderId} saved to Firestore orders collection`);

      // Clean up from Memory
      deletePendingOrder(orderId);
      console.log(`🗑️  Cleaned up pending order ${orderId}`);

      // Trigger Admin Notification Webhook (Make.com)
      const adminWebhookUrl = process.env.ADMIN_NOTIFICATION_WEBHOOK_URL;
      
      if (adminWebhookUrl) {
        try {
          console.log(`🔔 Triggering admin notification webhook for ${orderId}`);
          
          const webhookPayload = {
            event: 'order_received',
            orderId: orderId,
            customerEmail: email,
            recipientName: surveyData.recipientName,
            recipientType: surveyData.recipientType,
            genre: surveyData.genre,
            qualities: surveyData.qualities,
            memories: surveyData.memories,
            specialMessage: surveyData.specialMessage,
            amountPaid: event.data.amount / 100,
            timestamp: new Date().toISOString()
          };

          const response = await fetch(adminWebhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(webhookPayload)
          });

          if (response.ok) {
            console.log(`✅ Admin notification webhook triggered successfully for ${orderId}`);
          } else {
            console.warn(`⚠️  Admin notification webhook returned ${response.status} for ${orderId}`);
          }
        } catch (webhookError) {
          console.error(`❌ Failed to trigger admin webhook for ${orderId}:`, webhookError);
          // Don't fail the entire process if webhook fails
        }
      } else {
        console.log('ℹ️  No ADMIN_NOTIFICATION_WEBHOOK_URL configured - skipping automation');
      }

    } catch (error) {
      console.error('❌ Webhook processing error:', error);
      return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
    }
  }
  
  else {
    console.log(`ℹ️  Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
