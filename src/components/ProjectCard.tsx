import { motion } from "framer-motion";
import { Project } from "../data/portfolio";
import { Github, ExternalLink } from "lucide-react";
import { cn } from "../lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      className={cn(
        "group relative bg-gray-900/50 border border-white/5 rounded-2xl p-6",
        "hover:border-blue-500/30 hover:bg-gray-900/80",
        "transition-all duration-500",
        "overflow-hidden"
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      style={{ 
        background: 'linear-gradient(180deg, rgba(30,41,59,0.8) 0%, rgba(15,23,42,0.9) 100%)',
      }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ 
          background: 'radial-gradient(ellipse at top right, rgba(59,130,246,0.1) 0%, transparent 70%)',
          opacity: 0,
        }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      {project.featured && (
        <motion.span
          className="absolute top-4 right-4 px-2 py-0.5 text-xs font-mono font-medium rounded-full"
          style={{ 
            background: 'linear-gradient(90deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))',
            border: '1px solid rgba(59,130,246,0.3)',
            color: '#93c5fd',
          }}
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          Featured
        </motion.span>
      )}

      <div className="relative z-10 space-y-4">
        <h3 className="text-xl font-bold tracking-tight group-hover:text-blue-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-300/90 leading-relaxed text-base">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech, i) => (
            <motion.span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono rounded-lg"
              style={{ 
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.2)',
                color: '#93c5fd',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.03 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-2 border-t border-white/5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-400 transition-colors group"
            >
              <Github className="w-4 h-4" />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-green-400 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>

      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{ 
          boxShadow: 'inset 0 0 0 1px rgba(59,130,246,0)',
        }}
        animate={{ 
          boxShadow: 'inset 0 0 0 1px rgba(59,130,246,0.3)',
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.article>
  );
}