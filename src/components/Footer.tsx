import { motion } from "framer-motion";
import { personalInfo, socialLinks } from "../data/portfolio";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { cn } from "../lib/utils";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-6 md:px-12 lg:px-20 border-t border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.3), transparent)' }} />

      <div className="relative max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <span className="font-bold text-xl tracking-tight text-white">
              Alex<span className="text-blue-400">.</span>
            </span>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              ECE Student • Programmer • AI Enthusiast
              <br />
              Building intelligent systems at the intersection of hardware and software.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-gray-900/50 border border-white/5 text-gray-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  aria-label={link.label}
                >
                  {link.icon === "github" && <Github className="w-5 h-5" />}
                  {link.icon === "linkedin" && <Linkedin className="w-5 h-5" />}
                  {link.icon === "mail" && <Mail className="w-5 h-5" />}
                  {link.icon === "twitter" && <Twitter className="w-5 h-5" />}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-start-2"
          >
            <h4 className="font-semibold text-white mb-4">Navigate</h4>
            <nav className="space-y-2">
              {[
                { href: "#hero", label: "Home" },
                { href: "#about", label: "About" },
                { href: "#skills", label: "Skills" },
                { href: "#projects", label: "Projects" },
                { href: "#experience", label: "Experience" },
                { href: "#contact", label: "Contact" },
              ].map((item) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-gray-400 hover:text-blue-400 transition-colors"
                  whileHover={{ x: 4 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-start-3"
          >
            <h4 className="font-semibold text-white mb-4">Built With</h4>
            <div className="flex flex-wrap gap-2">
              {(() => ["React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Vite", "Lucide Icons"]
                .map((tech, i) => (
                  <motion.span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono rounded-lg"
                    style={{ 
                      background: 'rgba(59,130,246,0.1)',
                      border: '1px solid rgba(59,130,246,0.2)',
                      color: '#93c5fd',
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.03 }}
                  >
                    {tech}
                  </motion.span>
                )))()}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-sm text-gray-500">
            © {currentYear} {personalInfo.name}. Built with code, curiosity, and a lot of AI assistance.{'\u00A0'}
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-600 font-mono">
            <span>v1.0.0</span>
            <span className="w-px h-4 bg-white/10" />
            <span>MIT License</span>
            <span className="w-px h-4 bg-white/10" />
            <a href="https://github.com/alexchen/portfolio" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
              View Source
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}