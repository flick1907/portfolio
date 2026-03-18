"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Send, Github, Linkedin, Mail, Zap } from "lucide-react"

const socialLinks = [
  { name: "GitHub", icon: Github, href: "https://github.com/flick1907", color: "hover:text-foreground hover:border-foreground" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/lavesh-sachdev-8288b0348", color: "hover:text-neon-cyan hover:border-neon-cyan" },
  { name: "Email", icon: Mail, href: "mailto:laveshsachdev06@gmail.com", color: "hover:text-neon-magenta hover:border-neon-magenta" },
]

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: "", email: "", message: "" })
  }

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative min-h-screen flex items-center py-24 px-6"
    >
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-neon-cyan/5 to-transparent" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-neon-magenta/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-neon-cyan/5 rounded-full blur-[120px]" />
      </div>

      {/* Animated border lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-magenta/30 to-transparent" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-1 text-xs font-mono tracking-widest text-neon-cyan border border-neon-cyan/30 rounded-full bg-neon-cyan/5">
              GET IN TOUCH
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            <span className="text-foreground">Let&apos;s </span>
            <span className="text-neon-cyan text-glow-cyan">Connect</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-muted-foreground max-w-lg mx-auto"
          >
            Have a project in mind or want to collaborate? Feel free to reach out!
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="p-8 rounded-2xl border border-neon-cyan/20 bg-card/30 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Send className="w-5 h-5 text-neon-cyan" />
                Send a Message
              </h3>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neon-cyan/20 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-neon-cyan" />
                  </div>
                  <h4 className="text-xl font-bold text-neon-cyan mb-2">Message Sent!</h4>
                  <p className="text-muted-foreground">
                    Thanks for reaching out. I&apos;ll get back to you soon!
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 text-sm text-neon-cyan hover:underline"
                  >
                    Send another message
                  </motion.button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState(s => ({ ...s, name: e.target.value }))}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border/50 bg-input/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState(s => ({ ...s, email: e.target.value }))}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border/50 bg-input/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-colors"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Your Message
                    </label>
                    <textarea
                      value={formState.message}
                      onChange={(e) => setFormState(s => ({ ...s, message: e.target.value }))}
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-border/50 bg-input/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold bg-neon-cyan text-primary-foreground hover:bg-neon-cyan/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed box-glow-cyan"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right side - Social & info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-8"
          >
            {/* Social links */}
            <div className="p-6 rounded-2xl border border-border/30 bg-card/20 backdrop-blur-sm">
              <h3 className="text-sm font-mono text-muted-foreground mb-4">CONNECT WITH ME</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target={social.name !== "Email" ? "_blank" : undefined}
                    rel={social.name !== "Email" ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className={`p-4 rounded-xl border border-border/50 bg-muted/30 text-muted-foreground transition-all ${social.color}`}
                    title={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Contact info */}
            <div className="p-6 rounded-2xl border border-neon-magenta/20 bg-card/20 backdrop-blur-sm">
              <h3 className="text-sm font-mono text-muted-foreground mb-4">CONTACT INFO</h3>
              <div className="space-y-4">
                <motion.a
                  href="mailto:laveshsachdev06@gmail.com"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.7 }}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="flex items-center gap-4 p-3 rounded-xl border border-border/30 bg-muted/20 hover:border-neon-cyan/50 transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-neon-magenta/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-neon-magenta" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">Email</div>
                    <div className="text-xs text-neon-magenta">laveshsachdev06@gmail.com</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://github.com/flick1907"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="flex items-center gap-4 p-3 rounded-xl border border-border/30 bg-muted/20 hover:border-neon-cyan/50 transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center">
                    <Github className="w-5 h-5 text-neon-cyan" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">GitHub</div>
                    <div className="text-xs text-neon-cyan">github.com/flick1907</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/lavesh-sachdev-8288b0348"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.9 }}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="flex items-center gap-4 p-3 rounded-xl border border-border/30 bg-muted/20 hover:border-neon-cyan/50 transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-neon-purple/10 flex items-center justify-center">
                    <Linkedin className="w-5 h-5 text-neon-purple" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">LinkedIn</div>
                    <div className="text-xs text-neon-purple">Lavesh Sachdev</div>
                  </div>
                </motion.a>
              </div>
            </div>

            {/* Availability message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
              className="p-6 rounded-2xl border border-neon-purple/20 bg-gradient-to-br from-neon-purple/5 to-neon-cyan/5"
            >
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="text-neon-purple font-semibold">Currently available</span> for 
                freelance projects and full-time opportunities. Let&apos;s build something amazing together!
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="mt-24 pt-8 border-t border-border/30 text-center"
        >
          <p className="text-sm text-muted-foreground">
            Crafted with passion by{" "}
            <span className="text-neon-cyan">Lavesh Sachdev</span>
          </p>
        </motion.footer>
      </div>
    </section>
  )
}
