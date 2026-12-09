import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Mail,
  MapPin,
  GraduationCap,
  Send,
  User,
  Github,
  Linkedin,
  Code2,
  Globe,
  Copy,
  Check,
  MessageSquare,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CONTACT_EMAIL = "vpatel914235@gmail.com";

const personalDetails = [
  { icon: <User size={20} />, label: "Name", value: "Vishal Choudhary" },
  { icon: <Mail size={20} />, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: <MapPin size={20} />, label: "Location", value: "Vadodara, Gujarat, India" },
  { icon: <GraduationCap size={20} />, label: "Education", value: "B.Tech CSE (2023–2027)" },
];

const professionalLinks = [
  {
    name: "GitHub",
    handle: "NULLPOINTERCODER",
    href: "https://github.com/NULLPOINTERCODER",
    icon: <Github size={18} />,
  },
  {
    name: "LinkedIn",
    handle: "Vishal Choudhary",
    href: "https://www.linkedin.com/in/vishal-choudhary-45a931344/",
    icon: <Linkedin size={18} />,
  },
  {
    name: "LeetCode",
    handle: "vishal_patel1",
    href: "https://leetcode.com/u/vishal_patel1/",
    icon: <Code2 size={18} />,
  },
  {
    name: "Portfolio",
    handle: "Personal Website",
    href: "https://original-portfolio-rouge.vercel.app/",
    icon: <Globe size={18} />,
  },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      toast({
        title: "Email copied!",
        description: `${CONTACT_EMAIL} copied to clipboard.`,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hi Vishal,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    toast({
      title: "Opening your email client",
      description: `Composing message to ${CONTACT_EMAIL}.`,
    });

    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  const handleWhatsAppSend = () => {
    if (!formData.name.trim() || !formData.message.trim()) {
      toast({
        title: "Please fill in your name and message",
        description: "Enter your name and message before sending via WhatsApp.",
      });
      return;
    }
    const whatsappNumber = "919142359287";
    const text = `*New Portfolio Message*%0A%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Email:* ${encodeURIComponent(formData.email || "N/A")}%0A*Message:* ${encodeURIComponent(formData.message)}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Open to AI/ML, Generative AI, and Backend / Full-Stack Software Engineering opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left: Personal Details & Professional Links */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-foreground">Contact Details</h3>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 transition-colors"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? "Copied" : "Copy Email"}
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {personalDetails.map((detail, index) => (
                  <motion.div
                    key={detail.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.25 + index * 0.08 }}
                    whileHover={{
                      scale: 1.03,
                      y: -4,
                      boxShadow: "0 10px 30px rgba(139, 92, 246, 0.2)",
                    }}
                    className="glass-card p-4 card-glow transition-colors duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        {detail.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">{detail.label}</p>
                        {detail.href ? (
                          <a
                            href={detail.href}
                            className="text-sm font-medium text-primary hover:underline truncate block"
                          >
                            {detail.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-foreground truncate">
                            {detail.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Professional Links */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Professional Profiles</h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {professionalLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, y: -3 }}
                    className="glass-card p-4 border border-white/10 hover:border-primary/40 flex items-center gap-3 transition-all"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      {link.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-muted-foreground">{link.name}</div>
                      <div className="text-sm font-medium text-foreground truncate">{link.handle}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            whileHover={{
              boxShadow: "0 20px 50px rgba(139, 92, 246, 0.1)",
            }}
            className="glass-card p-8 card-glow"
          >
            <h3 className="text-2xl font-semibold text-foreground mb-6 text-center sm:text-left">
              Send Me a Message
            </h3>
            <form onSubmit={handleEmailSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-primary transition-all text-foreground"
                    placeholder="Your Name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-primary transition-all text-foreground"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-muted-foreground mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-primary transition-all text-foreground"
                  placeholder="Collaboration / Engineering Role / Project"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:border-primary transition-all text-foreground resize-none"
                  placeholder="Tell me about the opportunity or project..."
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send size={17} />
                  {isSubmitting ? "Opening..." : "Send via Email"}
                </motion.button>

                <motion.button
                  type="button"
                  onClick={handleWhatsAppSend}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-outline flex items-center justify-center gap-2"
                >
                  <MessageSquare size={17} />
                  Send via WhatsApp
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
