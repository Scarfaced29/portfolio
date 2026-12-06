import { motion } from "framer-motion";
import { InteractiveHead } from "./InteractiveHead";
import { SocialLinkButton } from "./SocialLink";
import { personalInfo, socialLinks } from "../data/portfolio";
import { ArrowDown, Code, Zap, Brain } from "lucide-react";
import { cn } from "../lib/utils";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 pt-20"
      style={{ 
        background: 
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59,130,246,0.08) 0%, transparent 50%),'
          + ' radial-gradient(ellipse 60% 40% at 80% 100%, rgba(139,92,246,0.06) 0%, transparent 50%),'
          + ' linear-gradient(180deg, #0a0f1a 0%, #0f172a 50%, #0a0f1a 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{ 
          backgroundImage: 
            'linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px),'
            + ' linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl"
            style={{ 
              width: 300 + i * 100,
              height: 300 + i * 100,
              background: i === 1 ? 'rgba(59,130,246,0.08)' : i === 2 ? 'rgba(139,92,246,0.06)' : 'rgba(16,185,129,0.05)',
              top: `${10 + i * 15}%`,
              left: `${5 + i * 20}%`,
            }}
            animate={{ 
              x: [0, 30 * (i % 2 === 0 ? 1 : -1), 0],
              y: [0, 20 * (i % 3 === 0 ? 1 : -1), 0],
            }}
            transition={{ 
              duration: 15 + i * 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{ 
                background: 'linear-gradient(90deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))',
                border: '1px solid rgba(59,130,246,0.2)',
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <motion.span
                className="w-2 h-2 rounded-full"
                style={{ background: '#22c55e' }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-sm font-mono text-blue-300">ECE Student • Programmer • AI Enthusiast</span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {personalInfo.name.split(' ').map((part, i) => (
                <span key={i} className="block">
                  {part}
                  {i === 0 && <span className="text-blue-400">.</span>}
                </span>
              ))}
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-gray-300/90 max-w-xl mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {[
                { icon: Code, label: "Full Stack", color: "text-blue-400", bg: "bg-blue-500/10" },
                { icon: Brain, label: "AI/ML", color: "text-purple-400", bg: "bg-purple-500/10" },
                { icon: Zap, label: "Embedded", color: "text-orange-400", bg: "bg-orange-500/10" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-xl",
                    "border border-white/5",
                    item.bg,
                    item.color
                  )}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="flex items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {socialLinks.map((link, i) => (
                <SocialLinkButton key={link.label} link={link} index={i} size="md" />
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="flex items-center justify-center relative"
          >
            <div className="relative">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border"
                  style={{ 
                    borderColor: i === 1 ? 'rgba(59,130,246,0.2)' : i === 2 ? 'rgba(139,92,246,0.15)' : 'rgba(16,185,129,0.1)',
                    borderWidth: 1,
                    width: `calc(100% + ${i * 30}px)`,
                    height: `calc(100% + ${i * 30}px)`,
                    top: `${-i * 15}px`,
                    left: `${-i * 15}px`,
                  }}
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.05, 1],
                    borderRadius: ['50%', '40% 60% 50% 50%', '50%'],
                  }}
                  transition={{ 
                    duration: 12 + i * 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              ))}

              <InteractiveHead size={320} />

              <motion.div
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full"
                style={{ 
                  background: 'rgba(15,23,42,0.9)',
                  border: '1px solid rgba(59,130,246,0.2)',
                  backdropFilter: 'blur(8px)',
                }}
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <motion.span
                  className="w-2 h-2 rounded-full bg-green-400"
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-xs font-mono text-gray-400">Neural link active</span>
                <span className="text-xs font-mono text-blue-400">◉</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ 
            opacity: { delay: 1.2, duration: 0.6 },
            y: { duration: 2, repeat: Infinity }
          }}
        >
          <span className="text-xs font-mono tracking-wider uppercase">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </div>
    </section>
  );
}