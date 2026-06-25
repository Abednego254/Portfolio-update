import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react";

function Contacts() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_q5ki91f",
        "template_u91f4lo",
        form.current,
        "OawI2PY0fi1RDnYh9"
      )
      .then(
        () => {
          setStatus("success");
          form.current.reset();
          setTimeout(() => setStatus(""), 4000);
        },
        (error) => {
          console.error("FAILED...", error);
          setStatus("error");
          setTimeout(() => setStatus(""), 4000);
        }
      );
  };

  const contactInfo = [
    {
      icon: <Mail className="text-blue-400" size={20} />,
      label: "Email Me",
      value: "abednegokaume@gmail.com",
      href: "mailto:abednegokaume@gmail.com",
    },
    {
      icon: <Phone className="text-purple-400" size={20} />,
      label: "Call Me",
      value: "+254 742 600 965",
      href: "tel:0742600965",
    },
    {
      icon: <MapPin className="text-pink-400" size={20} />,
      label: "Location",
      value: "Roysambu, Nairobi, Kenya",
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gray-950 relative overflow-hidden border-t border-gray-900">
      {/* Decorative ambient light */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold tracking-tight font-display"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Get in Touch
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto"></div>
          <p className="text-gray-400 text-sm sm:text-base font-sans">
            Have a question or want to work together? Drop me a message!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white font-display">Let's talk!</h3>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base font-sans">
                I'm currently seeking new full-time software engineering roles and internship opportunities. Whether you want to discuss a project or just say hi, feel free to reach out.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {contactInfo.map((info, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-gray-900/50 border border-gray-800/80 hover:border-gray-700/80 transition-all duration-300"
                >
                  <div className="p-3 bg-gray-950 rounded-lg border border-gray-800">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-gray-200 hover:text-blue-400 transition-colors text-sm sm:text-base font-medium font-sans"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-gray-200 text-sm sm:text-base font-medium font-sans">
                        {info.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4 pt-6">
              <a
                href="https://www.linkedin.com/in/kaume-abednego-937469362"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-blue-400 hover:border-blue-500/30 transition duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/Abednego254"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-purple-400 hover:border-purple-500/30 transition duration-300"
              >
                <Github size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-5 bg-gray-900/30 border border-gray-850 p-6 sm:p-8 rounded-2xl shadow-xl backdrop-blur-md"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    name="from_name"
                    placeholder="John Doe"
                    required
                    className="w-full p-3.5 rounded-xl bg-gray-950 border border-gray-800/80 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 text-sm font-sans"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Your Email</label>
                  <input
                    type="email"
                    name="from_email"
                    placeholder="john@example.com"
                    required
                    className="w-full p-3.5 rounded-xl bg-gray-950 border border-gray-800/80 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 text-sm font-sans"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Message</label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project..."
                  required
                  className="w-full p-3.5 rounded-xl bg-gray-950 border border-gray-800/80 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 text-sm font-sans"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-blue-500/10 hover:scale-[1.01]"
                disabled={status === "sending"}
              >
                <span>{status === "sending" ? "Sending Message..." : "Send Message"}</span>
                {status !== "sending" && <Send size={16} />}
              </button>

              {/* Status messages */}
              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-emerald-400 text-sm text-center font-medium mt-3"
                >
                  ✅ Message sent successfully! I'll get back to you soon.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-rose-400 text-sm text-center font-medium mt-3"
                >
                  ❌ Something went wrong. Please try emailing directly.
                </motion.p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contacts;
