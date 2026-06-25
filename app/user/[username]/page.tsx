'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { VideoCard } from '@/components/video/video-card';
import { Button } from '@/components/ui/button';
import axios from 'axios';

interface UserProfile {
  id: string;
  username: string;
  bio: string | null;
  avatarUrl: string | null;
  videosCount: number;
  followersCount: number;
  followingCount: number;
}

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

export default function UserProfilePage({
  params,
}: {
  params: { username: string };
}) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFollowing, setIsFollowing] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ id: string } | null>(null);

  useEffect(() => {
    checkAuth();
    fetchProfile();
  }, [params.username]);

  const checkAuth = async () => {
    try {
      const response = await axios.get('/api/auth/me');
      if (response.data.success) {
        setCurrentUser(response.data.data);
      }
    } catch {
      setCurrentUser(null);
    }
  };

  const fetchProfile = async () => {
    try {
      // In a real app, you'd fetch by username
      // For now, we'll use a placeholder endpoint
      setLoading(true);
      setError('');

      // This would be implemented as a real endpoint
      setProfile(null);
      setError('User profile page coming soon');
    } catch (err) {
      setError('Failed to load profile');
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
            <div className="h-40 bg-secondary rounded-lg" />
            <div className="h-8 bg-secondary rounded-lg w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">User Not Found</h1>
            <p className="text-muted-foreground">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-secondary rounded-lg p-8 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center text-3xl font-bold">
                {profile.username[0].toUpperCase()}
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">{profile.username}</h1>
                {profile.bio && (
                  <p className="text-muted-foreground max-w-lg mb-4">
                    {profile.bio}
                  </p>
                )}
                <div className="flex gap-6 text-sm">
                  <div>
                    <p className="font-semibold text-foreground">
                      {profile.videosCount}
                    </p>
                    <p className="text-muted-foreground">Videos</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {profile.followersCount.toLocaleString()}
                    </p>
                    <p className="text-muted-foreground">Followers</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {profile.followingCount.toLocaleString()}
                    </p>
                    <p className="text-muted-foreground">Following</p>
                  </div>
                </div>
              </div>
            </div>
            {currentUser && currentUser.id !== profile.id && (
              <Button
                onClick={() => setIsFollowing(!isFollowing)}
                variant={isFollowing ? 'outline' : 'default'}
              >
                {isFollowing ? 'Unfollow' : 'Follow'}
              </Button>
            )}
          </div>
        </div>

        {/* Videos Section */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Videos</h2>
          {videos.length === 0 ? (
            <div className="bg-secondary rounded-lg p-8 text-center">
              <p className="text-muted-foreground">
                This user hasn&apos;t uploaded any videos yet.
              </p>
            </div>
          ) : (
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
          )}
        </div>
      </main>
    </div>
  );
}
