import { NextRequest, NextResponse } from 'next/server';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const docRef = await addDoc(collection(db, 'contactRequests'), {
      ...body,
      status: 'pending',
      createdAt: serverTimestamp(),
    });

    // TODO: Send email notification

    return NextResponse.json(
      { id: docRef.id, message: 'Contact request sent successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating contact request:', error);
    return NextResponse.json(
      { error: 'Failed to send contact request' },
      { status: 500 }
    );
  }
}