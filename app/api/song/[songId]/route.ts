import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';

export async function GET(request: Request, context: { params: Promise<{ songId: string }> }) {
  try {
    const { songId } = await context.params;

    if (!songId) {
      return NextResponse.json({ error: 'Song ID is required' }, { status: 400 });
    }

    // Handle demo mode
    if (songId === 'demo') {
      return NextResponse.json({
        recipientName: "Amanda",
        title: "A Song for Amanda",
        songFileUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        status: 'completed'
      });
    }

    const docRef = db.collection('orders').doc(songId);
    const doc = await docRef.get();

    if (!doc.exists) {
      return NextResponse.json({ error: 'Song not found' }, { status: 404 });
    }

    const data = doc.data();

    // Only return public-safe data needed for the player
    const songData = {
      orderId: data?.orderId,
      recipientName: data?.recipientName,
      title: `A Song for ${data?.recipientName}`, // Or a stored title if available
      songFileUrl: data?.songFileUrl,
      status: data?.songStatus,
      createdAt: data?.createdAt?.toDate().toISOString()
    };

    return NextResponse.json(songData);

  } catch (error) {
    console.error('Error fetching song:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
