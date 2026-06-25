'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { LoadingState, ErrorState } from '@/components/ui/states';
import axios from 'axios';

interface DashboardStats {
  totalUsers: number;
  totalVideos: number;
  totalComments: number;
  totalViews: number;
  recentVideos: any[];
  topVideos: any[];
}

export default function AdminDashboardEnhanced() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const loadStats = async () => {
      try {
        const response = await axios.get('/api/admin/stats');
        if (response.data.success) {
          setStats(response.data.data);
        }
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to load stats');
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) return <LoadingState message="Loading dashboard..." />;
  if (error) return <ErrorState message={error} />;
  if (!stats) return <ErrorState message="No data available" />;

  const StatCard = ({ title, value, icon, color }: any) => (
    <div className={`glass-card p-6 border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-slate-100">{value.toLocaleString()}</p>
        </div>
        <div className="text-4xl opacity-50">{icon}</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-black mb-2">Admin Dashboard</h1>
          <p className="text-slate-400">Manage your platform</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-800">
          {['overview', 'users', 'videos', 'content'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 font-semibold capitalize transition ${
                activeTab === tab
                  ? 'border-b-2 border-violet-600 text-violet-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Users"
                value={stats.totalUsers}
                icon="👥"
                color="border-violet-600"
              />
              <StatCard
                title="Total Videos"
                value={stats.totalVideos}
                icon="📹"
                color="border-cyan-600"
              />
              <StatCard
                title="Total Comments"
                value={stats.totalComments}
                icon="💬"
                color="border-pink-600"
              />
              <StatCard
                title="Total Views"
                value={stats.totalViews}
                icon="👁️"
                color="border-emerald-600"
              />
            </div>

            {/* Recent & Top Videos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Videos */}
              <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-4">Recent Videos</h3>
                <div className="space-y-3">
                  {stats.recentVideos.map((video: any) => (
                    <div key={video.id} className="p-3 bg-slate-900/30 rounded-lg hover:bg-slate-900/50 transition cursor-pointer">
                      <p className="font-medium text-slate-200 line-clamp-1">{video.title}</p>
                      <p className="text-xs text-slate-400">
                        by {video.user.username} • {video.viewsCount} views
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Videos */}
              <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-4">Top Videos</h3>
                <div className="space-y-3">
                  {stats.topVideos.map((video: any) => (
                    <div key={video.id} className="p-3 bg-slate-900/30 rounded-lg hover:bg-slate-900/50 transition cursor-pointer">
                      <p className="font-medium text-slate-200 line-clamp-1">{video.title}</p>
                      <p className="text-xs text-slate-400">
                        by {video.user.username} • {video.viewsCount} views
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Tabs - Placeholder */}
        {['users', 'videos', 'content'].includes(activeTab) && (
          <div className="glass-card p-12 text-center">
            <p className="text-slate-400 text-lg">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} management coming soon
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
