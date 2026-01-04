// In-memory storage for pending orders (before payment confirmation)
// This replaces temp_checkouts Firestore collection
// Note: In Vercel serverless, the Map clears automatically when functions restart

interface PendingOrderData {
  email: string;
  surveyData: {
    recipientName: string;
    recipientType: string;
    genre: string;
    qualities: string;
    memories: string;
    specialMessage: string;
  };
  createdAt: Date;
}

// Map to store pending orders: orderId -> orderData
const pendingOrders = new Map<string, PendingOrderData>();

export function storePendingOrder(orderId: string, email: string, surveyData: any): void {
  pendingOrders.set(orderId, {
    email,
    surveyData,
    createdAt: new Date(),
  });
}

export function getPendingOrder(orderId: string): PendingOrderData | undefined {
  return pendingOrders.get(orderId);
}

export function deletePendingOrder(orderId: string): boolean {
  return pendingOrders.delete(orderId);
}
