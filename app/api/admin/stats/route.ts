import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkAdminAccess, forbiddenAdmin } from '@/lib/admin';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { isAdmin, user, error } = await checkAdminAccess(request);

    if (!isAdmin) {
      return forbiddenAdmin();
    }

    const [totalUsers, totalVideos, totalComments, totalViews] = await Promise.all([
      db.user.count(),
      db.video.count(),
      db.videoComment.count(),
      db.video.aggregate({
        _sum: { viewsCount: true },
      }),
    ]);

    const recentVideos = await db.video.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { username: true } },
      },
    });

    const topVideos = await db.video.findMany({
      take: 5,
      orderBy: { viewsCount: 'desc' },
      include: {
        user: { select: { username: true } },
      },
    });

    const stats = {
      totalUsers,
      totalVideos,
      totalComments,
      totalViews: totalViews._sum.viewsCount || 0,
      recentVideos,
      topVideos,
    };

    return NextResponse.json(
      { success: true, data: stats },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Admin stats error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
