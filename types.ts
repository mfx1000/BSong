export interface SurveyData {
  recipientType: string;
  recipientName: string;
  genre: string;
  qualities: string;
  memories: string;
  specialMessage: string;
  email: string;
}

export interface Order extends SurveyData {
  orderId: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  songStatus: 'pending' | 'in_progress' | 'completed' | 'delivered';
  amountPaid: number;
  songFileUrl: string | null;
  createdAt: string; // ISO string for frontend simplicity
}

export interface SongData {
  orderId: string;
  recipientName: string;
  songFileUrl: string;
  createdAt: string;
  status: string;
}

export enum CheckoutStep {
  BASICS = 1,
  GENRE = 2,
  QUALITIES = 3,
  MEMORIES = 4,
  MESSAGE = 5,
  REVIEW = 6
}