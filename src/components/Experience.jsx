import { motion } from "framer-motion";

function Experience() {
  const experience = [
    {
      role: "Software Development Intern",
      org: "Systech Limited",
      period: "Jan 2026 – Dec 2026",
      points: [
        "Wrote SCSS for the front end of Fundmaster, Systech's main pension administration product.",
        "Wrote unit tests for every function developed on a Java EE enterprise application.",
        "Built Jenkins pipelines (Docker, GitHub CLI, GitHub Webhooks) that run the tests before deployment and stop the release when a test fails.",
        "Worked on Fedora Linux and kept source control and deployment documentation current.",
      ],
    },
    {
      role: "Software Development Attachee",
      org: "Systech Limited",
      period: "May – Aug 2025",
      points: [
        "Built an Online Catalogue System with Java, Spring Boot and React, designing REST APIs and responsive front-end interfaces from stakeholder requirements.",
        "Began working on Fedora Linux.",
      ],
    },
    {
      role: "Linux (Fedora) User and Developer",
      org: "Daily development environment",
      period: "2025 – Present",
      points: [
        "Using Fedora Linux as my working environment since 2025, starting during my attachment at Systech Limited.",
        "Day-to-day work with the command line, Git and GitHub, and open-source tools such as PostgreSQL, Flask, React, Spring Boot and Node.js.",
      ],
    },
    {
      role: "Student Mentor",
      org: "Form Four students",
      period: "3 months, after high school",
      points: [
        "Mentored a group of Form Four students over a three-month period, guiding their learning and offering support and encouragement.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-gray-950/40 relative overflow-hidden border-t border-gray-900">
      <div className="absolute right-0 top-1/3 w-80 h-80 rounded-full bg-blue-600/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold tracking-tight font-display"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Experience
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto"></div>
          <p className="text-gray-400 text-sm sm:text-base font-sans">
            Where I have worked, learned and led.
          </p>
        </div>

        <div className="space-y-6">
          {experience.map((item, index) => (
            <motion.div
              key={index}
              className="glass-panel p-6 rounded-2xl shadow-xl hover:border-gray-700/80 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                <div>
                  <h3 className="text-xl font-bold text-white font-display">{item.role}</h3>
                  <p className="text-sm font-semibold text-blue-400">{item.org}</p>
                </div>
                <span className="text-xs font-semibold text-gray-500 tracking-wide">{item.period}</span>
              </div>
              <ul className="list-disc list-outside pl-5 space-y-1.5 text-gray-400 text-sm leading-relaxed font-sans">
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
