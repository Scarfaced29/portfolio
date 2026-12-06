import { motion } from "framer-motion";
import { Section } from "./Section";
import { SkillBadge } from "./SkillBadge";
import { skills, skillCategories } from "../data/portfolio";
import { cn } from "../lib/utils";

export function Skills() {
  const categorizedSkills = skillCategories.map(cat => ({
    ...cat,
    skills: skills.filter(s => s.category === cat.key).sort((a, b) => b.level - a.level),
  }));

  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="Technologies I've worked with, organized by category. Levels reflect practical experience (1-5)."
    >
      <div className="space-y-12">
        {categorizedSkills.map((category, catIndex) => (
          <motion.div
            key={category.key}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: catIndex * 0.1, duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-sm font-bold"
                style={{ 
                  background: category.bg.replace('bg-', 'bg-').replace('/10', '/20'),
                  color: category.color.replace('text-', ''),
                  border: `1px solid ${category.color.replace('text-', '').replace('400', '500')}33`,
                }}
              >
                {category.key.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl font-bold" style={{ color: category.color.replace('text-', '') }}>
                  {category.label}
                </h3>
                <p className="text-sm text-gray-500">{category.skills.length} technologies</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, skillIndex) => (
                <SkillBadge key={skill.name} skill={skill} index={catIndex * 20 + skillIndex} />
              ))}
            </div>
          </motion.div>
        ))}

        <motion.div
          className="pt-8 border-t border-white/5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm text-gray-500 mb-4 text-center">Proficiency Scale</p>
          <div className="flex items-center justify-center gap-8 text-sm">
            {[1, 2, 3, 4, 5].map((level) => (
              <div key={level} className="flex items-center gap-2 text-gray-400">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <div
                      key={dot}
                      className="w-2 h-2 rounded-full"
                      style={{ 
                        background: dot <= level ? '#3b82f6' : 'rgba(255,255,255,0.1)',
                        border: dot <= level ? 'none' : '1px solid rgba(255,255,255,0.1)',
                      }}
                    />
                  ))}
                </div>
                <span>{level}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-600 mt-4 text-center max-w-md mx-auto">
            1: Familiar · 2: Comfortable · 3: Proficient · 4: Advanced · 5: Expert
          </p>
        </motion.div>
      </div>
    </Section>
  );
}