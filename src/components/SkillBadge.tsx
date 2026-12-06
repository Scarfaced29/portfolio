import { motion } from "framer-motion";
import { Skill, skillCategories } from "../data/portfolio";
import { cn } from "../lib/utils";

interface SkillBadgeProps {
  skill: Skill;
  index: number;
  size?: "sm" | "md" | "lg";
}

export function SkillBadge({ skill, index, size = "md" }: SkillBadgeProps) {
  const category = skillCategories.find(c => c.key === skill.category);
  
  const sizeClasses = {
    sm: "px-2.5 py-1 text-xs gap-1.5",
    md: "px-3 py-1.5 text-sm gap-2",
    lg: "px-4 py-2 text-base gap-2.5",
  };

  const levelDots = Array.from({ length: 5 }, (_, i) => (
    <motion.span
      key={i}
      className="w-1.5 h-1.5 rounded-full transition-colors"
      initial={{ scale: 0 }}
      animate={{ scale: i < skill.level ? 1 : 0 }}
      transition={{ delay: index * 0.03 + i * 0.05, type: "spring", stiffness: 300 }}
      style={
        i < skill.level
          ? { backgroundColor: "currentColor" }
          : { backgroundColor: "rgba(255,255,255,0.15)" }
      }
    />
  ));

  return (
    <motion.div
      className={cn(
        "inline-flex items-center group cursor-default",
        category?.bg,
        "border border-white/5 rounded-xl",
        sizeClasses[size],
        "hover:border-white/10 hover:bg-white/5 transition-all duration-300"
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      style={{ color: category?.color.replace('text-', '') }}
    >
      <span className="font-medium tracking-tight">{skill.name}</span>
      <div className="flex items-center" aria-label={`Proficiency: ${skill.level}/5`}>
        {levelDots}
      </div>
    </motion.div>
  );
}