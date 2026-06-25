import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');

    const videos = await db.video.findMany({
      take: limit,
      skip: offset,
      where: { isPrivate: false },
      orderBy: [
        { likesCount: 'desc' },
        { viewsCount: 'desc' },
        { createdAt: 'desc' },
      ],
      include: {
        user: { select: { id: true, username: true, avatarUrl: true } },
        category: true,
      },
    });

    const total = await db.video.count({
      where: { isPrivate: false },
    });

    return NextResponse.json(
      {
        success: true,
        data: videos,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Trending error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch trending videos' },
      { status: 500 }
    );
  }
}
