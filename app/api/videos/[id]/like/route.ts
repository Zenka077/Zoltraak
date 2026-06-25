import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';
import { getCurrentUser } from '@/lib/auth';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const video = await db.video.findUnique({
      where: { id: id },
    });

    if (!video) {
      return NextResponse.json(
        { success: false, error: 'Video not found' },
        { status: 404 }
      );
    }

    // Check if already liked
    const existingLike = await db.videoLike.findUnique({
      where: {
        userId_videoId: {
          userId: user.id,
          videoId: id,
        },
      },
    });

    if (existingLike) {
      return NextResponse.json(
        { success: false, error: 'Already liked' },
        { status: 400 }
      );
    }

    // Add like
    await db.videoLike.create({
      data: {
        userId: user.id,
        videoId: id,
      },
    });

    // Update like count
    const updated = await db.video.update({
      where: { id: id },
      data: { likesCount: { increment: 1 } },
    });

    // Create notification
    if (video.userId !== user.id) {
      await db.notification.create({
        data: {
          recipientId: video.userId,
          actorId: user.id,
          type: 'like',
          videoId: id,
        },
      });
    }

    return NextResponse.json(
      { success: true, data: { likes: updated.likesCount } },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] Like video error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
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
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const like = await db.videoLike.findUnique({
      where: {
        userId_videoId: {
          userId: user.id,
          videoId: id,
        },
      },
    });

    if (!like) {
      return NextResponse.json(
        { success: false, error: 'Not liked' },
        { status: 404 }
      );
    }

    // Remove like
    await db.videoLike.delete({
      where: {
        userId_videoId: {
          userId: user.id,
          videoId: id,
        },
      },
    });

    // Update like count
    const updated = await db.video.update({
      where: { id: id },
      data: { likesCount: { decrement: 1 } },
    });

    return NextResponse.json(
      { success: true, data: { likes: updated.likesCount } },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Unlike video error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
