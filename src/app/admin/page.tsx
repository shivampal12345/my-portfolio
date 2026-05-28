'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminHeader from './_components/AdminHeader';
import { adminApiRequest, logoutAdmin, useAdminAuth } from './_lib/admin-client';

export default function AdminPage() {
  const router = useRouter();
  const { checking, isAuthenticated, setIsAuthenticated } = useAdminAuth(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin(event: FormEvent) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await adminApiRequest('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      setIsAuthenticated(true);
      setPassword('');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to login');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLogout() {
    await logoutAdmin();
    setIsAuthenticated(false);
    router.replace('/admin');
  }

  if (checking) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <p className="text-cyan-400">Checking admin session...</p>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-xl p-6">
          <h1 className="text-2xl font-bold mb-2">Admin Login</h1>
          <p className="text-sm text-gray-400 mb-6">Use your admin credentials to manage projects, skills and contact mails.</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-600"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-600"
              required
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-orange-500 disabled:opacity-70"
            >
              {submitting ? 'Signing in...' : 'Access Admin'}
            </button>
          </form>

          {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminHeader title="Portfolio Admin" onLogout={handleLogout} />

        <section className="grid gap-4 md:grid-cols-3">
          <Link href="/admin/projects" className="bg-gray-900 border border-gray-700 rounded-xl p-5 hover:border-cyan-500 transition-colors">
            <h2 className="text-xl font-semibold text-white">Projects</h2>
            <p className="text-gray-300 mt-2">Create, edit, and delete projects. Update GitHub repo and live URLs directly.</p>
          </Link>

          <Link href="/admin/skills" className="bg-gray-900 border border-gray-700 rounded-xl p-5 hover:border-cyan-500 transition-colors">
            <h2 className="text-xl font-semibold text-white">Skills</h2>
            <p className="text-gray-300 mt-2">Manage your skill categories, names, levels, and icons.</p>
          </Link>

          <Link href="/admin/contacts" className="bg-gray-900 border border-gray-700 rounded-xl p-5 hover:border-cyan-500 transition-colors">
            <h2 className="text-xl font-semibold text-white">Contact Mails</h2>
            <p className="text-gray-300 mt-2">Review contact submissions, update status, and remove old messages.</p>
          </Link>
        </section>
      </div>
    </main>
  );
}
