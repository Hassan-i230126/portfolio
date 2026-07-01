"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import GlitchText from "@/components/GlitchText";
import IntroLoader from "@/components/IntroLoader";

// Shared Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <>
      {!introFinished && <IntroLoader onComplete={() => setIntroFinished(true)} />}

      {introFinished && (
        <div className="flex flex-col min-h-screen pt-16 animate-in fade-in duration-1000">

          {/* 1. Hero Section */}
          <section id="home" className="flex items-center justify-center min-h-[90vh] px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-transparent flex-grow">
            <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-50/50 via-white/50 to-transparent opacity-70 pointer-events-none"></div>

            <motion.div
              className="max-w-4xl mx-auto text-center z-10"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.h1
                variants={fadeInUp}
                className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight"
              >
                Engineering AI Systems <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">from the Ground Up.</span>
              </motion.h1>

              <motion.div
                variants={fadeInUp}
                className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto font-mono flex items-center justify-center h-12"
              >
                <span className="text-blue-500 font-bold mr-3">&gt;</span>
                <GlitchText
                  words={[
                    "AI Undergraduate",
                    "Natural Language Processing",
                    "Computer Vision Systems",
                    "High-Performance Computing",
                    "Full-Stack Frontend & Backend"
                  ]}
                  displayDuration={2500}
                  glitchDuration={400}
                />
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Link href="/projects" className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 flex items-center justify-center group">
                  View Projects
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <a href="/Resume_HassanAliWaqar.pdf" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-3.5 rounded-lg border-2 border-gray-200 text-gray-900 font-medium hover:border-gray-900 transition-colors flex items-center justify-center">
                  <FileText className="mr-2 h-5 w-5" />
                  View Resume
                </a>

                <a href="/Resume_HassanAliWaqar.pdf" download="Resume_HassanAliWaqar.pdf" className="w-full sm:w-auto px-8 py-3.5 rounded-lg border-2 border-gray-200 text-gray-900 font-medium hover:border-gray-900 transition-colors flex items-center justify-center">
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </motion.div>

              <motion.div variants={fadeInUp} className="mt-12 flex items-center justify-center gap-6">
                <a href="https://github.com/Hassan-i230126" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors">
                  <span className="sr-only">GitHub</span>
                  <FaGithub className="h-7 w-7" />
                </a>
                <a href="https://www.linkedin.com/in/hassan-ali-waqar-239218368/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 transition-colors">
                  <span className="sr-only">LinkedIn</span>
                  <FaLinkedin className="h-7 w-7" />
                </a>
              </motion.div>
            </motion.div>
          </section>

          {/* Footer */}
          <footer className="bg-transparent py-8 border-t border-gray-200/50 text-center text-sm text-gray-500 mt-auto backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4">
              <p>© {new Date().getFullYear()} Portfolio</p>
            </div>
          </footer>
        </div>
      )}
    </>
  );
}
