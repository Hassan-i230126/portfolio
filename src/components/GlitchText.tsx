"use client";

import React, { useState, useEffect } from "react";

const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#_";

interface GlitchTextProps {
  words: string[];
  displayDuration?: number;
  glitchDuration?: number;
}

export default function GlitchText({
  words,
  displayDuration = 3000,
  glitchDuration = 400,
}: GlitchTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState(words[0]);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    let glitchInterval: NodeJS.Timeout;
    
    const timer = setTimeout(() => {
      setIsGlitching(true);
      
      const nextIndex = (currentIndex + 1) % words.length;
      const currentWord = words[currentIndex];
      const nextWord = words[nextIndex];
      
      let iterations = 0;
      // 30ms per frame for a fast scramble effect
      const frameDuration = 30;
      const maxIterations = Math.floor(glitchDuration / frameDuration);

      glitchInterval = setInterval(() => {
        iterations++;
        
        // Halfway through the glitch, start scrambling towards the next word length
        const targetWord = iterations > maxIterations / 2 ? nextWord : currentWord;
        
        const scrambled = targetWord
          .split("")
          .map((char) => {
            if (char === " ") return " ";
            // Randomly scramble characters
            if (Math.random() < 0.4) {
              return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
            }
            return char;
          })
          .join("");
          
        setDisplayText(scrambled);

        // When glitch duration finishes, set the exact new word
        if (iterations >= maxIterations) {
          clearInterval(glitchInterval);
          setIsGlitching(false);
          setDisplayText(nextWord);
          setCurrentIndex(nextIndex);
        }
      }, frameDuration);
      
    }, displayDuration);

    return () => {
      clearTimeout(timer);
      clearInterval(glitchInterval);
    };
  }, [currentIndex, words, displayDuration, glitchDuration]);

  return (
    <span 
      className={`inline-block transition-colors duration-75 ${
        isGlitching ? 'text-blue-500 font-bold drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]' : 'text-gray-600'
      }`}
    >
      {displayText}
    </span>
  );
}
