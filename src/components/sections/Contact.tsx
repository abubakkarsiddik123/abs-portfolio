"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaArrowRight,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.sendForm(
        "service_q8hg0bz",
        "template_op9b9ng",
        formRef.current!,
        "ppwJNWL0h3gBLoPi-",
      );

      alert("Message sent successfully ✅");
      formRef.current?.reset();
    } catch (error) {
      console.log("EMAIL ERROR:", error);
      alert("Failed to send message ❌");
    }

    setLoading(false);
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: "EMAIL ADDRESS",
      value: "abubakkar872884@gmail.com",
      href: "mailto:abubakkar872884@gmail.com",
    },
    {
      icon: FaPhoneAlt,
      label: "PHONE NUMBER",
      value: "+880 1403 873 664",
      href: "tel:+8801403873664",
    },
    {
      icon: FaMapMarkerAlt,
      label: "LOCATION",
      value: "Rangpur, Bangladesh",
      href: undefined,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 px-margin-mobile md:px-gutter"
    >
      <div className="max-w-container-max mx-auto relative z-10">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#00D5E8] text-sm font-semibold tracking-[0.3em] mb-4">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Let's <span className="text-[#00D5E8]">Connect</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto leading-relaxed">
            Have a project idea, collaboration opportunity, or just want to say
            hello? I'd love to hear from you.
          </p>
        </motion.div>

        {/* MAIN CONTACT CARD */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-5 rounded-3xl overflow-hidden border border-white/10 bg-[#111936]/60 backdrop-blur-lg"
        >
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="mb-12">
              <span className="inline-flex items-center gap-2 text-[#00D5E8] text-xs font-semibold tracking-widest mb-5">
                <span className="w-2 h-2 rounded-full bg-[#00D5E8] animate-pulse" />
                AVAILABLE FOR OPPORTUNITIES
              </span>

              <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Let's build
                <br />
                something <span className="text-[#00D5E8]">great.</span>
              </h3>

              <p className="text-gray-400 mt-5 leading-relaxed">
                I'm always interested in discussing new projects, creative
                ideas, and opportunities to grow as a developer.
              </p>
            </div>

            {/* CONTACT DETAILS */}
            <div className="space-y-7">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-xl bg-[#00D5E8]/10 border border-[#00D5E8]/20 text-[#00D5E8] transition-all duration-300 group-hover:bg-[#00D5E8] group-hover:text-[#0B1026]">
                      <Icon className="text-lg" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-gray-500 text-xs tracking-widest mb-1">
                        {item.label}
                      </p>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-white text-sm md:text-base break-all hover:text-[#00D5E8] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white text-sm md:text-base">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* SOCIAL LINKS */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-gray-500 text-xs tracking-widest mb-5">
                FIND ME ON
              </p>

              <div className="flex gap-3">
                <a
                  href="https://github.com/abubakkarsiddik123"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#00D5E8] hover:border-[#00D5E8] hover:bg-[#00D5E8]/10 transition-all duration-300"
                >
                  <FaGithub className="text-lg" />
                </a>

                <a
                  href="https://linkedin.com/in/abubakkarsiddik07"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#00D5E8] hover:border-[#00D5E8] hover:bg-[#00D5E8]/10 transition-all duration-300"
                >
                  <FaLinkedin className="text-lg" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <div className="lg:col-span-3 p-8 md:p-12">
            <div className="mb-9">
              <p className="text-[#00D5E8] text-xs font-semibold tracking-[0.2em] mb-3">
                SEND A MESSAGE
              </p>

              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Drop me a line
              </h3>

              <p className="text-gray-400 text-sm mt-3">
                Fill out the form below and I'll get back to you as soon as
                possible.
              </p>
            </div>

            <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
              {/* NAME */}
              <div>
                <label className="block text-gray-300 text-sm mb-3">
                  Your Name
                </label>

                <input
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-[#0B1026]/70 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 outline-none transition-all duration-300 focus:border-[#00D5E8] focus:ring-2 focus:ring-[#00D5E8]/10"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-gray-300 text-sm mb-3">
                  Email Address
                </label>

                <input
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-[#0B1026]/70 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 outline-none transition-all duration-300 focus:border-[#00D5E8] focus:ring-2 focus:ring-[#00D5E8]/10"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="block text-gray-300 text-sm mb-3">
                  Your Message
                </label>

                <textarea
                  name="message"
                  placeholder="Tell me about your project or idea..."
                  rows={5}
                  required
                  className="w-full resize-none bg-[#0B1026]/70 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 outline-none transition-all duration-300 focus:border-[#00D5E8] focus:ring-2 focus:ring-[#00D5E8]/10"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
                className="w-full flex items-center justify-center gap-3 bg-[#00D5E8] text-[#0B1026] font-bold py-4 rounded-xl transition-all duration-300 hover:bg-[#00eaff] hover:shadow-[0_0_25px_rgba(0,213,232,0.2)] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  "SENDING MESSAGE..."
                ) : (
                  <>
                    <FaPaperPlane />
                    SEND MESSAGE
                    <FaArrowRight />
                  </>
                )}
              </motion.button>
            </form>

            <p className="text-gray-500 text-xs text-center mt-6">
              Your message will be delivered directly to my inbox.
            </p>
          </div>
        </motion.div>

        {/* BOTTOM NOTE */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-gray-500 text-sm">
            Have a great idea? Let's turn it into reality.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
