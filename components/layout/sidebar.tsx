'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navItems = [
  { name: 'Home', href: '/', icon: '🏠' },
  { name: 'Explore', href: '/explore', icon: '🔍' },
  { name: 'Trending', href: '/trending', icon: '🔥' },
  { name: 'Subscriptions', href: '/subscriptions', icon: '🔔' },
];

const userItems = [
  { name: 'My Channel', href: '/channel', icon: '👤' },
  { name: 'Saved Videos', href: '/saved', icon: '❤️' },
  { name: 'Watch History', href: '/history', icon: '⏱️' },
  { name: 'Playlists', href: '/playlists', icon: '📋' },
];

const adminItems = [
  { name: 'Admin Dashboard', href: '/admin/dashboard', icon: '⚙️' },
  { name: 'Manage Videos', href: '/admin/videos', icon: '📹' },
  { name: 'Manage Users', href: '/admin/users', icon: '👥' },
  { name: 'Reports', href: '/admin/reports', icon: '⚠️' },
];

interface SidebarProps {
  isAdmin?: boolean;
}

export function Sidebar({ isAdmin = false }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  const NavLink = ({ name, href, icon }: { name: string; href: string; icon: string }) => (
    <Link href={href}>
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all mb-2 ${
          isActive(href)
            ? 'bg-violet-600/20 border-l-4 border-violet-600 text-violet-300'
            : 'text-slate-300 hover:bg-slate-800/50'
        }`}
      >
        <span className="text-xl w-6">{icon}</span>
        {!isCollapsed && <span className="font-medium">{name}</span>}
      </div>
    </Link>
  );

  return (
    <aside
      className={`fixed left-0 top-16 bottom-0 glass-card border-r border-slate-800 overflow-y-auto transition-all duration-300 z-40 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-4 space-y-6">
        {/* Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center p-2 hover:bg-slate-800/50 rounded-lg transition"
          title={isCollapsed ? 'Expand' : 'Collapse'}
        >
          <span className="text-xl">{isCollapsed ? '→' : '←'}</span>
        </button>

        {/* Main Navigation */}
        <nav>
          {!isCollapsed && <h3 className="text-xs font-bold text-slate-400 px-4 mb-2">MAIN</h3>}
          {navItems.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        {/* User Navigation */}
        <nav>
          {!isCollapsed && <h3 className="text-xs font-bold text-slate-400 px-4 mb-2">LIBRARY</h3>}
          {userItems.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        {/* Admin Navigation */}
        {isAdmin && (
          <nav>
            {!isCollapsed && <h3 className="text-xs font-bold text-slate-400 px-4 mb-2">ADMIN</h3>}
            {adminItems.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
          </nav>
        )}
      </div>
    </aside>
  );
}
