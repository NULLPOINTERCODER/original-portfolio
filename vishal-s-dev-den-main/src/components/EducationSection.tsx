import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Calendar, Award, BookOpen } from "lucide-react";

const educationList = [
  {
    institution: "Parul University",
    status: "Pursuing",
    degree: "Bachelor of Technology – Computer Science and Engineering (CSE_CORE)",
    location: "Vadodara, Gujarat, India",
    scoreLabel: "Current CGPA",
    scoreValue: "8.38/10",
    period: "2023 – 2027",
    icon: <GraduationCap size={24} />,
    border: "border-primary/40",
    glow: "rgba(139, 92, 246, 0.25)",
    badgeClass: "bg-primary/15 text-primary border-primary/30",
    highlights: [
      "Core coursework in Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, and AI/ML",
      "Active participant in hackathons (SIH 2025 Institute Qualifier, PU Code Hackathon 2.0 Grand Finale)",
    ],
  },
  {
    institution: "ANS College",
    status: "Completed",
    degree: "Higher Secondary Education (Class XII)",
    location: "India",
    scoreLabel: "Percentage",
    scoreValue: "83%",
    period: "2020 – 2022",
    icon: <BookOpen size={24} />,
    border: "border-secondary/35",
    glow: "rgba(59, 130, 246, 0.2)",
    badgeClass: "bg-secondary/15 text-secondary border-secondary/30",
    highlights: [
      "Completed Higher Secondary studies with strong foundation in Mathematics and Science",
    ],
  },
];

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/25 mb-5 mx-auto">
            <GraduationCap size={30} className="text-primary" />
          </div>
          <h2 className="section-title">Education</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Academic background and verified academic performance
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {educationList.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 18px 40px ${edu.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "";
              }}
              className={`glass-card p-7 border ${edu.border} relative overflow-hidden transition-all flex flex-col justify-between gap-5`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
                    {edu.icon}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${edu.badgeClass}`}
                  >
                    {edu.status}
                  </span>
                </div>

                <h3 className="text-2xl font-bold gradient-text mb-1">{edu.institution}</h3>
                <p className="text-sm font-medium text-foreground/90 leading-snug mb-3">
                  {edu.degree}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={13} className="text-primary" />
                    {edu.period}
                  </span>
                  {edu.location !== "India" && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} className="text-primary" />
                      {edu.location}
                    </span>
                  )}
                </div>

                <ul className="space-y-2 text-xs text-muted-foreground">
                  {edu.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Award size={14} className="text-primary" />
                  {edu.scoreLabel}
                </span>
                <span className="text-lg font-bold text-foreground">{edu.scoreValue}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
