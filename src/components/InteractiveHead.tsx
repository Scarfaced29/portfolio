"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface InteractiveHeadProps {
  size?: number;
  className?: string;
}

export function InteractiveHead({ size = 200, className = "" }: InteractiveHeadProps) {
  const headRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [blink, setBlink] = useState(false);
  const animationFrameRef = useRef<number | null>(null);
  const blinkTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const animateEyes = () => {
      setEyePos(prev => ({
        x: prev.x + (mousePos.x - prev.x) * 0.15,
        y: prev.y + (mousePos.y - prev.y) * 0.15,
      }));
      animationFrameRef.current = requestAnimationFrame(animateEyes);
    };
    animationFrameRef.current = requestAnimationFrame(animateEyes);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [mousePos]);

  useEffect(() => {
    const scheduleBlink = () => {
      const delay = Math.random() * 4000 + 2000;
      blinkTimeoutRef.current = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 150);
        scheduleBlink();
      }, delay);
    };
    scheduleBlink();
    return () => {
      if (blinkTimeoutRef.current) clearTimeout(blinkTimeoutRef.current);
    };
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!headRef.current) return;
    const rect = headRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const x = ((e.clientX - centerX) / (rect.width / 2)) * 0.8;
    const y = ((e.clientY - centerY) / (rect.height / 2)) * 0.8;
    
    setMousePos({
      x: Math.max(-1, Math.min(1, x)),
      y: Math.max(-1, Math.min(1, y)),
    });
  }, []);

  const handleMouseLeave = useCallback((e: React.MouseEvent) => {
    setMousePos({ x: 0, y: 0 });
    setIsHovering(false);
  }, []);

  const eyeOffset = 12;
  const maxEyeMove = 8;
  
  const leftEyeX = eyeOffset + eyePos.x * maxEyeMove;
  const leftEyeY = eyeOffset + eyePos.y * maxEyeMove;
  const rightEyeX = -eyeOffset + eyePos.x * maxEyeMove;
  const rightEyeY = eyeOffset + eyePos.y * maxEyeMove;

  const pupilSize = blink ? 0 : 6;
  const eyelidHeight = blink ? 14 : 0;

  return (
    <motion.div
      ref={headRef}
      className={`relative cursor-none ${className}`}
      style={{ width: size, height: size }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovering(true)}
      whileHover={{ scale: 1.02, rotate: [0, -1, 1, 0], transition: { duration: 0.5 } }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(ellipse at 30% 30%, rgba(59,130,246,0.15) 0%, transparent 70%),'
            + ' radial-gradient(ellipse at 70% 70%, rgba(139,92,246,0.1) 0%, transparent 70%),'
            + ' linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(0,0,0,0.02) 100%)',
          border: '1px solid rgba(255,255,255,0.05)',
          boxShadow: 
            'inset 0 2px 4px rgba(255,255,255,0.03),'
            + ' inset 0 -2px 4px rgba(0,0,0,0.1),'
            + ' 0 20px 40px -10px rgba(0,0,0,0.3),'
            + ' 0 0 0 1px rgba(255,255,255,0.02)',
        }}
        animate={isHovering ? { boxShadow: 
          'inset 0 2px 4px rgba(255,255,255,0.05),'
          + ' inset 0 -2px 4px rgba(0,0,0,0.1),'
          + ' 0 30px 60px -10px rgba(59,130,246,0.2),'
          + ' 0 0 0 1px rgba(59,130,246,0.1)'
        } : {}}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ 
          border: '1px solid transparent',
          background: 'conic-gradient(from 0deg, transparent, rgba(59,130,246,0.3), transparent 50%, rgba(139,92,246,0.2), transparent)',
          mask: 'radial-gradient(ellipse at center, transparent 60%, black 100%)',
          opacity: isHovering ? 1 : 0.4,
        }}
        animate={{ rotate: isHovering ? 360 : 0 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />

      <div
        className="absolute top-1/2 left-1/2"
        style={{ 
          transform: `translate(-50%, -50%) translate(${leftEyeX}px, ${leftEyeY}px)`,
          transition: 'transform 0.08s linear',
        }}
      >
        <div className="relative" style={{ width: 28, height: 28, borderRadius: '50% 50% 45% 55%', background: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)', boxShadow: 'inset 0 -2px 4px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.1)' }}>
          <motion.div
            className="absolute top-1/2 left-1/2 rounded-full bg-gray-900"
            style={{ 
              width: 12, height: 12, 
              transform: 'translate(-50%, -50%)',
              transformOrigin: 'center',
            }}
            animate={{ scaleY: blink ? 0.05 : 1, scaleX: blink ? 1 : 1 }}
            transition={{ duration: 0.1 }}
          />
          <div className="absolute" style={{ 
            width: 4, height: 4, 
            borderRadius: '50%', 
            background: 'rgba(255,255,255,0.9)',
            top: '25%', left: '25%',
            opacity: blink ? 0 : 1,
            transition: 'opacity 0.1s',
          }} />
          <div className="absolute" style={{ 
            width: 2, height: 2, 
            borderRadius: '50%', 
            background: 'rgba(255,255,255,0.5)',
            bottom: '20%', right: '20%',
            opacity: blink ? 0 : 0.7,
            transition: 'opacity 0.1s',
          }} />
          <motion.div
            className="absolute inset-0 rounded-full bg-gray-900"
            style={{ 
              top: -eyelidHeight,
              borderRadius: '50% 50% 0 0',
              background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
              zIndex: 10,
            }}
            animate={{ top: blink ? 0 : -14 }}
            transition={{ duration: 0.1, ease: 'easeInOut' }}
          />
        </div>
      </div>

      <div
        className="absolute top-1/2 left-1/2"
        style={{ 
          transform: `translate(-50%, -50%) translate(${rightEyeX}px, ${rightEyeY}px)`,
          transition: 'transform 0.08s linear',
        }}
      >
        <div className="relative" style={{ width: 28, height: 28, borderRadius: '50% 50% 45% 55%', background: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)', boxShadow: 'inset 0 -2px 4px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.1)' }}>
          <motion.div
            className="absolute top-1/2 left-1/2 rounded-full bg-gray-900"
            style={{ 
              width: 12, height: 12, 
              transform: 'translate(-50%, -50%)',
              transformOrigin: 'center',
            }}
            animate={{ scaleY: blink ? 0.05 : 1, scaleX: blink ? 1 : 1 }}
            transition={{ duration: 0.1 }}
          />
          <div className="absolute" style={{ 
            width: 4, height: 4, 
            borderRadius: '50%', 
            background: 'rgba(255,255,255,0.9)',
            top: '25%', left: '25%',
            opacity: blink ? 0 : 1,
            transition: 'opacity 0.1s',
          }} />
          <div className="absolute" style={{ 
            width: 2, height: 2, 
            borderRadius: '50%', 
            background: 'rgba(255,255,255,0.5)',
            bottom: '20%', right: '20%',
            opacity: blink ? 0 : 0.7,
            transition: 'opacity 0.1s',
          }} />
          <motion.div
            className="absolute inset-0 rounded-full bg-gray-900"
            style={{ 
              top: -eyelidHeight,
              borderRadius: '50% 50% 0 0',
              background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
              zIndex: 10,
            }}
            animate={{ top: blink ? 0 : -14 }}
            transition={{ duration: 0.1, ease: 'easeInOut' }}
          />
        </div>
      </div>

      {isHovering && (
        <motion.div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-gray-500 font-mono"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ whiteSpace: 'nowrap' }}
        >
          <span className="opacity-50">[ </span>
          <span className="text-blue-400">tracking</span>
          <span className="opacity-50">: </span>
          <span className="text-green-400">{mousePos.x.toFixed(2)}</span>
          <span className="opacity-50">, </span>
          <span className="text-green-400">{mousePos.y.toFixed(2)}</span>
          <span className="opacity-50"> ]</span>
        </motion.div>
      )}

      {isHovering && Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-blue-400/30"
          style={{ 
            width: 4, height: 4,
            left: '50%',
            top: '50%',
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0, 1, 0],
            opacity: [0, 0.6, 0],
            x: [0, Math.cos(i * Math.PI / 4) * 140],
            y: [0, Math.sin(i * Math.PI / 4) * 140],
          }}
          transition={{ 
            duration: 2,
            delay: i * 0.1,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </motion.div>
  );
}