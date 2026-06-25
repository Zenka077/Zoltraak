import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const video = await db.video.findUnique({
      where: { id: id },
    });

    if (!video) {
      return NextResponse.json(
        { success: false, error: 'Video not found' },
        { status: 404 }
      );
    }

    // Increment views count
    const updated = await db.video.update({
      where: { id: id },
      data: { viewsCount: { increment: 1 } },
    });

    return NextResponse.json(
      { success: true, data: { views: updated.viewsCount } },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Increment views error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
