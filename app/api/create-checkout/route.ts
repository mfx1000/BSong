import { NextResponse } from 'next/server';
import { Polar } from '@polar-sh/sdk';
import { storePendingOrder } from '@/lib/pendingOrders';
import crypto from 'crypto';

// Initialize Polar with sandbox/production server
const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN!,
  server: process.env.POLAR_SERVER as 'sandbox' | 'production' || 'sandbox',
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, surveyData } = body;

    if (!email || !surveyData) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // 1. Generate Unique Order ID
    const timestamp = Date.now();
    const randomString = crypto.randomBytes(4).toString('hex');
    const orderId = `order_${timestamp}_${randomString}`;

    // 2. Store in memory (NOT Firestore) - will be saved to orders collection after payment
    storePendingOrder(orderId, email, surveyData);

    // 3. Create Polar Checkout Session
    const checkout = await polar.checkouts.create({
      products: [process.env.POLAR_PRODUCT_ID!],
      customerEmail: email,
      successUrl: `${process.env.NEXT_PUBLIC_URL}/success?order_id=${orderId}`,
      metadata: {
        orderId: orderId,
      }
    } as any); // Polar will use their default cancel behavior (back button on checkout page)

    return NextResponse.json({ 
      checkoutUrl: checkout.url, 
      orderId 
    });

  } catch (error: any) {
    console.error('Checkout creation error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error', details: error.message }, 
      { status: 500 }
    );
  }
}
