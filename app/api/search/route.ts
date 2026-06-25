import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');
    const type = searchParams.get('type') || 'all'; // 'videos', 'users', 'all'
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const category = searchParams.get('category');
    const sortBy = searchParams.get('sortBy') || 'recent'; // 'recent', 'popular', 'trending'
    const skip = (page - 1) * limit;

    if (!q || q.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Search query must be at least 2 characters' },
        { status: 400 }
      );
    }

    const searchTerm = `%${q}%`;
    let results: any = { videos: [], users: [] };

    // Search videos
    if (type === 'videos' || type === 'all') {
      const whereClause: any = {
        isPrivate: false,
        OR: [
          { title: { contains: q } },
          { description: { contains: q } },
        ],
      };

      if (category) {
        whereClause.categoryId = category;
      }

      const orderBy: any = {};
      switch (sortBy) {
        case 'popular':
          orderBy.viewsCount = 'desc';
          break;
        case 'trending':
          orderBy.likesCount = 'desc';
          break;
        case 'recent':
        default:
          orderBy.createdAt = 'desc';
      }

      const videos = await db.video.findMany({
        where: whereClause,
        include: {
          user: {
            select: {
              username: true,
              avatarUrl: true,
            },
          },
        },
        orderBy,
        skip,
        take: limit,
      });

      const totalVideos = await db.video.count({ where: whereClause });

      results.videos = {
        data: videos,
        pagination: {
          page,
          limit,
          total: totalVideos,
          pages: Math.ceil(totalVideos / limit),
        },
      };
    }

    // Search users
    if (type === 'users' || type === 'all') {
      const users = await db.user.findMany({
        where: {
          OR: [
            { username: { contains: q } },
            { bio: { contains: q } },
          ],
        },
        select: {
          id: true,
          username: true,
          avatarUrl: true,
          bio: true,
          followersCount: true,
          videosCount: true,
        },
        skip,
        take: limit,
      });

      const totalUsers = await db.user.count({
        where: {
          OR: [
            { username: { contains: q } },
            { bio: { contains: q } },
          ],
        },
      });

      results.users = {
        data: users,
        pagination: {
          page,
          limit,
          total: totalUsers,
          pages: Math.ceil(totalUsers / limit),
        },
      };
    }

    return NextResponse.json(
      {
        success: true,
        data: results,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Search error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
