import { motion } from "framer-motion";
import { Section } from "./Section";
import { ExperienceCard } from "./ExperienceCard";
import { experiences } from "../data/portfolio";
import { cn } from "../lib/utils";

export function Experience() {
  const sortedExperiences = [...experiences].sort((a, b) => {
    const typeOrder = { education: 0, work: 1, project: 2, leadership: 3 };
    return typeOrder[a.type] - typeOrder[b.type];
  });

  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Education, work, research, and leadership — the path that led me here."
    >
      <div className="space-y-6">
        {sortedExperiences.map((experience, index) => (
          <ExperienceCard key={experience.id} experience={experience} index={index} />
        ))}
      </div>

      <motion.div
        className="mt-12 pt-8 border-t border-white/5"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          {[
            { type: "education", label: "Education", color: "#3b82f6" },
            { type: "work", label: "Experience", color: "#22c55e" },
            { type: "project", label: "Research", color: "#a855f7" },
            { type: "leadership", label: "Leadership", color: "#f97316" },
          ].map((item) => (
            <div key={item.type} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full border-2"
                style={{ 
                  borderColor: item.color,
                  background: '#0f172a',
                  boxShadow: `0 0 8px ${item.color}80`,
                }}
              />
              <span className="text-gray-400 font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}