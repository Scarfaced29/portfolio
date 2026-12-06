import { motion } from "framer-motion";
import { Experience, experienceTypeLabels, experienceTypeColors } from "../data/portfolio";
import { Calendar, Building2, GraduationCap, Briefcase, FlaskConical, Users } from "lucide-react";
import { cn } from "../lib/utils";

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

const typeIcons = {
  education: GraduationCap,
  work: Briefcase,
  project: FlaskConical,
  leadership: Users,
};

export function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const TypeIcon = typeIcons[experience.type];
  const typeLabel = experienceTypeLabels[experience.type];
  const typeColor = experienceTypeColors[experience.type];

  return (
    <motion.div
      className={cn(
        "relative flex gap-6 p-6 bg-gray-900/30 border rounded-2xl",
        "hover:border-white/10 hover:bg-gray-900/50",
        "transition-all duration-300",
        typeColor
      )}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <div className="relative flex-shrink-0 w-12">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/5" />
        <motion.div
          className="relative w-3 h-3 rounded-full border-2 flex-shrink-0"
          style={{ 
            borderColor: experience.type === 'education' ? '#3b82f6' :
              experience.type === 'work' ? '#22c55e' :
              experience.type === 'project' ? '#a855f7' : '#f97316',
            background: 'rgba(15,23,42,1)',
            boxShadow: '0 0 0 4px rgba(15,23,42,1), 0 0 12px currentColor',
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 flex-wrap mb-2">
          <TypeIcon className="w-5 h-5 text-gray-400" />
          <span className="text-sm font-medium text-gray-300">{typeLabel}</span>
          <span className="w-px h-4 bg-white/10" />
          <span className="text-sm font-mono text-gray-500">{experience.period}</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-1">{experience.role}</h3>
        <p className="text-blue-400/90 text-sm font-medium mb-4">{experience.company}</p>
        <ul className="space-y-2 text-gray-300/80 text-sm leading-relaxed">
          {experience.description.map((item, i) => (
            <motion.li
              key={i}
              className="flex items-start gap-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.05 }}
            >
              <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: 'currentColor', opacity: 0.5 }} />
              <span>{item}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}