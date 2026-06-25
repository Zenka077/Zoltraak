'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import axios from 'axios';

interface User {
  id: string;
  email: string;
  username: string;
}

export function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in by making an API call
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await axios.get('/api/auth/me');
      if (response.data.success) {
        setUser(response.data.data);
      }
    } catch (error) {
      // User not logged in
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout');
      setUser(null);
      router.push('/');
      router.refresh();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-slate-800/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="font-black text-2xl gradient-text">
            Zoltraak
          </Link>

          {/* Search Bar */}
          <div className="hidden md:block flex-1 mx-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const query = (e.currentTarget.elements.namedItem('search') as HTMLInputElement)?.value;
                if (query) {
                  router.push(`/search?q=${encodeURIComponent(query)}`);
                }
              }}
            >
              <input
                type="search"
                name="search"
                placeholder="Search videos, creators..."
                className="input-premium w-full"
              />
            </form>
          </div>

          {/* Auth Buttons */}
          <div className="flex gap-3 items-center">
            {!loading && user ? (
              <>
                <Link href="/studio">
                  <button className="btn-secondary hidden sm:inline-flex items-center gap-2">
                    <span>+</span>
                    Upload
                  </button>
                </Link>
                <Link href={`/user/${user.username}`}>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center cursor-pointer hover:ring-2 ring-violet-400 transition-all">
                    <span className="text-white font-semibold text-sm">
                      {user.username[0].toUpperCase()}
                    </span>
                  </div>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="btn-ghost text-sm"
                >
                  Logout
                </button>
              </>
            ) : !loading ? (
              <>
                <Link href="/auth/login">
                  <button className="btn-ghost">Login</button>
                </Link>
                <Link href="/auth/register">
                  <button className="btn-primary">Sign Up</button>
                </Link>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
}
