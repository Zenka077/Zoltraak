'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { VideoCard } from '@/components/video/video-card';
import axios from 'axios';

export const dynamic = 'force-dynamic';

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

interface User {
  id: string;
  username: string;
  avatarUrl: string | null;
  bio: string | null;
  followersCount: number;
  videosCount: number;
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [videos, setVideos] = useState<Video[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'all' | 'videos' | 'users'>('all');
  const [sortBy, setSortBy] = useState('recent');

  useEffect(() => {
    if (query.length >= 2) {
      performSearch();
    }
  }, [query, sortBy]);

  const performSearch = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/search', {
        params: {
          q: query,
          type: 'all',
          sortBy,
        },
      });

      if (response.data.success) {
        setVideos(response.data.data.videos.data || []);
        setUsers(response.data.data.users.data || []);
      }
    } catch (err) {
      setError('Search failed');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getTabResults = () => {
    switch (tab) {
      case 'videos':
        return videos;
      case 'users':
        return users;
      case 'all':
      default:
        return [...videos, ...users];
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="pt-8 mb-8">
          <div className="mb-6">
            {query ? (
              <div>
                <h1 className="text-4xl font-black mb-2">
                  Results for <span className="gradient-text">&quot;{query}&quot;</span>
                </h1>
                <p className="text-slate-400">
                  Found {videos.length} videos and {users.length} creators
                </p>
              </div>
            ) : (
              <div className="text-center py-12">
                <h1 className="text-4xl font-black mb-2 gradient-text">What are you looking for?</h1>
                <p className="text-slate-400">Enter a search term to find videos and creators</p>
              </div>
            )}
          </div>

          {/* Filters */}
          {query && (
            <div className="flex gap-4 items-center flex-wrap pb-6 border-b border-slate-800">
              <div>
                <label className="text-sm font-semibold text-slate-300 mr-3">Sort:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 glass-card text-sm font-medium hover:border-violet-500/50 transition"
                >
                  <option value="recent">Most Recent</option>
                  <option value="popular">Most Views</option>
                  <option value="trending">Most Liked</option>
                </select>
              </div>
            </div>
          )}

          {/* Tabs */}
          {query && (
            <div className="flex gap-8 mb-8 mt-6">
              <button
                onClick={() => setTab('all')}
                className={`font-semibold pb-3 border-b-2 transition ${
                  tab === 'all'
                    ? 'border-violet-600 text-violet-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                All Results
              </button>
              <button
                onClick={() => setTab('videos')}
                className={`font-semibold pb-3 border-b-2 transition ${
                  tab === 'videos'
                    ? 'border-violet-600 text-violet-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Videos <span className="badge-primary ml-2">{videos.length}</span>
              </button>
              <button
                onClick={() => setTab('users')}
                className={`font-semibold pb-3 border-b-2 transition ${
                  tab === 'users'
                    ? 'border-violet-600 text-violet-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Creators <span className="badge-secondary ml-2">{users.length}</span>
              </button>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="space-y-3 animate-pulse">
                <div className="skeleton aspect-video rounded-xl" />
                <div className="skeleton h-4 rounded" />
                <div className="skeleton h-3 w-2/3 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Results */}
        {!loading && query ? (
          <>
            {tab === 'videos' || tab === 'all' ? (
              <div className="pb-12">
                {videos.length > 0 ? (
                  <div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  </div>
                ) : null}
              </div>
            ) : null}

            {tab === 'users' || tab === 'all' ? (
              <div className="pb-12">
                {users.length > 0 ? (
                  <div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {users.map((user) => (
                        <div
                          key={user.id}
                          className="glass-card p-6 text-center hover:border-violet-500/50 transition-all group"
                        >
                          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-600 to-cyan-600 text-white flex items-center justify-center text-3xl font-bold mx-auto mb-4 group-hover:ring-4 ring-violet-500/30 transition-all">
                            {user.username[0].toUpperCase()}
                          </div>
                          <h3 className="font-bold text-lg mb-2 text-slate-100">{user.username}</h3>
                          {user.bio && (
                            <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                              {user.bio}
                            </p>
                          )}
                          <div className="flex justify-around gap-2 mb-5 py-4 border-y border-slate-800">
                            <div className="text-center">
                              <p className="font-bold text-violet-400 text-lg">
                                {user.videosCount}
                              </p>
                              <p className="text-xs text-slate-400">Videos</p>
                            </div>
                            <div className="text-center">
                              <p className="font-bold text-cyan-400 text-lg">
                                {user.followersCount.toLocaleString()}
                              </p>
                              <p className="text-xs text-slate-400">Followers</p>
                            </div>
                          </div>
                          <button className="btn-secondary w-full text-sm">
                            View Profile
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {videos.length === 0 && users.length === 0 && (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <p className="text-xl text-slate-400 mb-2">
                  No results found for &quot;{query}&quot;
                </p>
                <p className="text-slate-500">Try searching with different keywords</p>
              </div>
            )}
          </>
        ) : null}
      </main>
    </div>
  );
}
