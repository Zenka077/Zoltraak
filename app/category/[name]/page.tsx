'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { VideoCard } from '@/components/video/video-card';
import axios from 'axios';

interface Video {
  id: string;
  title: string;
  thumbnailUrl: string | null;
  viewsCount: number;
  likesCount: number;
  createdAt: string;
  user: {
    username: string;
    avatarUrl: string | null;
  };
}

export default function CategoryPage({ params }: { params: { name: string } }) {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);

  const categoryName = decodeURIComponent(params.name);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/videos', {
          params: {
            category: categoryName,
            page,
            limit: 20,
          },
        });

        if (response.data.success) {
          setVideos(response.data.data.videos);
        } else {
          setError('Failed to load videos');
        }
      } catch (err) {
        setError('Failed to load videos');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [categoryName, page]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 capitalize">
            {categoryName.toLowerCase()}
          </h1>
          <p className="text-muted-foreground">
            Browse videos in this category
          </p>
        </div>

        {/* Videos Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse space-y-2">
                <div className="aspect-video bg-secondary rounded-lg" />
                <div className="h-4 bg-secondary rounded-lg w-3/4" />
                <div className="h-3 bg-secondary rounded-lg w-1/2" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">{error}</p>
          </div>
        ) : videos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              No videos found in this category yet.
            </p>
            <p className="text-sm text-muted-foreground">
              Be the first to upload a video in this category!
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {videos.map((video) => (
                <VideoCard
                  key={video.id}
                  id={video.id}
                  title={video.title}
                  thumbnail={video.thumbnailUrl}
                  views={video.viewsCount}
                  likes={video.likesCount}
                  createdAt={video.createdAt}
                  user={video.user}
                />
              ))}
            </div>

            {/* Pagination */}
            {videos.length > 0 && (
              <div className="flex justify-center gap-4 mt-12">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border rounded-lg hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Previous
                </button>
                <span className="px-4 py-2">Page {page}</span>
                <button
                  onClick={() => setPage(page + 1)}
                  className="px-4 py-2 border rounded-lg hover:bg-secondary transition"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
