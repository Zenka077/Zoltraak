import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const token = request.cookies.get('authToken')?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded || typeof decoded === 'string') {
      return NextResponse.json(
        { success: false, error: 'Invalid token' },
        { status: 401 }
      );
    }

    const videoId = id;
    const userId = decoded.id;

    const existing = await db.savedVideo.findUnique({
      where: { userId_videoId: { userId, videoId } },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: 'Video already saved' },
        { status: 409 }
      );
    }

    const saved = await db.savedVideo.create({
      data: { userId, videoId },
    });

    return NextResponse.json(
      { success: true, data: saved },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] Save video error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save video' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const token = request.cookies.get('authToken')?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded || typeof decoded === 'string') {
      return NextResponse.json(
        { success: false, error: 'Invalid token' },
        { status: 401 }
      );
    }

    const videoId = id;
    const userId = decoded.id;

    await db.savedVideo.delete({
      where: { userId_videoId: { userId, videoId } },
    });

    return NextResponse.json(
      { success: true, data: { message: 'Video removed from saved' } },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Unsave video error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to unsave video' },
      { status: 500 }
    );
  }
}
