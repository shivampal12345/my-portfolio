'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminHeader from '../_components/AdminHeader';
import { adminApiRequest, logoutAdmin, useAdminAuth } from '../_lib/admin-client';

type Contact = {
  _id: string;
  name: string;
  email: string;
  message: string;
  status: 'pending' | 'sent' | 'failed';
  sentAt: string;
};

export default function AdminContactsPage() {
  const router = useRouter();
  const { checking, isAuthenticated } = useAdminAuth('/admin');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [contacts, setContacts] = useState<Contact[]>([]);

  async function loadContacts() {
    setLoading(true);
    setError('');
    try {
      const data = await adminApiRequest<Contact[]>('/api/contact');
      setContacts(data);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to load contacts');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isAuthenticated) {
      loadContacts();
    }
  }, [isAuthenticated]);

  async function handleLogout() {
    await logoutAdmin();
    router.replace('/admin');
  }

  async function updateStatus(id: string, status: Contact['status']) {
    try {
      await adminApiRequest('/api/contact', {
        method: 'PATCH',
        body: JSON.stringify({ id, status }),
      });
      await loadContacts();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to update status');
    }
  }

  async function deleteContact(id: string) {
    try {
      await adminApiRequest('/api/contact', {
        method: 'DELETE',
        body: JSON.stringify({ id }),
      });
      await loadContacts();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to delete contact');
    }
  }

  if (checking || !isAuthenticated) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <p className="text-cyan-400">Loading contact mails...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminHeader title="Contact Mails" onRefresh={loadContacts} onLogout={handleLogout} />

        {error && <p className="text-red-400 bg-red-900/20 border border-red-600 rounded-lg px-4 py-3">{error}</p>}

        <section className="bg-gray-900 border border-gray-700 rounded-xl p-5 space-y-3">
          <h2 className="text-xl font-semibold">Inbox</h2>
          {loading && <p className="text-cyan-400">Loading messages...</p>}
          {!loading && contacts.length === 0 && <p className="text-gray-300">No contact mails found.</p>}
          {contacts.map((contact) => (
            <article key={contact._id} className="border border-gray-700 rounded-lg p-4 space-y-3">
              <div>
                <p className="font-semibold text-white">{contact.name} ({contact.email})</p>
                <p className="text-sm text-gray-400">
                  {new Date(contact.sentAt).toLocaleString()}
                </p>
              </div>
              <p className="text-gray-200 whitespace-pre-wrap">{contact.message}</p>
              <div className="flex flex-wrap gap-2 items-center">
                <select
                  value={contact.status}
                  onChange={(event) => updateStatus(contact._id, event.target.value as Contact['status'])}
                  className="px-3 py-2 rounded bg-gray-800 border border-gray-600"
                >
                  <option value="pending">pending</option>
                  <option value="sent">sent</option>
                  <option value="failed">failed</option>
                </select>
                <button
                  type="button"
                  className="px-3 py-2 rounded bg-red-600 hover:bg-red-500 transition-colors"
                  onClick={() => deleteContact(contact._id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
