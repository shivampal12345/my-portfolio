'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type AdminHeaderProps = {
  title: string;
  onRefresh?: () => void;
  onLogout: () => void;
};

const navItems = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/projects', label: 'Projects' },
  { href: '/admin/skills', label: 'Skills' },
  { href: '/admin/contacts', label: 'Contact Mails' },
];

export default function AdminHeader({ title, onRefresh, onLogout }: AdminHeaderProps) {
  const pathname = usePathname();

  return (
    <header className="bg-gray-900 border border-gray-700 rounded-xl p-4 md:p-5 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h1 className="text-2xl md:text-3xl font-bold text-white">{title}</h1>
        <div className="flex items-center gap-2">
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 transition-colors"
            >
              Refresh
            </button>
          )}
          <button
            type="button"
            onClick={onLogout}
            className="px-4 py-2 rounded bg-red-600 hover:bg-red-500 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <nav className="flex flex-wrap gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 rounded text-sm transition-colors ${
                isActive ? 'bg-cyan-600 text-white' : 'bg-gray-800 text-gray-200 hover:bg-gray-700'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
