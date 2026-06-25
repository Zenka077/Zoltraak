'use client';

import { useState, useRef } from 'react';
import axios from 'axios';
import { HeartParticle } from './heart-particle';

interface LikeButtonProps {
  videoId: string;
  initialLikes: number;
  onLikeChange?: (newCount: number) => void;
}

export function LikeButton({
  videoId,
  initialLikes,
  onLikeChange,
}: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [particlePosition, setParticlePosition] = useState<{ x: number; y: number } | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleLike = async (e: React.MouseEvent) => {
    if (!isLiked && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setParticlePosition({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }

    setLoading(true);
    try {
      if (isLiked) {
        await axios.delete(`/api/videos/${videoId}/like`);
        setLikes((prev) => prev - 1);
        setIsLiked(false);
      } else {
        await axios.post(`/api/videos/${videoId}/like`);
        setLikes((prev) => prev + 1);
        setIsLiked(true);
      }
      onLikeChange?.(isLiked ? likes - 1 : likes + 1);
    } catch (error) {
      console.error('Like action failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {particlePosition && <HeartParticle x={particlePosition.x} y={particlePosition.y} />}
      <button
        ref={buttonRef}
        onClick={handleLike}
        disabled={loading}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
          isLiked
            ? 'bg-pink-600/20 border border-pink-600/50 text-pink-300 hover:bg-pink-600/30'
            : 'btn-secondary hover:border-pink-500/50'
        } disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        <svg
          className={`w-5 h-5 transition-transform duration-300 ${isLiked ? 'scale-110' : ''}`}
          fill={isLiked ? 'currentColor' : 'none'}
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
        {likes > 0 && <span>{likes.toLocaleString()}</span>}
      </button>
    </>
  );
}
