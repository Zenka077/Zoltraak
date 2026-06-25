import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';
import { getCurrentUser } from '@/lib/auth';
import { playlistSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const validation = playlistSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    const playlist = await db.playlist.create({
      data: {
        userId: user.id,
        title: validation.data.title,
        description: validation.data.description || '',
        isPrivate: validation.data.isPrivate,
      },
    });

    return NextResponse.json(
      { success: true, data: playlist },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] Create playlist error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'userId is required' },
        { status: 400 }
      );
    }

    const playlists = await db.playlist.findMany({
      where: {
        userId,
        isPrivate: false,
      },
      include: {
        videos: {
          take: 1,
          select: { video: { select: { thumbnailUrl: true } } },
        },
        _count: {
          select: { videos: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    });

    const total = await db.playlist.count({
      where: {
        userId,
        isPrivate: false,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          playlists,
          pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit),
          },
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Get playlists error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
