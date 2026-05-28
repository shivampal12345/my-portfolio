'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminHeader from '../_components/AdminHeader';
import { adminApiRequest, logoutAdmin, useAdminAuth } from '../_lib/admin-client';

type Skill = {
  _id: string;
  category: string;
  name: string;
  level: number;
  icon?: string;
};

const emptySkillForm = {
  name: '',
  category: '',
  level: 50,
  icon: '',
};

export default function AdminSkillsPage() {
  const router = useRouter();
  const { checking, isAuthenticated } = useAdminAuth('/admin');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [skills, setSkills] = useState<Skill[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptySkillForm);

  async function loadSkills() {
    setLoading(true);
    setError('');
    try {
      const data = await adminApiRequest<Skill[]>('/api/skills');
      setSkills(data);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to load skills');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isAuthenticated) {
      loadSkills();
    }
  }, [isAuthenticated]);

  async function handleLogout() {
    await logoutAdmin();
    router.replace('/admin');
  }

  async function saveSkill(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...(editingId ? { id: editingId } : {}),
      name: form.name.trim(),
      category: form.category.trim(),
      level: Number(form.level),
      icon: form.icon.trim() || undefined,
    };

    try {
      await adminApiRequest('/api/skills', {
        method: editingId ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      setEditingId(null);
      setForm(emptySkillForm);
      await loadSkills();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to save skill');
    } finally {
      setSaving(false);
    }
  }

  async function deleteSkill(id: string) {
    try {
      await adminApiRequest('/api/skills', {
        method: 'DELETE',
        body: JSON.stringify({ id }),
      });
      await loadSkills();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to delete skill');
    }
  }

  if (checking || !isAuthenticated) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <p className="text-cyan-400">Loading admin skills...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminHeader title="Manage Skills" onRefresh={loadSkills} onLogout={handleLogout} />

        {error && <p className="text-red-400 bg-red-900/20 border border-red-600 rounded-lg px-4 py-3">{error}</p>}

        <section className="bg-gray-900 border border-gray-700 rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit Skill' : 'Create Skill'}</h2>

          <form onSubmit={saveSkill} className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Skill name"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-600"
              required
            />
            <input
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
              placeholder="Category"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-600"
              required
            />
            <input
              type="number"
              min={0}
              max={100}
              value={form.level}
              onChange={(e) => setForm((prev) => ({ ...prev, level: Number(e.target.value) }))}
              className="px-3 py-2 rounded bg-gray-800 border border-gray-600"
              required
            />
            <input
              value={form.icon}
              onChange={(e) => setForm((prev) => ({ ...prev, icon: e.target.value }))}
              placeholder="Icon (optional)"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-600"
            />
            <div className="md:col-span-2 flex gap-2">
              <button type="submit" disabled={saving} className="px-4 py-2 rounded bg-cyan-600 hover:bg-cyan-500 transition-colors disabled:opacity-70">
                {saving ? 'Saving...' : editingId ? 'Update Skill' : 'Create Skill'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptySkillForm);
                  }}
                  className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 transition-colors"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="bg-gray-900 border border-gray-700 rounded-xl p-5 space-y-3">
          <h2 className="text-xl font-semibold">All Skills</h2>
          {loading && <p className="text-cyan-400">Loading skills...</p>}
          {!loading && skills.length === 0 && <p className="text-gray-300">No skills found.</p>}
          {skills.map((skill) => (
            <article key={skill._id} className="border border-gray-700 rounded-lg p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p className="text-gray-200">
                {skill.name} - {skill.category} ({skill.level}%){skill.icon ? ` - ${skill.icon}` : ''}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 transition-colors"
                  onClick={() => {
                    setEditingId(skill._id);
                    setForm({
                      name: skill.name,
                      category: skill.category,
                      level: skill.level,
                      icon: skill.icon || '',
                    });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="px-3 py-1 rounded bg-red-600 hover:bg-red-500 transition-colors"
                  onClick={() => deleteSkill(skill._id)}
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
