'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Home', href: '/', icon: '🏠' },
  { name: 'Explore', href: '/explore', icon: '🔍' },
  { name: 'Upload', href: '/studio', icon: '+' },
  { name: 'Saved', href: '/saved', icon: '❤️' },
  { name: 'Profile', href: '/profile', icon: '👤' },
];

export function BottomNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-card border-t border-slate-800 z-40">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <div
              className={`flex flex-col items-center gap-1 px-4 py-2 transition-all ${
                isActive(item.href)
                  ? 'text-violet-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className={item.icon === '+' ? 'text-2xl font-bold' : 'text-xl'}>
                {item.icon}
              </span>
              <span className="text-xs font-medium">{item.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </nav>
  );
}
