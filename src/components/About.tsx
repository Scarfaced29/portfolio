import { motion } from "framer-motion";
import { Section } from "./Section";
import { personalInfo } from "../data/portfolio";
import { Code, Brain, Zap, GraduationCap, Award, BookOpen } from "lucide-react";
import { cn } from "../lib/utils";

export function About() {
  const highlights = [
    { icon: Code, label: "Years Coding", value: "5+", desc: "Started with Python, now full-stack" },
    { icon: Brain, label: "AI Projects", value: "8+", desc: "LLMs, CV, TinyML, RAG systems" },
    { icon: Zap, label: "Hardware Projects", value: "6+", desc: "PCBs, ESP32, FPGA, Robotics" },
    { icon: GraduationCap, label: "Current Focus", value: "ECE", desc: "Embedded ML & Computer Architecture" },
  ];

  const philosophy = [
    {
      title: "Code as a tool for thinking",
      desc: "I write code to understand problems better. The act of implementing forces clarity."
    },
    {
      title: "Hardware meets software",
      desc: "The most interesting problems live at the boundary. Embedded ML, robotics, real-time systems."
    },
    {
      title: "AI as a collaborator",
      desc: "I use LLMs daily — not just for code generation, but for architecture discussions, debugging, and learning."
    },
    {
      title: "Build to learn",
      desc: "Side projects are my primary learning mechanism. Every project here started as \"I wonder if I can...\""
    },
  ];

  return (
    <Section
      id="about"
      title="About"
      subtitle="A bit about my background, interests, and how I approach problems."
    >
      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="prose prose-invert max-w-none text-gray-300/90 leading-relaxed">
            <p className="text-lg mb-4">
              I'm <span className="font-bold text-white">{personalInfo.name}</span>, a first-year Electrical & Computer Engineering student at UC Berkeley. My journey started with competitive programming in high school, which taught me to think algorithmically and appreciate clean abstractions.
            </p>
            <p className="mb-4">
              Since then, I've gravitated toward the intersection of <span className="text-blue-400 font-medium">hardware</span> and <span className="text-purple-400 font-medium">software</span> — building systems that sense, think, and act in the physical world. Whether it's deploying a quantized neural network on an ESP32, designing a custom motor driver PCB, or architecting a RAG pipeline for research papers, I enjoy the full stack from silicon to service.
            </p>
            <p className="mb-4">
              I'm a heavy user of AI tools — not just for code completion, but as a <span className="text-green-400 font-medium">thinking partner</span>. I use LLMs to explore design spaces, debug subtle issues, learn new domains quickly, and automate tedious work. This portfolio itself was built with significant AI assistance.
            </p>
            <p>
              Currently exploring: <span className="font-medium text-orange-400">TinyML optimization</span>, <span className="font-medium text-purple-400">RISC-V architecture</span>, and <span className="font-medium text-blue-400">multi-agent AI systems</span>.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                className="p-4 rounded-xl bg-gray-900/30 border border-white/5 hover:border-white/10 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <item.icon className="w-5 h-5 text-blue-400" />
                  <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">{item.label}</span>
                </div>
                <div className="text-3xl font-bold text-white">{item.value}</div>
                <div className="text-xs text-gray-500 mt-1">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6"
        >
          <h3 className="text-2xl font-bold text-white mb-2">How I Work</h3>
          <p className="text-gray-400">Principles that guide my approach to engineering and learning.</p>
          
          <div className="space-y-4">
            {philosophy.map((item, i) => (
              <motion.div
                key={item.title}
                className="p-5 rounded-2xl bg-gray-900/30 border border-white/5 hover:border-blue-500/20 hover:bg-gray-900/50 transition-all group relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h4 className="font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">{item.title}</h4>
                <p className="text-gray-300/80 text-sm leading-relaxed">{item.desc}</p>
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.3), transparent)' }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-8 p-5 rounded-2xl"
            style={{ 
              background: 'linear-gradient(135deg, rgba(59,130,246,0.1) 0%, rgba(139,92,246,0.1) 100%)',
              border: '1px solid rgba(59,130,246,0.2)',
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-sm text-blue-400">STATUS: ACTIVE</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500 block mb-1">Seeking</span>
                <span className="text-white font-medium">Summer 2025 Internship</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">Location</span>
                <span className="text-white font-medium">{personalInfo.location}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">Availability</span>
                <span className="text-white font-medium">May 2025</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">Focus</span>
                <span className="text-white font-medium">Embedded ML / Systems</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}