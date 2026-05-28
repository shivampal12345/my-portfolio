"use client";

import { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import Image from 'next/image';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Project {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedDescriptions, setExpandedDescriptions] = useState<Set<string>>(new Set());
  const descriptionLimit = 130;

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        if (!response.ok) {
          throw new Error('Failed to fetch projects');
        }
        const data = await response.json();
        setProjects(data);
      } catch (err) {
        setError('Failed to load projects');
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  function toggleDescription(projectId: string) {
    setExpandedDescriptions((prev) => {
      const next = new Set(prev);
      if (next.has(projectId)) {
        next.delete(projectId);
      } else {
        next.add(projectId);
      }
      return next;
    });
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <main className="pt-20 min-h-screen flex flex-col justify-center items-center px-6 py-20">
          <h1 className="text-4xl font-bold mb-8">My Projects 🚀</h1>
          <p className="text-gray-300">Loading projects...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <main className="pt-20 min-h-screen flex flex-col justify-center items-center px-6 py-20">
          <h1 className="text-4xl font-bold mb-8">My Projects 🚀</h1>
          <p className="text-red-400">{error}</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="pt-20">
        <section className="min-h-screen flex flex-col justify-center items-center px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-6xl"
          >
            <h1 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
              My Projects 🚀
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <div className="relative h-48 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center overflow-hidden">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-6xl">🚀</span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    {(() => {
                      const isExpanded = expandedDescriptions.has(project._id);
                      const isLongDescription = project.description.length > descriptionLimit;
                      const visibleDescription = isExpanded || !isLongDescription
                        ? project.description
                        : `${project.description.slice(0, descriptionLimit)}...`;

                      return (
                        <div className="mb-4">
                          <p className="text-gray-300 font-serif italic leading-relaxed">{visibleDescription}</p>
                          {isLongDescription && (
                            <button
                              type="button"
                              onClick={() => toggleDescription(project._id)}
                              className="mt-2 text-cyan-400 hover:text-cyan-300 text-sm transition-colors"
                            >
                              {isExpanded ? 'Show less' : 'Read more'}
                            </button>
                          )}
                        </div>
                      );
                    })()}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={`${project._id}-${tech}-${techIndex}`}
                          className="bg-blue-600 text-white px-2 py-1 rounded text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        GitHub →
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 hover:text-green-300 transition-colors"
                      >
                        Live Demo →
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
