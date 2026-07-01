"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Database, ShieldAlert, Network, Terminal, Activity, ChevronRight, Cpu } from "lucide-react";

const projects = [
  {
    id: "jurisai",
    title: "Juris AI",
    tagline: "Pakistani Criminal Law Intelligence System",
    description: "A specialized, real-time RAG companion for criminal defense lawyers. Prevents hallucination by grounding responses in an offline vector database of legal codes and 2,800+ Supreme Court judgments.",
    tech: ["Python", "FastAPI", "React", "phi4-mini", "bge-m3", "ChromaDB", "SQLite FTS5"],
    metrics: [
      { label: "End-to-End TTFT", value: "800ms - 1.2s" },
      { label: "Generation Speed", value: "15 tokens/sec" },
      { label: "Vector DB Size", value: "2,800+ Judgments" }
    ],
    features: [
      "Dynamic Tool Orchestration (SQL Search, CRM, Deadline Calculation).",
      "Offline deployment on CPU-only hardware for data privacy.",
      "Asynchronous Python & WebSockets for real-time streaming."
    ],
    visualType: "architecture"
  },
  {
    id: "overwatchai",
    title: "Overwatch AI",
    tagline: "Real-Time Driver Monitoring System",
    description: "A comprehensive computer vision pipeline designed to enhance road safety by actively monitoring driver behavior. Acts as a digital co-pilot analyzing face, eyes, and head posture.",
    tech: ["Python", "OpenCV", "YOLOv8-nano", "MediaPipe", "Streamlit", "Plotly"],
    metrics: [
      { label: "EAR Threshold", value: "0.25" },
      { label: "Yaw Threshold", value: "25.0°" },
      { label: "YOLO Frame Skip", value: "2 frames" }
    ],
    features: [
      "Eye Aspect Ratio (EAR) logic for drowsiness detection.",
      "cv2.solvePnP 6-point 3D model for head pose estimation.",
      "Asynchronous voice alerts running on a dedicated daemon thread."
    ],
    visualType: "dashboard"
  },
  {
    id: "streetfighter",
    title: "Street Fighter AI",
    tagline: "Full-Stack Automation & ML",
    description: "An automated bot system executing complex combat strategies in real-time gameplay to defeat human opponents.",
    tech: ["Python", "Computer Vision", "Machine Learning", "Automation"],
    metrics: [
      { label: "Inference Target", value: "60 FPS" },
      { label: "Environment", value: "Retro Engine" },
      { label: "Latency", value: "<16ms" }
    ],
    features: [
      "Real-time state recognition from gameplay footage.",
      "Automated execution of complex combat macros and strategies.",
      "High-speed event loop to maintain 60 FPS performance."
    ],
    visualType: "video",
    videoSrc: "/street_fighter_video.mp4"
  }
];

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState(projects[0].id);
  const activeProject = projects.find(p => p.id === activeTab)!;

  return (
    <div className="flex flex-col min-h-screen pt-16 bg-transparent">
      
      {/* Tabs Navigation */}
      <div className="flex justify-center mt-6 z-10 px-4">
        <div className="flex p-1 bg-gray-100/50 backdrop-blur-md border border-gray-200 rounded-lg shadow-sm">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => setActiveTab(p.id)}
              className={`px-4 md:px-6 py-2 rounded-md text-sm md:text-base font-medium transition-all duration-300 relative ${
                activeTab === p.id ? 'text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {activeTab === p.id && (
                <motion.div 
                  layoutId="activeTab" 
                  className="absolute inset-0 bg-white rounded-md border border-gray-200"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  style={{ zIndex: -1 }}
                />
              )}
              {p.title}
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
                  <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">{activeProject.title}</h2>
                  <p className="text-blue-600 font-mono text-sm mt-1 flex items-center">
                    <Terminal className="w-4 h-4 mr-2" />
                    {activeProject.tagline}
                  </p>
                </motion.div>
              </div>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-gray-600 leading-relaxed text-sm md:text-base">
                {activeProject.description}
              </motion.p>

              {/* Tech Badges */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-2">
                {activeProject.tech.map((tech, i) => (
                  <span key={i} className="px-2.5 py-1 bg-gray-100 border border-gray-200 text-gray-700 rounded text-xs font-mono font-medium shadow-sm">
                    {tech}
                  </span>
                ))}
              </motion.div>

              {/* Key Features */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="space-y-2">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Architectural Decisions</h4>
                {activeProject.features.map((feature, i) => (
                  <div key={i} className="flex items-start">
                    <ChevronRight className="w-4 h-4 text-blue-500 mt-0.5 mr-1 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}
              </motion.div>

              {/* Live Metrics */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-200">
                {activeProject.metrics.map((metric, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">{metric.label}</span>
                    <span className="text-sm font-mono font-medium text-gray-900">{metric.value}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Column: Visual Showcase */}
            <div className="lg:col-span-7 h-full flex items-center justify-center min-h-[300px]">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="w-full h-full max-h-[500px] bg-white border border-gray-200 rounded-xl shadow-lg p-2 overflow-hidden relative flex items-center justify-center"
              >
                
                {/* Visual Type: Video */}
                {activeProject.visualType === "video" && (
                  <video 
                    src={activeProject.videoSrc} 
                    className="w-full h-full object-cover rounded-lg"
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                  />
                )}

                {/* Visual Type: Architecture Diagram (JurisAI) */}
                {activeProject.visualType === "architecture" && (
                  <div className="w-full h-full bg-gray-50 rounded-lg flex flex-col items-center justify-center space-y-6 font-mono text-xs md:text-sm p-4 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                    
                    <div className="border border-blue-500/30 bg-blue-500/10 px-6 py-3 rounded text-blue-600 font-bold shadow-sm z-10 flex items-center">
                      <Terminal className="w-4 h-4 mr-2" /> Frontend (React/WebSockets)
                    </div>
                    
                    <div className="h-10 w-px bg-gradient-to-b from-blue-500 to-purple-500 relative z-10"></div>
                    
                    <div className="border border-purple-500/30 bg-purple-500/10 px-6 py-3 rounded text-purple-600 font-bold shadow-sm z-10 flex items-center">
                      <Network className="w-4 h-4 mr-2" /> API Gateway (FastAPI)
                    </div>
                    
                    <div className="h-10 w-px bg-gradient-to-b from-purple-500 to-gray-400 relative z-10"></div>
                    
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 z-10">
                      <div className="border border-green-500/30 bg-green-500/10 p-4 rounded text-center shadow-sm">
                        <Database className="w-5 h-5 text-green-600 mx-auto mb-2" />
                        <span className="text-green-700 font-bold">RAG Pipeline</span><br/>
                        <span className="text-[10px] text-green-600/70">ChromaDB / bge-m3</span>
                      </div>
                      
                      <div className="border border-orange-500/30 bg-orange-500/10 p-4 rounded text-center shadow-sm">
                        <Cpu className="w-5 h-5 text-orange-600 mx-auto mb-2" />
                        <span className="text-orange-700 font-bold">LLM Engine</span><br/>
                        <span className="text-[10px] text-orange-600/70">Ollama / phi4-mini</span>
                      </div>
                      
                      <div className="border border-red-500/30 bg-red-500/10 p-4 rounded text-center shadow-sm">
                        <ShieldAlert className="w-5 h-5 text-red-600 mx-auto mb-2" />
                        <span className="text-red-700 font-bold">Tool Orchestrator</span><br/>
                        <span className="text-[10px] text-red-600/70">SQLite FTS5 / Scripts</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Visual Type: Dashboard (OverwatchAI) */}
                {activeProject.visualType === "dashboard" && (
                  <div className="w-full h-full bg-[#0e1117] rounded-lg flex flex-col p-6 shadow-inner relative overflow-hidden font-sans">
                    {/* Streamlit Topbar */}
                    <div className="flex justify-between items-center border-b border-gray-800 pb-3 mb-6">
                      <span className="text-gray-300 font-medium text-sm flex items-center">
                        <Activity className="w-4 h-4 mr-2 text-red-400" />
                        OverwatchAI Telemetry
                      </span>
                      <span className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-green-500 text-[10px] font-mono tracking-widest">LIVE</span>
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 flex-1">
                      <div className="border border-gray-800 rounded bg-[#262730] flex flex-col items-center justify-center p-4">
                         <span className="text-gray-400 text-xs mb-1 uppercase tracking-wider">EAR (Drowsiness)</span>
                         <span className="text-3xl text-blue-400 font-mono">0.28</span>
                         <span className="text-green-400 text-[10px] mt-2 bg-green-400/10 px-2 py-0.5 rounded">AWAKE</span>
                      </div>
                      <div className="border border-gray-800 rounded bg-[#262730] flex flex-col items-center justify-center p-4">
                         <span className="text-gray-400 text-xs mb-1 uppercase tracking-wider">Yaw (Distraction)</span>
                         <span className="text-3xl text-purple-400 font-mono">-12.4°</span>
                         <span className="text-green-400 text-[10px] mt-2 bg-green-400/10 px-2 py-0.5 rounded">FOCUSED</span>
                      </div>
                      <div className="border border-gray-800 rounded col-span-2 flex flex-col items-start justify-end relative overflow-hidden bg-[#262730] p-4">
                          <span className="text-gray-400 text-xs mb-4 uppercase tracking-wider z-10">Real-time EAR History</span>
                          {/* Mock line chart */}
                          <svg className="w-full h-24 absolute bottom-0 left-0" preserveAspectRatio="none" viewBox="0 0 100 50">
                             <defs>
                                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                                </linearGradient>
                             </defs>
                             <polygon fill="url(#grad)" points="0,50 0,30 20,25 40,35 60,15 80,20 100,5 100,50"/>
                             <polyline fill="none" stroke="#3b82f6" strokeWidth="2" points="0,30 20,25 40,35 60,15 80,20 100,5"/>
                          </svg>
                      </div>
                    </div>
                  </div>
                )}

              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
