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

    if (user.id === id) {
      return NextResponse.json(
        { success: false, error: 'Cannot follow yourself' },
        { status: 400 }
      );
    }

    const targetUser = await db.user.findUnique({
      where: { id: id },
    });

    if (!targetUser) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Check if already following
    const existingFollow = await db.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId: user.id,
          followingId: id,
        },
      },
    });

    if (existingFollow) {
      return NextResponse.json(
        { success: false, error: 'Already following' },
        { status: 400 }
      );
    }

    // Create follow
    await db.follow.create({
      data: {
        followerId: user.id,
        followingId: id,
      },
    });

    // Update follower/following counts
    await db.user.update({
      where: { id: user.id },
      data: { followingCount: { increment: 1 } },
    });

    await db.user.update({
      where: { id: id },
      data: { followersCount: { increment: 1 } },
    });

    // Create notification
    await db.notification.create({
      data: {
        recipientId: id,
        actorId: user.id,
        type: 'follow',
      },
    });

    return NextResponse.json(
      { success: true, data: { message: 'Followed successfully' } },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] Follow user error:', error);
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

    const follow = await db.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId: user.id,
          followingId: id,
        },
      },
    });

    if (!follow) {
      return NextResponse.json(
        { success: false, error: 'Not following' },
        { status: 404 }
      );
    }

    // Remove follow
    await db.follow.delete({
      where: {
        followerId_followingId: {
          followerId: user.id,
          followingId: id,
        },
      },
    });

    // Update follower/following counts
    await db.user.update({
      where: { id: user.id },
      data: { followingCount: { decrement: 1 } },
    });

    await db.user.update({
      where: { id: id },
      data: { followersCount: { decrement: 1 } },
    });

    return NextResponse.json(
      { success: true, data: { message: 'Unfollowed successfully' } },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Unfollow user error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
