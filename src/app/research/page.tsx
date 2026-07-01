"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, ArrowRight, Library } from "lucide-react";

const papers = [
  {
    id: "pdcapel",
    title: "PDCAPEL: Parallel & Distributed Cluster Aware Prompt Ensemble Learning",
    tags: ["High-Performance Architectures", "Vision-Language Models"],
    description: "Focuses on high-performance architectures for Vision-Language Models. This research introduces a novel framework for distributing prompt ensembles across heterogeneous compute clusters, drastically reducing inference latency while maintaining zero-shot classification accuracy.",
    link: "/PDCAPEL.pdf",
    images: [
      { src: "/research/pdcapel_pipeline.png", label: "Architecture Pipeline" },
      { src: "/research/pdcapel_results1.png", label: "Performance Results" },
      { src: "/research/pdcapel_results2.png", label: "Scalability Metrics" }
    ]
  },
  {
    id: "spatio",
    title: "Asynchronous Spatio-Temporal Diffusion Framework",
    tags: ["Generative AI", "Video Synthesis"],
    description: "Aimed at addressing temporal limitations in live video frames. By decoupling spatial and temporal denoising steps asynchronously, the framework achieves temporally consistent generation for streaming video synthesis at highly reduced computational overhead.",
    link: "/Asynchronous_Spatio-Temporal_Tracking.pdf",
    images: [
      { src: "/research/Spatio-temporal_pipeline.png", label: "Pipeline Overview" },
      { src: "/research/metrics_spatio1.png", label: "Evaluation Metrics" },
      { src: "/research/metrics_spatio2.png", label: "Qualitative Tracking" }
    ]
  }
];

export default function ResearchPage() {
  const [activeTab, setActiveTab] = useState(papers[0].id);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const activePaper = papers.find(p => p.id === activeTab)!;

  // Reset image index when switching tabs
  useEffect(() => {
    setActiveImageIndex(0);
  }, [activeTab]);

  return (
    <div className="flex flex-col min-h-screen pt-16 bg-transparent">

      {/* Tabs Navigation */}
      <div className="flex justify-center mt-6 z-10 px-4">
        <div className="flex p-1 bg-gray-100/50 backdrop-blur-md border border-gray-200 rounded-lg shadow-sm">
          {papers.map((p) => (
            <button
              key={p.id}
              onClick={() => setActiveTab(p.id)}
              className={`px-4 md:px-6 py-2 rounded-md text-sm md:text-base font-medium transition-all duration-300 relative ${activeTab === p.id ? 'text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              {activeTab === p.id && (
                <motion.div
                  layoutId="activeTabResearch"
                  className="absolute inset-0 bg-white rounded-md border border-gray-200"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  style={{ zIndex: -1 }}
                />
              )}
              {p.id === "pdcapel" ? "PDCAPEL" : "Spatio-Temporal Framework"}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 h-full min-h-0"
          >
            {/* Left Column: Details */}
            <div className="lg:col-span-5 flex flex-col justify-center h-full space-y-6">
              <div>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">{activePaper.title}</h2>
                </motion.div>
              </div>

              {/* Tech Badges */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-wrap gap-2">
                {activePaper.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-50 border border-blue-100 text-blue-700 rounded-md text-xs font-mono font-medium shadow-sm">
                    {tag}
                  </span>
                ))}
              </motion.div>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-gray-600 leading-relaxed text-base md:text-lg">
                {activePaper.description}
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="pt-4">
                <a
                  href={activePaper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 transition-all shadow-lg hover:shadow-gray-900/20 group"
                >
                  <Library className="mr-2 h-5 w-5" />
                  Read Full Paper
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </div>

            {/* Right Column: Visual Showcase (Image Gallery) */}
            <div className="lg:col-span-7 h-full flex flex-col min-h-[300px] overflow-hidden p-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="flex-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg p-2 flex items-center justify-center relative overflow-hidden"
              >
                <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImageIndex}
                    src={activePaper.images[activeImageIndex].src}
                    alt={activePaper.images[activeImageIndex].label}
                    className="w-full h-full object-contain rounded drop-shadow-sm z-10"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  />
                </AnimatePresence>
              </motion.div>

              {/* Thumbnails */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex gap-4 w-full justify-center mt-6 overflow-x-auto pb-2 px-2"
              >
                {activePaper.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`flex flex-col items-center p-1.5 rounded-xl border-2 transition-all min-w-[120px] ${activeImageIndex === idx
                        ? 'border-blue-500 shadow-md bg-white scale-105'
                        : 'border-transparent hover:bg-gray-100 opacity-60 hover:opacity-100 bg-gray-50'
                      }`}
                  >
                    <img src={img.src} alt={img.label} className="h-16 w-24 object-cover rounded-lg border border-gray-200 pointer-events-none" />
                    <span className={`text-[11px] mt-2 font-bold tracking-wide ${activeImageIndex === idx ? 'text-blue-700' : 'text-gray-500'}`}>
                      {img.label}
                    </span>
                  </button>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
