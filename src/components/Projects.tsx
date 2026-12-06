import { motion } from "framer-motion";
import { Section } from "./Section";
import { ProjectCard } from "./ProjectCard";
import { projects } from "../data/portfolio";
import { Filter, Star } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";

export function Projects() {
  const [filter, setFilter] = useState<"all" | "featured">("all");
  
  const filteredProjects = filter === "featured" 
    ? projects.filter(p => p.featured)
    : projects;

  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="A selection of things I've built. Most are open source — check the code on GitHub."
    >
      <motion.div
        className="flex items-center justify-between mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 bg-gray-900/30 border border-white/5 rounded-xl p-1">
          {[
            { value: "all", label: "All Projects", count: projects.length },
            { value: "featured", label: "Featured", count: projects.filter(p => p.featured).length },
          ].map((tab) => (
            <motion.button
              key={tab.value}
              onClick={() => setFilter(tab.value as "all" | "featured")}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                filter === tab.value
                  ? "bg-white/5 text-white shadow-lg"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {filter === "featured" && tab.value === "featured" && <Star className="w-4 h-4 mr-1" />}
              {tab.label}
              <span className={cn(
                "ml-2 px-1.5 py-0.5 text-xs rounded font-mono",
                filter === tab.value ? "bg-white/10 text-white" : "bg-white/5 text-gray-500"
              )}>
                {tab.count}
              </span>
            </motion.button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Filter className="w-4 h-4" />
          <span className="font-mono">{filteredProjects.length} projects</span>
        </div>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial="initial"
        animate="animate"
        variants={{
          initial: { opacity: 0 },
          animate: {
            opacity: 1,
            transition: { staggerChildren: 0.08 },
          },
        }}
      >
        {filteredProjects.map((project, index) => (
          <motion.div key={project.id} variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}> 
            <ProjectCard project={project} index={index} />
          </motion.div>
        ))}
      </motion.div>

      {filteredProjects.length === 0 && (
        <motion.div
          className="text-center py-12 text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          No projects match this filter.
        </motion.div>
      )}
    </Section>
  );
}