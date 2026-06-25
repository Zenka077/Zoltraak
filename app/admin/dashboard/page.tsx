'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import axios from 'axios';

interface Stats {
  totalUsers: number;
  totalVideos: number;
  totalComments: number;
  totalViews: number;
  recentVideos: any[];
  topVideos: any[];
}

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/admin/stats');
      if (response.data.success) {
        setStats(response.data.data);
      } else {
        setError('Failed to load stats');
      }
    } catch (err) {
      setError('Failed to load admin dashboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-secondary rounded-lg w-1/3" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 bg-secondary rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Platform statistics and management
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Stats Cards */}
        {stats && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {/* Total Users */}
              <div className="bg-secondary rounded-lg p-6">
                <p className="text-muted-foreground text-sm font-medium mb-2">
                  Total Users
                </p>
                <p className="text-4xl font-bold">{stats.totalUsers.toLocaleString()}</p>
              </div>

              {/* Total Videos */}
              <div className="bg-secondary rounded-lg p-6">
                <p className="text-muted-foreground text-sm font-medium mb-2">
                  Total Videos
                </p>
                <p className="text-4xl font-bold">{stats.totalVideos.toLocaleString()}</p>
              </div>

              {/* Total Comments */}
              <div className="bg-secondary rounded-lg p-6">
                <p className="text-muted-foreground text-sm font-medium mb-2">
                  Total Comments
                </p>
                <p className="text-4xl font-bold">{stats.totalComments.toLocaleString()}</p>
              </div>

              {/* Total Views */}
              <div className="bg-secondary rounded-lg p-6">
                <p className="text-muted-foreground text-sm font-medium mb-2">
                  Total Views
                </p>
                <p className="text-4xl font-bold">{stats.totalViews.toLocaleString()}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Videos */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Recent Videos</h2>
                <div className="bg-secondary rounded-lg overflow-hidden">
                  {stats.recentVideos.length === 0 ? (
                    <div className="p-6 text-center text-muted-foreground">
                      No videos yet
                    </div>
                  ) : (
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="px-6 py-3 text-left text-sm font-medium">
                            Title
                          </th>
                          <th className="px-6 py-3 text-left text-sm font-medium">
                            Creator
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.recentVideos.map((video) => (
                          <tr
                            key={video.id}
                            className="border-b hover:bg-background/50 transition cursor-pointer"
                          >
                            <td className="px-6 py-3 text-sm truncate">
                              {video.title}
                            </td>
                            <td className="px-6 py-3 text-sm">
                              {video.user.username}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* Top Videos */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Top Videos by Views</h2>
                <div className="bg-secondary rounded-lg overflow-hidden">
                  {stats.topVideos.length === 0 ? (
                    <div className="p-6 text-center text-muted-foreground">
                      No videos yet
                    </div>
                  ) : (
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="px-6 py-3 text-left text-sm font-medium">
                            Title
                          </th>
                          <th className="px-6 py-3 text-right text-sm font-medium">
                            Views
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.topVideos.map((video) => (
                          <tr
                            key={video.id}
                            className="border-b hover:bg-background/50 transition cursor-pointer"
                          >
                            <td className="px-6 py-3 text-sm truncate">
                              {video.title}
                            </td>
                            <td className="px-6 py-3 text-sm text-right">
                              {video.viewsCount.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>

            {/* Management Links */}
            <div className="mt-12 pt-8 border-t">
              <h2 className="text-2xl font-bold mb-4">Management</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <button className="p-4 bg-secondary rounded-lg hover:bg-primary hover:text-white transition text-center font-medium">
                  Manage Users
                </button>
                <button className="p-4 bg-secondary rounded-lg hover:bg-primary hover:text-white transition text-center font-medium">
                  Moderate Videos
                </button>
                <button className="p-4 bg-secondary rounded-lg hover:bg-primary hover:text-white transition text-center font-medium">
                  Platform Settings
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
