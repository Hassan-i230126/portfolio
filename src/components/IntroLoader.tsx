"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IntroLoaderProps {
  onComplete: () => void;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage 0: Name animation (0s to 2.4s)
    const timer1 = setTimeout(() => {
      setStage(1);
    }, 3000);

    // Stage 1: Campus image & Intro (2.4s to 5.2s)
    const timer2 = setTimeout(() => {
      setStage(2);
    }, 5200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const name = "Hassan Ali Waqar";

  // Variants for individual letters (Stage 0)
  const letterVariants: any = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
    exit: {
      opacity: 0,
      y: -50,
      transition: { duration: 0.4, ease: "easeIn" }
    }
  };

  const containerVariants: any = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.4 }
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren: 0.04, staggerDirection: -1 }
    }
  };

  // Exit animation for the entire loader overlay
  const overlayExit: any = {
    y: "-100vh",
    opacity: 0,
    transition: { duration: 0.8, ease: "easeInOut" }
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {stage < 2 && (
        <motion.div
          exit={overlayExit}
          className="fixed inset-0 z-[100] bg-gray-900 flex items-center justify-center overflow-hidden"
        >
          <AnimatePresence>
            {stage === 0 && (
              <motion.div
                key="stage0"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col items-center justify-center w-full h-full"
              >
                <div className="flex space-x-2 sm:space-x-4">
                  {name.split(" ").map((word, wordIndex) => (
                    <div key={wordIndex} className="flex">
                      {word.split("").map((char, charIndex) => (
                        <motion.span
                          key={`${wordIndex}-${charIndex}`}
                          variants={letterVariants}
                          className="text-4xl sm:text-6xl md:text-8xl font-extrabold text-white tracking-tighter"
                        >
                          {char}
                        </motion.span>
                      ))}
                    </div>
                  ))}
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.8, duration: 0.5 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="mt-6 flex items-center gap-2"
                >
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
                  <span className="text-gray-400 font-mono text-sm tracking-widest uppercase">Initializing Systems</span>
                </motion.div>
              </motion.div>
            )}

            {stage === 1 && (
              <motion.div
                key="stage1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 flex w-full h-full"
              >
                {/* Left Side: Text Info */}
                <div className="w-full md:w-[60%] flex items-center justify-start pl-8 md:pl-24 z-10">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
                  >
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                      AI Undergraduate <br />
                      <span className="text-blue-500 text-2xl md:text-4xl mt-2 block font-medium">@ FAST NUCES, Islamabad Campus</span>
                    </h2>
                  </motion.div>
                </div>

                {/* Right Side: Image with Slash Cut */}
                <motion.div
                  className="absolute top-0 right-0 w-[80%] md:w-[55%] h-full hidden sm:block"
                  style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)" }}
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  transition={{ delay: 0.1, duration: 0.7, ease: "easeInOut" } as any}
                >
                  <img src="/campus-100.webp" alt="FAST NUCES Campus" className="w-full h-full object-cover opacity-60" />
                  <div className="absolute inset-0 bg-blue-900/30 mix-blend-overlay"></div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
