'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Sidebar } from '@/components/layout/sidebar';
import { BottomNav } from '@/components/layout/bottom-nav';
import { VideoCard } from '@/components/video/video-card';
import { EmptyState, LoadingState } from '@/components/ui/states';
import axios from 'axios';

interface Category {
  id: string;
  name: string;
  icon: string;
}

interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
  categoryId?: string | null;
  viewsCount: number;
  likesCount: number;
  createdAt: string;
  user: { username: string; avatarUrl?: string };
}

export default function ExplorePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [catsRes, videosRes] = await Promise.all([
          axios.get('/api/categories'),
          axios.get('/api/videos?limit=20'),
        ]);

        if (catsRes.data.success) {
          setCategories(catsRes.data.data);
        }
        if (videosRes.data.success) {
          setVideos(videosRes.data.data);
        }
      } catch (error) {
        console.error('[v0] Explore load error:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredVideos = selectedCategory
    ? videos.filter((v) => v.categoryId === selectedCategory)
    : videos;

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <Navbar />
      <Sidebar />
      <BottomNav />

      <main className="ml-0 md:ml-64 pt-20">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Categories */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Browse Categories</h2>
            <div className="flex gap-3 overflow-x-auto pb-4">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === null
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                    selectedCategory === cat.id
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  <span>{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Videos Grid */}
          {loading ? (
            <LoadingState message="Discovering videos..." />
          ) : filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
              {filteredVideos.map((video) => (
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
          ) : (
            <EmptyState
              title="No videos in this category"
              description="Check back later for new content"
              icon="🎬"
            />
          )}
        </div>
      </main>
    </div>
  );
}
