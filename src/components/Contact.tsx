import { motion } from "framer-motion";
import { Section } from "./Section";
import { SocialLinkButton } from "./SocialLink";
import { personalInfo, socialLinks } from "../data/portfolio";
import { Mail, MapPin, Calendar, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";

export function Contact() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setFormState("success");
    setFormData({ name: "", email: "", message: "" });
    
    setTimeout(() => setFormState("idle"), 3000);
  };

  return (
    <Section
      id="contact"
      title="Contact"
      subtitle="Currently open to summer 2025 internship opportunities. Let's build something together."
    >
      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Get In Touch</h3>
            <p className="text-gray-300/90 leading-relaxed">
              I'm always interested in hearing about interesting problems, research collaborations, or internship opportunities. 
              The best way to reach me is via email or LinkedIn.
            </p>

            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: MapPin, label: "Location", value: personalInfo.location, href: null },
                { icon: Calendar, label: "Availability", value: "May 2025 (Summer)", href: null },
                { icon: Clock, label: "Response Time", value: "Usually within 24h", href: null },
              ].map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href || "#"}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl bg-gray-900/30 border border-white/5",
                    "hover:border-blue-500/30 hover:bg-gray-900/50 transition-all",
                    item.href ? "cursor-pointer" : "cursor-default"
                  )}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  whileHover={{ x: 4 }}
                  onClick={item.href ? undefined : (e) => e.preventDefault()}
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-blue-400" style={{ background: 'rgba(59,130,246,0.1)' }}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-gray-500 uppercase tracking-wider block">{item.label}</span>
                    <span className="text-white">{item.value}</span>
                  </div>
                  {item.href && <ArrowRight className="w-4 h-4 text-gray-500 ml-auto" />}
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            className="p-6 rounded-2xl bg-gray-900/30 border border-white/5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="font-semibold text-white mb-4">Quick Message</h4>
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className={cn(
                    "w-full px-4 py-3 rounded-lg bg-gray-950 border border-white/5",
                    "focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50",
                    "text-white placeholder-gray-600 transition-all",
                    "disabled:opacity-50"
                  )}
                  disabled={formState !== "idle"}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className={cn(
                    "w-full px-4 py-3 rounded-lg bg-gray-950 border border-white/5",
                    "focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50",
                    "text-white placeholder-gray-600 transition-all",
                    "disabled:opacity-50"
                  )}
                  disabled={formState !== "idle"}
                  required
                />
              </div>
              <textarea
                name="message"
                placeholder="What's on your mind?"
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                rows={4}
                className={cn(
                  "w-full px-4 py-3 rounded-lg bg-gray-950 border border-white/5",
                  "focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50",
                  "text-white placeholder-gray-600 transition-all resize-none",
                  "disabled:opacity-50"
                )}
                disabled={formState !== "idle"}
                required
              />
              <motion.button
                type="submit"
                disabled={formState !== "idle"}
                className={cn(
                  "w-full py-3 px-6 rounded-lg font-medium transition-all",
                  "flex items-center justify-center gap-2",
                  formState === "submitting"
                    ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                    : formState === "success"
                    ? "bg-green-500/20 text-green-400 border border-green-500/30"
                    : "bg-blue-500 hover:bg-blue-600 text-white hover:shadow-lg hover:shadow-blue-500/20"
                )}
                whileHover={formState === "idle" ? { scale: 1.02 } : {}}
                whileTap={formState === "idle" ? { scale: 0.98 } : {}}
              >
                {formState === "submitting" && (
                  <motion.span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                )}
                {formState === "success" ? (
                  <>
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                    <span>Sent!</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
              {formState === "error" && (
                <p className="text-sm text-red-400 text-center">Failed to send. Please try email directly.</p>
              )}
            </form>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-8"
        >
          <div className="p-6 rounded-2xl bg-gray-900/30 border border-white/5">
            <h3 className="text-xl font-bold text-white mb-6">Connect</h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link, i) => (
                <SocialLinkButton key={link.label} link={link} index={i} size="lg" />
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl" style={{ 
            background: 'linear-gradient(135deg, rgba(59,130,246,0.1) 0%, rgba(139,92,246,0.1) 100%)',
            border: '1px solid rgba(59,130,246,0.2)',
          }}> 
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Open to Opportunities
            </h3>
            <p className="text-gray-300/90 mb-4">
              I'm actively looking for a <span className="font-medium text-blue-400">Summer 2025 internship</span> 
              in embedded systems, machine learning infrastructure, or full-stack engineering.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3 rounded-xl bg-gray-950/50 border border-white/5">
                <span className="text-gray-500 block mb-1">Role Type</span>
                <span className="text-white font-medium">Internship / Co-op</span>
              </div>
              <div className="p-3 rounded-xl bg-gray-950/50 border border-white/5">
                <span className="text-gray-500 block mb-1">Start Date</span>
                <span className="text-white font-medium">May/June 2025</span>
              </div>
              <div className="p-3 rounded-xl bg-gray-950/50 border border-white/5">
                <span className="text-gray-500 block mb-1">Duration</span>
                <span className="text-white font-medium">12-16 weeks</span>
              </div>
              <div className="p-3 rounded-xl bg-gray-950/50 border border-white/5">
                <span className="text-gray-500 block mb-1">Location</span>
                <span className="text-white font-medium">On-site / Hybrid</span>
              </div>
            </div>
            <motion.a
              href={personalInfo.email}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium"
              style={{ 
                background: 'linear-gradient(90deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))',
                border: '1px solid rgba(59,130,246,0.3)',
                color: '#93c5fd',
              }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(59,130,246,0.2)' }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail className="w-4 h-4" />
              Let's Talk
            </motion.a>
          </div>

          <motion.div
            className="p-6 rounded-2xl bg-gray-900/30 border border-white/5 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-gray-400 mb-4">Want the full details?</p>
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => e.preventDefault()}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download Resume (PDF)
            </motion.a>
            <p className="text-xs text-gray-600 mt-3">Coming soon — add your PDF to public/resume.pdf</p>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}