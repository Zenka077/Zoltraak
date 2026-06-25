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

    const playlist = await db.playlist.findUnique({
      where: { id: id },
    });

    if (!playlist) {
      return NextResponse.json(
        { success: false, error: 'Playlist not found' },
        { status: 404 }
      );
    }

    if (playlist.userId !== user.id) {
      return NextResponse.json(
        { success: false, error: 'Not authorized' },
        { status: 403 }
      );
    }

    const { videoId } = await request.json();

    if (!videoId) {
      return NextResponse.json(
        { success: false, error: 'videoId is required' },
        { status: 400 }
      );
    }

    // Check if video exists
    const video = await db.video.findUnique({
      where: { id: videoId },
    });

    if (!video) {
      return NextResponse.json(
        { success: false, error: 'Video not found' },
        { status: 404 }
      );
    }

    // Check if already in playlist
    const existing = await db.playlistVideo.findUnique({
      where: {
        playlistId_videoId: {
          playlistId: id,
          videoId,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: 'Video already in playlist' },
        { status: 400 }
      );
    }

    // Get max position
    const maxPosition = await db.playlistVideo.aggregate({
      where: { playlistId: id },
      _max: { position: true },
    });

    const playlistVideo = await db.playlistVideo.create({
      data: {
        playlistId: id,
        videoId,
        position: (maxPosition._max.position || 0) + 1,
      },
    });

    return NextResponse.json(
      { success: true, data: playlistVideo },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] Add video to playlist error:', error);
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

    const playlist = await db.playlist.findUnique({
      where: { id: id },
    });

    if (!playlist) {
      return NextResponse.json(
        { success: false, error: 'Playlist not found' },
        { status: 404 }
      );
    }

    if (playlist.userId !== user.id) {
      return NextResponse.json(
        { success: false, error: 'Not authorized' },
        { status: 403 }
      );
    }

    const { videoId } = await request.json();

    if (!videoId) {
      return NextResponse.json(
        { success: false, error: 'videoId is required' },
        { status: 400 }
      );
    }

    await db.playlistVideo.deleteMany({
      where: {
        playlistId: id,
        videoId,
      },
    });

    return NextResponse.json(
      { success: true, data: { message: 'Video removed from playlist' } },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Remove video from playlist error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
