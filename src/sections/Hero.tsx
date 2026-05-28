"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const fullText = "Full Stack Mern Developer | React, Node.js, MongoDB, Express, Next.js, Tailwind CSS";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-4 sm:px-6 py-16 sm:py-10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30"></div>
      <div className="relative z-10 max-w-7xl w-full grid gap-6 sm:gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
        <div className="space-y-6 sm:space-y-8 text-center lg:text-left pt-8 sm:pt-0">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg"
          >
            Hi, I&apos;m <span className="text-white">Shivam Pal</span> 👋
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0"
          >
            {displayText}
            <span className="animate-pulse">|</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4"
          >
            <a
              href="/projects"
              className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base bg-gradient-to-r from-orange-500 to-cyan-500 text-white font-semibold rounded-full shadow-lg shadow-orange-500/20 hover:shadow-xl transition-all duration-300"
            >
              Explore My Work
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base border border-white/10 text-white bg-white/5 rounded-full hover:bg-white/10 transition-all duration-300"
            >
              Let&apos;s Connect
            </a>
          </motion.div>
        </div>

        <div className="relative mx-auto lg:mx-0 w-full max-w-xs sm:max-w-sm md:max-w-md hidden sm:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl"
          >
            <Image
              src="/profile.svg"
              alt="Profile illustration"
              width={520}
              height={520}
              className="object-cover w-full h-full"
            />
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-black/60 backdrop-blur-md rounded-full px-3 sm:px-4 py-2 border border-white/10 text-white text-xs sm:text-sm font-medium">
              Full Stack Developer
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.9 }}
        className="w-full mt-8 sm:mt-14 max-w-5xl px-0"
      >
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 sm:p-6 md:p-8 text-center shadow-2xl">
          <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">Welcome to my portfolio</h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            I build clear, modern web applications with polished UI and smooth interactions. Explore my work or get in touch to start something exciting.
          </p>
        </div>
      </motion.div>
    </section>
  );
}