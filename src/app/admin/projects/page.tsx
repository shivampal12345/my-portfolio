'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminHeader from '../_components/AdminHeader';
import { adminApiRequest, logoutAdmin, useAdminAuth } from '../_lib/admin-client';

type Project = {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
};

const emptyProjectForm = {
  title: '',
  description: '',
  technologies: '',
  githubUrl: '',
  liveUrl: '',
  image: '',
};

export default function AdminProjectsPage() {
  const router = useRouter();
  const { checking, isAuthenticated } = useAdminAuth('/admin');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyProjectForm);

  async function loadProjects() {
    setLoading(true);
    setError('');
    try {
      const data = await adminApiRequest<Project[]>('/api/projects');
      setProjects(data);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isAuthenticated) {
      loadProjects();
    }
  }, [isAuthenticated]);

  async function handleLogout() {
    await logoutAdmin();
    router.replace('/admin');
  }

  async function saveProject(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...(editingId ? { id: editingId } : {}),
      title: form.title.trim(),
      description: form.description.trim(),
      technologies: form.technologies
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      githubUrl: form.githubUrl.trim() || undefined,
      liveUrl: form.liveUrl.trim() || undefined,
      image: form.image.trim() || undefined,
    };

    try {
      await adminApiRequest('/api/projects', {
        method: editingId ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      setEditingId(null);
      setForm(emptyProjectForm);
      await loadProjects();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to save project');
    } finally {
      setSaving(false);
    }
  }

  async function uploadProjectImage(file: File) {
    setUploading(true);
    setError('');

    try {
      const uploadFormData = new FormData();
      uploadFormData.append('file', file);

      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: uploadFormData,
        credentials: 'include',
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(typeof data?.error === 'string' ? data.error : 'Failed to upload image');
      }

      setForm((prev) => ({ ...prev, image: data.secureUrl || '' }));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to upload image');
    } finally {
      setUploading(false);
    }
  }

  async function deleteProject(id: string) {
    try {
      await adminApiRequest('/api/projects', {
        method: 'DELETE',
        body: JSON.stringify({ id }),
      });
      await loadProjects();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to delete project');
    }
  }

  if (checking || !isAuthenticated) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <p className="text-cyan-400">Loading admin projects...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminHeader title="Manage Projects" onRefresh={loadProjects} onLogout={handleLogout} />

        {error && <p className="text-red-400 bg-red-900/20 border border-red-600 rounded-lg px-4 py-3">{error}</p>}

        <section className="bg-gray-900 border border-gray-700 rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit Project' : 'Create Project'}</h2>

          <form onSubmit={saveProject} className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Project title"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-600"
              required
            />
            <input
              value={form.technologies}
              onChange={(e) => setForm((prev) => ({ ...prev, technologies: e.target.value }))}
              placeholder="React, Next.js, MongoDB"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-600"
            />
            <input
              value={form.githubUrl}
              onChange={(e) => setForm((prev) => ({ ...prev, githubUrl: e.target.value }))}
              placeholder="GitHub repo URL"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-600"
            />
            <input
              value={form.liveUrl}
              onChange={(e) => setForm((prev) => ({ ...prev, liveUrl: e.target.value }))}
              placeholder="Live project URL"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-600"
            />
            <input
              value={form.image}
              onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
              placeholder="Image path or URL"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-600 md:col-span-2"
            />
            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-sm text-gray-300">Or upload from your device (Cloudinary)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  uploadProjectImage(file);
                  event.target.value = '';
                }}
                className="px-3 py-2 rounded bg-gray-800 border border-gray-600 file:mr-3 file:rounded file:border-0 file:bg-cyan-600 file:px-3 file:py-1 file:text-white"
                disabled={uploading}
              />
              {uploading && <p className="text-cyan-400 text-sm">Uploading image...</p>}
              {form.image && (
                <p className="text-xs text-gray-400 break-all">
                  Uploaded image URL: {form.image}
                </p>
              )}
            </div>
            <textarea
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Project description"
              className="px-3 py-2 rounded bg-gray-800 border border-gray-600 min-h-28 md:col-span-2"
              required
            />

            <div className="md:col-span-2 flex gap-2">
              <button type="submit" disabled={saving} className="px-4 py-2 rounded bg-cyan-600 hover:bg-cyan-500 transition-colors disabled:opacity-70">
                {saving ? 'Saving...' : editingId ? 'Update Project' : 'Create Project'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyProjectForm);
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
          <h2 className="text-xl font-semibold">All Projects</h2>
          {loading && <p className="text-cyan-400">Loading projects...</p>}
          {!loading && projects.length === 0 && <p className="text-gray-300">No projects found.</p>}
          {projects.map((project) => (
            <article key={project._id} className="border border-gray-700 rounded-lg p-4 space-y-3">
              <div className="space-y-1">
                <p className="font-semibold text-white">{project.title}</p>
                <p className="text-gray-300 text-sm">{project.description}</p>
                <p className="text-xs text-gray-400">Tech: {project.technologies.join(', ') || '-'}</p>
                <p className="text-xs text-gray-400">GitHub: {project.githubUrl || '-'}</p>
                <p className="text-xs text-gray-400">Live URL: {project.liveUrl || '-'}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 transition-colors"
                  onClick={() => {
                    setEditingId(project._id);
                    setForm({
                      title: project.title,
                      description: project.description,
                      technologies: project.technologies.join(', '),
                      githubUrl: project.githubUrl || '',
                      liveUrl: project.liveUrl || '',
                      image: project.image || '',
                    });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="px-3 py-1 rounded bg-red-600 hover:bg-red-500 transition-colors"
                  onClick={() => deleteProject(project._id)}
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
