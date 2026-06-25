'use client';

import { Navbar } from '@/components/layout/navbar';
import Link from 'next/link';

const CATEGORIES = [
  { name: 'Technology', icon: '💻' },
  { name: 'Gaming', icon: '🎮' },
  { name: 'Music', icon: '🎵' },
  { name: 'Sports', icon: '⚽' },
  { name: 'Education', icon: '📚' },
  { name: 'Entertainment', icon: '🎬' },
  { name: 'Travel', icon: '✈️' },
  { name: 'Food', icon: '🍕' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-16 sm:py-24 text-center">
          <div className="space-y-6 mb-12">
            <div className="inline-block">
              <div className="flex items-center justify-center gap-3 px-4 py-2 rounded-full glass-card border border-violet-500/30 mb-6">
                <span className="text-2xl">🎬</span>
                <span className="text-sm font-semibold text-violet-300">The Future of Video Sharing</span>
              </div>
            </div>
            <h1 className="text-5xl sm:text-6xl font-black gradient-text leading-tight">
              Share Your Story
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto">
              Create, discover, and connect with millions. Zoltraak is the platform where creativity meets community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/auth/register">
                <button className="btn-primary w-full sm:w-auto">
                  Start Creating
                </button>
              </Link>
              <Link href="#categories">
                <button className="btn-secondary w-full sm:w-auto">
                  Explore Videos
                </button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto py-8">
            <div className="glass-card p-4">
              <div className="text-2xl font-bold text-violet-400">0</div>
              <div className="text-sm text-slate-400">Videos</div>
            </div>
            <div className="glass-card p-4">
              <div className="text-2xl font-bold text-cyan-400">0</div>
              <div className="text-sm text-slate-400">Creators</div>
            </div>
            <div className="glass-card p-4">
              <div className="text-2xl font-bold text-pink-400">0</div>
              <div className="text-sm text-slate-400">Viewers</div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="categories" className="py-16 border-t border-slate-800">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-black mb-2">Browse Categories</h2>
            <p className="text-slate-400">Discover content across all your favorite topics</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category.name}
                href={`/category/${category.name.toLowerCase()}`}
              >
                <div className="glass-card p-6 text-center group hover:border-violet-500/50 cursor-pointer">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{category.icon}</div>
                  <span className="font-semibold text-slate-200">{category.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Section */}
        <section className="py-16 border-t border-slate-800">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-black mb-2">Trending Now</h2>
            <p className="text-slate-400">Latest and most popular content</p>
          </div>
          <div className="glass-card p-12 text-center">
            <div className="text-5xl mb-4">🚀</div>
            <p className="text-slate-300 mb-6 text-lg">
              No videos uploaded yet. Be the first creator on Zoltraak!
            </p>
            <Link href="/auth/register">
              <button className="btn-primary">Create Your First Video</button>
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 border-t border-slate-800 mb-12">
          <div className="glass-card p-12 text-center bg-gradient-to-r from-violet-600/10 to-cyan-600/10 border-violet-500/20">
            <h3 className="text-3xl font-black mb-4">Ready to Start?</h3>
            <p className="text-slate-300 mb-8 max-w-xl mx-auto">
              Join thousands of creators and viewers sharing amazing content every day.
            </p>
            <Link href="/auth/register">
              <button className="btn-primary">Join Zoltraak Today</button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
