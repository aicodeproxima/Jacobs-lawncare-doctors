'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase/client';
import { LayoutDashboard, Image as ImageIcon, Calendar, LogOut, Menu, X, User } from 'lucide-react';

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
  }, []);

  // Login page renders standalone (no shell)
  if (pathname === '/admin/login') return <>{children}</>;

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const nav = [
    { href: '/admin/leads', label: 'Leads', icon: LayoutDashboard },
    { href: '/admin/bookings', label: 'Bookings', icon: Calendar },
    { href: '/admin/gallery', label: 'Gallery', icon: ImageIcon },
    { href: '/admin/account', label: 'Account', icon: User },
  ];

  return (
    <div className="min-h-screen bg-cream text-forest">
      {/* Top bar */}
      <header className="bg-forest text-cream sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2 -ml-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <Link href="/admin/leads" className="font-serif text-xl sm:text-2xl text-gold">
              JLD Admin
            </Link>
          </div>
          <div className="flex items-center gap-4">
            {email && <span className="hidden sm:block text-sm text-cream/70">{email}</span>}
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 text-sm hover:text-gold transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar */}
        <aside
          className={`${
            mobileOpen ? 'block' : 'hidden'
          } md:block w-full md:w-56 bg-white md:bg-transparent md:border-r md:border-forest/10 md:min-h-[calc(100vh-64px)] py-4 px-3 absolute md:relative z-30`}
        >
          <nav className="space-y-1">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                    active ? 'bg-gold text-forest' : 'text-forest/70 hover:bg-forest/5'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 min-w-0">{children}</main>
      </div>
    </div>
  );
}
