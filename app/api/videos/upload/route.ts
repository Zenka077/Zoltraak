import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';
import { getCurrentUser } from '@/lib/auth';
import { videoUploadSchema } from '@/lib/validation';
import { uploadBlob } from '@/lib/blob';

export const maxDuration = 300; // 5 minutes for large uploads

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const videoFile = formData.get('video') as File;
    const thumbnailFile = formData.get('thumbnail') as File | null;
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const categoryId = formData.get('categoryId') as string;
    const tagsJson = formData.get('tags') as string;
    const isPrivate = formData.get('isPrivate') === 'true';

    if (!videoFile) {
      return NextResponse.json(
        { success: false, error: 'Video file is required' },
        { status: 400 }
      );
    }

    // Validate inputs
    const validation = videoUploadSchema.safeParse({
      title,
      description,
      categoryId,
      isPrivate,
    });

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    // Upload video to Vercel Blob
    console.log('[v0] Uploading video:', videoFile.name);
    const videoUrl = await uploadBlob(
      videoFile,
      `${Date.now()}-${videoFile.name}`,
      `videos/${user.id}`
    );

    let thumbnailUrl = null;
    if (thumbnailFile) {
      console.log('[v0] Uploading thumbnail:', thumbnailFile.name);
      thumbnailUrl = await uploadBlob(
        thumbnailFile,
        `${Date.now()}-${thumbnailFile.name}`,
        `thumbnails/${user.id}`
      );
    }

    // Create video record
    const video = await db.video.create({
      data: {
        userId: user.id,
        title: validation.data.title,
        description: validation.data.description || '',
        categoryId: validation.data.categoryId,
        isPrivate: validation.data.isPrivate,
        videoUrl,
        thumbnailUrl,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatarUrl: true,
          },
        },
      },
    });

    // Handle tags
    if (tagsJson) {
      try {
        const tags = JSON.parse(tagsJson) as string[];
        for (const tagName of tags.slice(0, 10)) {
          let tag = await db.tag.findUnique({
            where: { name: tagName.toLowerCase() },
          });

          if (!tag) {
            tag = await db.tag.create({
              data: { name: tagName.toLowerCase() },
            });
          }

          await db.videoTag.create({
            data: {
              videoId: video.id,
              tagId: tag.id,
            },
          });
        }
      } catch (error) {
        console.error('[v0] Error creating tags:', error);
      }
    }

    // Update user video count
    await db.user.update({
      where: { id: user.id },
      data: { videosCount: { increment: 1 } },
    });

    return NextResponse.json(
      { success: true, data: video },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] Upload video error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to upload video' },
      { status: 500 }
    );
  }
}
