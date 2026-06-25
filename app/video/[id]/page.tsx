'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { VideoPlayer } from '@/components/video/video-player';
import axios from 'axios';

interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string | null;
  viewsCount: number;
  likesCount: number;
  commentsCount: number;
  category: string;
  createdAt: string;
  user: {
    id: string;
    username: string;
    avatarUrl: string | null;
  };
}

export default function VideoDetailPage({ params }: { params: { id: string } }) {
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await axios.get(`/api/videos/${params.id}`);
        if (response.data.success) {
          setVideo(response.data.data);
          // Increment view count
          await axios.post(`/api/videos/${params.id}/views`);
        } else {
          setError('Video not found');
        }
      } catch (err) {
        setError('Failed to load video');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchVideo();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="aspect-video bg-secondary rounded-lg" />
            <div className="h-8 bg-secondary rounded-lg w-2/3" />
            <div className="h-4 bg-secondary rounded-lg w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Video Not Found</h1>
            <p className="text-muted-foreground">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const publishedDate = new Date(video.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <VideoPlayer videoUrl={video.videoUrl} title={video.title} />

            {/* Video Info */}
            <div className="space-y-4">
              <h1 className="text-3xl font-bold">{video.title}</h1>

              {/* Channel Info */}
              <div className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                    {video.user.username[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold">{video.user.username}</p>
                    <p className="text-sm text-muted-foreground">
                      Creator
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  {/* Like Button would go here - Phase 3 */}
                  <button className="px-6 py-2 border rounded-lg hover:bg-secondary transition">
                    Share
                  </button>
                  <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
                    Subscribe
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-6 text-sm text-muted-foreground">
                <div>
                  <p className="font-semibold text-foreground">
                    {video.viewsCount.toLocaleString()}
                  </p>
                  <p>Views</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {video.likesCount.toLocaleString()}
                  </p>
                  <p>Likes</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {publishedDate}
                  </p>
                  <p>Published</p>
                </div>
              </div>

              {/* Description */}
              {video.description && (
                <div className="bg-secondary rounded-lg p-4">
                  <p className="text-sm whitespace-pre-wrap">{video.description}</p>
                </div>
              )}

              {/* Category */}
              {video.category && (
                <div>
                  <span className="inline-block px-3 py-1 bg-secondary rounded-full text-sm">
                    {video.category}
                  </span>
                </div>
              )}
            </div>

            {/* Comments Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Comments ({video.commentsCount})</h2>
              <div className="bg-secondary rounded-lg p-4 text-center text-muted-foreground">
                <p>Comments section coming in Phase 3</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-secondary rounded-lg p-4">
              <h3 className="font-semibold mb-4">Recommended</h3>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground text-center">
                  Recommendations coming soon
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
