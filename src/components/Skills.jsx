import { motion } from "framer-motion";

function Skills() {
  const skills = [
    { category: "Languages", items: ["Java (SE & EE)", "Python", "JavaScript", "TypeScript", "PHP", "Dart", "Kotlin", "C++"], icon: "💻" },
    { category: "Web & Enterprise", items: ["React", "Storybook", "Tailwind CSS", "SCSS", "HTML", "CSS", "Spring Boot", "Flask", "Node.js", "Express", "Django"], icon: "🌐" },
    { category: "Databases", items: ["PostgreSQL", "MySQL", "SQLite", "Oracle", "Firebase"], icon: "📊" },
    { category: "Mobile Development", items: ["Flutter", "Dart", "Android Studio (Kotlin)"], icon: "📱" },
    { category: "Linux & Open Source", items: ["Fedora Linux (since 2025)", "Linux command line", "Git & GitHub", "Open-source tooling"], icon: "🐧" },
    { category: "DevOps & Cloud", items: ["Docker", "Jenkins", "GitHub CLI", "GitHub Webhooks", "Google Cloud Platform", "CI/CD with automated tests"], icon: "🛠️" },
    { category: "Domain Expertise", items: ["Pension Administration", "Accounting Systems", "M-Pesa Payments"], icon: "📈" },
  ];

  return (
    <section id="skills" className="py-24 bg-gray-950 relative overflow-hidden border-t border-gray-900">
      {/* Background ambient lights */}
      <div className="absolute left-0 bottom-0 w-80 h-80 rounded-full bg-purple-500/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold tracking-tight font-display"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Skills & Technologies
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto"></div>
          <p className="text-gray-400 text-sm sm:text-base font-sans">
            A comprehensive list of my programming languages, frameworks, developer tools, and domain expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="glass-panel p-6 rounded-2xl flex flex-col justify-between hover:border-gray-700/80 transition-all duration-300 shadow-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <span className="text-2xl">{skill.icon}</span>
                  <h3 className="text-xl font-bold text-white font-display">
                    {skill.category}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2.5">
                  {skill.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-900 border border-gray-800 text-gray-300 hover:text-blue-400 hover:border-blue-500/50 hover:bg-gray-800/80 transition-all duration-200 cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
