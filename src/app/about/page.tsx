"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const educationDetails = [
  {
    degree: "Bachelor of Engineering in Mechanical Engineering",
    institution: "Shree Satya Sai University of Technology and Medical Sciences, Sehore, Madhya Pradesh",
    period: "2014 - 2018",
    score: "CGPA: 8.5/10",
    description:
      "Built a strong foundation in mechanical engineering, thermodynamics, fluid mechanics, and machine design.",
  },
  {
    degree: "Master of technology in Advanced Manufacturing Systems",
    institution: "Swarnim Startup and innovation university, Gandhinagar, Gujarat",
    period: "2019 - 2022",
    score: "CGPA: 8.5/10",
    description:
      "Focused on advanced manufacturing systems, and production management.",
  },
  {
    degree: "Full Stack Web Development Internship",
    institution: "Baroda Institute of Technology, Baroda, Gujarat",
    period: "2024-2025",
    score: "Certificate of Completion",
    description:
      "Completed a full stack web development internship under the guidance of a senior developer.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="pt-20">
        <section className="px-4 py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-14">
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="min-h-[60vh] rounded-[2rem] border border-white/10 bg-white/5 px-6 py-12 text-center shadow-2xl backdrop-blur-sm md:px-12 md:py-16"
            >
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mb-6 text-5xl font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent"
              >
                About Me
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="mx-auto mb-8 max-w-4xl text-lg leading-relaxed text-gray-300"
              >
                I am a passionate full stack developer who loves building modern web
                applications with stunning animations and immersive 3D experiences.
                With expertise in React, Next.js, and Three.js, I create digital
                experiences that captivate and engage users.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex flex-wrap justify-center gap-4"
              >
                <span className="rounded-full bg-orange-500/20 px-4 py-2 text-sm font-medium text-orange-400">
                  React
                </span>
                <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-400">
                  Next.js
                </span>
                <span className="rounded-full bg-purple-500/20 px-4 py-2 text-sm font-medium text-purple-400">
                  Three.js
                </span>
                <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm font-medium text-green-400">
                  Node.js
                </span>
              </motion.div>
            </motion.div>

            <motion.section
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/5 via-white/[0.03] to-cyan-500/10 p-6 shadow-2xl md:p-10"
            >
              <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
                    Education
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
                    Academic Journey
                  </h2>
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
                  A quick overview of the academic path that shaped my technical
                  thinking, discipline, and problem-solving mindset.
                </p>
              </div>

              <div className="grid gap-6">
                {educationDetails.map((item, index) => (
                  <motion.div
                    key={item.degree}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="rounded-[1.5rem] border border-white/10 bg-black/40 p-6 shadow-lg"
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-white">
                          {item.degree}
                        </h3>
                        <p className="text-base font-medium text-cyan-400">
                          {item.institution}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2 text-sm md:items-end">
                        <span className="rounded-full bg-orange-500/15 px-3 py-1 font-medium text-orange-300">
                          {item.period}
                        </span>
                        <span className="text-gray-300">{item.score}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-gray-400 md:text-base">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
