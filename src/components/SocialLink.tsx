import { motion } from "framer-motion";
import { SocialLink } from "../data/portfolio";
import { Github, Linkedin, Mail, Twitter, ExternalLink } from "lucide-react";
import { cn } from "../lib/utils";

const icons = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  twitter: Twitter,
};

export function SocialLinkButton({ link, index, size = "md" }: { link: SocialLink; index: number; size?: "sm" | "md" | "lg" }) {
  const Icon = icons[link.icon as keyof typeof icons] || ExternalLink;
  
  const sizeClasses = {
    sm: "w-9 h-9 text-sm",
    md: "w-11 h-11 text-base",
    lg: "w-14 h-14 text-lg",
  };

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "relative inline-flex items-center justify-center rounded-xl",
        "bg-gray-900/50 border border-white/5",
        "hover:border-blue-500/30 hover:bg-gray-900/80 hover:text-blue-400",
        "transition-all duration-300",
        "group",
        sizeClasses[size]
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      aria-label={link.label}
    >
      <Icon className="w-5 h-5 transition-transform group-hover:rotate-6" />
      <motion.div
        className="absolute inset-0 rounded-xl"
        style={{ 
          background: 'radial-gradient(circle at center, rgba(59,130,246,0.15) 0%, transparent 70%)',
          opacity: 0,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.a>
  );
}