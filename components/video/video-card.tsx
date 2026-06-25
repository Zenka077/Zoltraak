'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';

interface VideoCardProps {
  id: string;
  title: string;
  thumbnail?: string | null;
  views: number;
  likes: number;
  createdAt: Date | string;
  user: {
    username: string;
    avatarUrl?: string | null;
  };
}

export function VideoCard({
  id,
  title,
  thumbnail,
  views,
  likes,
  createdAt,
  user,
}: VideoCardProps) {
  const publishedAt = new Date(createdAt);
  const timeAgo = formatDistanceToNow(publishedAt, { addSuffix: true });

  return (
    <Link href={`/video/${id}`}>
      <div className="group cursor-pointer">
        {/* Thumbnail */}
        <div className="video-card mb-4 relative overflow-hidden">
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt={title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full aspect-video flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
              <svg className="w-16 h-16 text-slate-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
            </div>
          )}
          
          {/* Overlay */}
          <div className="video-card-overlay">
            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-16 h-16 rounded-full bg-violet-600 flex items-center justify-center shadow-2xl">
                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="badge-secondary text-xs">
              {views.toLocaleString()} views
            </div>
          </div>

          {/* Duration/Info */}
          <div className="absolute bottom-3 right-3 badge-primary">
            {timeAgo}
          </div>
        </div>

        {/* Video Info */}
        <div className="space-y-3">
          {/* Title */}
          <div>
            <h3 className="font-bold text-sm line-clamp-2 group-hover:text-violet-300 transition">
              {title}
            </h3>
          </div>

          {/* Channel and Metadata */}
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full flex-shrink-0 overflow-hidden ring-2 ring-slate-800 group-hover:ring-violet-500 transition-all">
              {user.avatarUrl ? (
                <Image
                  src={user.avatarUrl}
                  alt={user.username}
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-violet-600 to-cyan-600 text-white text-xs font-bold">
                  {user.username[0].toUpperCase()}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-200 truncate hover:text-violet-300">
                {user.username}
              </p>
              <p className="text-xs text-slate-400">
                {likes.toLocaleString()} likes
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
