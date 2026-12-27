import { motion } from "framer-motion";
import { Github, ExternalLink, Folder } from "lucide-react";

function Projects() {
  const projects = [
    {
      title: "VitalTrack",
      description:
        "My own full-stack Java EE project, built while at Systech Limited, for accounting and pension administration. It is fully automated with Docker and Jenkins CI/CD pipelines.",
      link: "https://github.com/Abednego254/VitalTrack",
      tags: ["Java EE", "Docker", "Jenkins", "DevOps"],
    },
    {
      title: "LimaLink (Final-Year Project)",
      description:
        "A platform connecting farmers with tractor operators. Includes a Flutter mobile app that queues actions and retries when connectivity returns, a Node.js API with role-based login, a React/TypeScript admin dashboard with reusable components documented in Storybook, real-time tracking over Socket.io and M-Pesa payments. Containerized with Docker and deployed on Google Cloud Platform. Graded A.",
      link: "https://github.com/Abednego254/final-year-project",
      tags: ["Flutter", "React", "TypeScript", "Storybook", "Node.js", "PostgreSQL", "GCP"],
    },
    {
      title: "Electro Shop (PHP)",
      description:
        "A sales and stock prototype for an electronics shop. It records who sold what and at what price, enforces price floors, rejects reused M-Pesa codes and serial numbers, and keeps a stock ledger and audit log. Plain PHP 8 with SQLite.",
      link: "https://github.com/Abednego254/electro-shop-php",
      tags: ["PHP", "SQLite", "JavaScript"],
    },
    {
      title: "Online Catalogue System",
      description:
        "Developed during internship using Java Spring Boot and React. Enables product management and catalog browsing.",
      link: "https://github.com/Abednego254/store",
      tags: ["Spring Boot", "React", "REST API"],
    },
    {
      title: "Kiswahili Teaching System",
      description:
        "A platform for teaching Kiswahili, with a Spring Boot REST backend (JWT authentication, JPA, MySQL) and a React frontend.",
      link: "https://github.com/Abednego254/soma-swahili",
      tags: ["Java", "Spring Boot", "React", "MySQL", "JWT"],
    },
    {
      title: "M-Pesa Payment App (In Progress)",
      description:
        "A Flask backend that helps sellers manage products, stock and invoices, with JWT login for sellers and admins and M-Pesa STK Push payments. Payment callbacks are idempotent, so stock is never deducted twice, and live payment updates reach the frontend over Socket.IO.",
      link: "https://github.com/Abednego254/Mpesa-API",
      tags: ["Python", "Flask", "M-Pesa API", "Socket.IO"],
    },
    {
      title: "BMI Calculator Mobile App",
      description:
        "A cross-platform mobile app built with Flutter in Android Studio to calculate and display users’ BMI with an interactive UI.",
      link: "https://github.com/Abednego254/bmi-tracker",
      tags: ["Flutter", "Dart", "Android"],
    },
    {
      title: "Lost & Found Tracking Tool",
      description:
        "A web-based platform for reporting and recovering lost items efficiently with offline support.",
      tags: ["React", "Service Workers", "PWA"],
    },
    {
      title: "Brainspark AI Assistant",
      description:
        "An AI-powered academic assistant designed to help students study and find quick academic answers offline.",
      tags: ["Python", "AI", "Local LLM"],
    },
    {
      title: "Smart BMI Device Prototype",
      description:
        "A physical device under development that automates BMI calculation and displays results instantly.",
      tags: ["IoT", "Arduino", "C++"],
    },
    {
      title: "SamCafe Website",
      description:
        "Business website built for a local café using modern web technologies.",
      link: "https://samcafe-ce959.web.app/",
      tags: ["HTML/CSS", "JavaScript", "Firebase"],
    },
    {
      title: "Rental App (Live)",
      description:
        "Rental management platform with both admin and tenant login features, hosted on Render. Reach out to me for logins.",
      link: "https://rental-app-n5dp.onrender.com/",
      tags: ["React", "Node.js", "MongoDB"],
    },
    {
      title: "Nexora Website",
      description: "A website designed for Nexora Tech Solutions for their advertising the company.",
      link: "https://github.com/Abednego254/nexora",
      tags: ["React", "Vite", "Framer Motion"],
    },
    {
      title: "PocketIQ",
      description: "A React project built for a training session at Systech Limited.",
      link: "https://github.com/Abednego254/PocketIQ",
      tags: ["React", "JavaScript", "Training"],
    },
    {
      title: "ExtJS Training Project",
      description: "A project from an ExtJS training at Systech Limited.",
      link: "https://github.com/Abednego254/ms-training",
      tags: ["ExtJS", "JavaScript", "Training"],
    }
  ];

  return (
    <section id="projects" className="py-24 bg-gray-950/40 relative overflow-hidden border-t border-gray-900">
      {/* Background ambient lighting */}
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold tracking-tight font-display"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Featured Projects
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto"></div>
          <p className="text-gray-400 text-sm sm:text-base font-sans">
            A showcase of my enterprise engineering, web systems, and IoT prototypes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card rounded-2xl p-6 flex flex-col justify-between h-full"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <div className="space-y-4">
                {/* Header Icon & Link */}
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
                    <Folder size={22} />
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-900 border border-gray-800 text-gray-400 hover:text-white rounded-lg hover:border-gray-700 transition duration-200"
                    >
                      {project.link.includes("github.com") ? (
                        <Github size={18} />
                      ) : (
                        <ExternalLink size={18} />
                      )}
                    </a>
                  )}
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white tracking-wide font-display group-hover:text-blue-400">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Tags at the bottom */}
              <div className="flex flex-wrap gap-2 mt-6">
                {project.tags.map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-gray-900 border border-gray-800/80 text-gray-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
