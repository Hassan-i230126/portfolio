"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, Network, Database, Code2, Cpu } from "lucide-react";

// The Data
const skillCategories = [
  {
    id: 0,
    title: "AI & Deep Learning",
    icon: <BrainCircuit className="w-8 h-8" />,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    skills: ["PyTorch", "Deep Learning", "LLMs", "RAG", "Computer Vision", "YOLOv8", "MediaPipe", "Ollama"]
  },
  {
    id: 1,
    title: "Distributed Systems",
    icon: <Network className="w-8 h-8" />,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    skills: ["Parallel Computing", "Edge AI", "Multi-threading", "OpenMP", "MPI"]
  },
  {
    id: 2,
    title: "Backend & Data",
    icon: <Database className="w-8 h-8" />,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    skills: ["Python", "FastAPI", "WebSockets", "ChromaDB", "SQLite FTS5", "Docker"]
  },
  {
    id: 3,
    title: "Frontend Engineering",
    icon: <Code2 className="w-8 h-8" />,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Streamlit"]
  }
];

// Utility to calculate x,y on a circle for the main categories
const getPointOnCircle = (index: number, total: number, radius: number) => {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2; // start at top (12 o'clock)
  return { 
    x: Math.cos(angle) * radius, 
    y: Math.sin(angle) * radius 
  };
};

// Utility to calculate outwards-facing arc for sub-skills to prevent central overlap
const getOutwardPointOnArc = (catIndex: number, totalCats: number, skillIndex: number, totalSkills: number, radius: number) => {
  const catAngle = (catIndex / totalCats) * Math.PI * 2 - Math.PI / 2;
  
  let skillAngle = catAngle;
  if (totalSkills > 1) {
    // Dynamic spread based on number of skills, allowing up to ~160 degrees of arc to prevent overlapping
    const spread = Math.min(Math.PI / 1.1, totalSkills * 0.35);
    const startAngle = catAngle - spread / 2;
    const endAngle = catAngle + spread / 2;
    skillAngle = startAngle + (skillIndex / (totalSkills - 1)) * (endAngle - startAngle);
  }

  return { 
    x: Math.cos(skillAngle) * radius, 
    y: Math.sin(skillAngle) * radius 
  };
};

export default function SkillsPage() {
  const [openNodes, setOpenNodes] = useState<number[]>([]);
  
  // Fixed large radiuses for the massive 2D canvas
  const MAIN_RADIUS = 320;
  const SKILL_RADIUS = 280;

  const toggleNode = (id: number) => {
    setOpenNodes(prev => prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id]);
  };

  return (
    <div className="flex flex-col min-h-screen pt-16 bg-transparent">
      
      {/* Header */}
      <div className="text-center z-20 mt-16 mb-24 pointer-events-none flex-shrink-0">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
        >
          Capabilities Constellation
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-gray-500 mt-3 font-mono text-sm md:text-base"
        >
          Explore the network. Click multiple domain nodes to expand the graph.
        </motion.p>
      </div>

      {/* 2D Scrollable Canvas Wrapper */}
      <div className="w-full overflow-auto flex-1 cursor-grab active:cursor-grabbing pb-32">
        {/* Massive inner container to force scrollbars on smaller screens */}
        <div className="relative min-w-[1600px] min-h-[1400px] mx-auto flex items-center justify-center">
          
          {/* SVG Lines Layer */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <g style={{ transform: "translate(50%, 50%)" }}>
              {/* Lines to Main Categories */}
              {skillCategories.map((cat, i) => {
                const pt = getPointOnCircle(i, skillCategories.length, MAIN_RADIUS);
                return (
                  <motion.line
                    key={`line-main-${cat.id}`}
                    initial={{ opacity: 0, pathLength: 0 }}
                    animate={{ opacity: 1, pathLength: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    x1="0" y1="0" x2={pt.x} y2={pt.y}
                    stroke="#CBD5E1" // tailwind slate-300
                    strokeWidth="3"
                    strokeDasharray="6 6"
                  />
                );
              })}

              {/* Lines to Sub-Skills (Rendered only if category is open) */}
              <AnimatePresence>
                {skillCategories.map((cat, catIndex) => {
                  if (!openNodes.includes(cat.id)) return null;
                  
                  const catPt = getPointOnCircle(catIndex, skillCategories.length, MAIN_RADIUS);
                  
                  return cat.skills.map((skill, skillIndex) => {
                    const localPt = getOutwardPointOnArc(catIndex, skillCategories.length, skillIndex, cat.skills.length, SKILL_RADIUS);
                    const absolutePt = { x: catPt.x + localPt.x, y: catPt.y + localPt.y };
                    
                    return (
                      <motion.line
                        key={`line-skill-${cat.id}-${skillIndex}`}
                        initial={{ opacity: 0, pathLength: 0 }}
                        animate={{ opacity: 1, pathLength: 1 }}
                        exit={{ opacity: 0, pathLength: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        x1={catPt.x} y1={catPt.y} x2={absolutePt.x} y2={absolutePt.y}
                        stroke="#94A3B8" // tailwind slate-400
                        strokeWidth="1.5"
                      />
                    );
                  });
                })}
              </AnimatePresence>
            </g>
          </svg>

          {/* Nodes Layer */}
          <div className="absolute inset-0 w-full h-full flex items-center justify-center z-10 pointer-events-none">
            <div className="relative pointer-events-auto">
              
              {/* Central Core Node */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute z-40 w-28 h-28 -ml-14 -mt-14 rounded-full bg-gray-900 text-white shadow-2xl flex flex-col items-center justify-center border-4 border-white"
              >
                <Cpu className="w-10 h-10 mb-1" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">Core</span>
              </motion.div>

              {/* Main Category Nodes & their Skills */}
              {skillCategories.map((cat, i) => {
                const pt = getPointOnCircle(i, skillCategories.length, MAIN_RADIUS);
                const isOpen = openNodes.includes(cat.id);

                return (
                  <React.Fragment key={cat.id}>
                    {/* Category Node */}
                    <motion.button
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                      animate={{ opacity: 1, x: pt.x, y: pt.y, scale: 1 }}
                      transition={{ type: "spring", stiffness: 150, damping: 20, delay: i * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleNode(cat.id)}
                      className={`absolute -ml-16 -mt-16 w-32 h-32 rounded-full ${cat.bgColor} border-4 ${isOpen ? 'border-gray-900' : cat.borderColor} shadow-xl flex flex-col items-center justify-center cursor-pointer transition-colors z-30`}
                    >
                      <div className={cat.color}>{cat.icon}</div>
                      <span className="text-xs text-gray-800 text-center mt-2 font-bold px-2 leading-tight">
                        {cat.title}
                      </span>
                    </motion.button>

                    {/* Sub-Skill Nodes */}
                    <AnimatePresence>
                      {isOpen && cat.skills.map((skill, skillIndex) => {
                        const localPt = getOutwardPointOnArc(i, skillCategories.length, skillIndex, cat.skills.length, SKILL_RADIUS);
                        const absolutePt = { x: pt.x + localPt.x, y: pt.y + localPt.y };

                        return (
                          <motion.div
                            key={skill}
                            initial={{ opacity: 0, x: pt.x, y: pt.y, scale: 0 }}
                            animate={{ opacity: 1, x: absolutePt.x, y: absolutePt.y, scale: 1 }}
                            exit={{ opacity: 0, x: pt.x, y: pt.y, scale: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20, delay: skillIndex * 0.05 }}
                            className={`absolute -ml-14 -mt-6 w-28 h-12 rounded-xl bg-white border-2 ${cat.borderColor} shadow-md flex items-center justify-center z-20`}
                          >
                            <span className={`text-[11px] font-mono font-bold text-center px-2 leading-tight ${cat.color}`}>
                              {skill}
                            </span>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </React.Fragment>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
