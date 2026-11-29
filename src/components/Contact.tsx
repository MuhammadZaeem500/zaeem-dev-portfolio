"use client";
import { useRef, useState } from "react";
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("loading");
    setStatusMessage("");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      setStatus("success");
      setStatusMessage("✓ Message sent successfully! I'll get back to you soon.");
      formRef.current.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
      setStatusMessage("Failed to send message. Please email me directly at zaeemsheikh102@gmail.com");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-16 max-w-6xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-16 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-light mb-3 tracking-tight font-cairo-play">
          Let&apos;s Connect
        </h2>
        <p className="text-text-secondary text-sm md:text-base max-w-prose mx-auto font-montserrat">
          Have a project, idea, or just want to chat? I&apos;d love to hear from you.
          Reach out through the form below or via email.
        </p>
      </motion.div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {/* Left: Contact Info & Social Links */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Email */}
          <div>
            <h3 className="font-semibold text-slate-light mb-4 text-sm tracking-wide font-montserrat-alternates uppercase">
              Contact
            </h3>
            <a
              href="mailto:zaeemsheikh102@gmail.com"
              className="inline-flex items-center gap-3 text-text-secondary hover:text-sky-cyan transition-colors duration-200 group font-montserrat"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              <span className="text-sm break-all">zaeemsheikh102@gmail.com</span>
            </a>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-slate-light mb-4 text-sm tracking-wide font-montserrat-alternates uppercase">
              Follow
            </h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/MuhammadZaeem500"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border-2 border-slate-200 text-slate-light hover:border-sky-cyan hover:text-sky-cyan hover:bg-sky-cyan-light transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan"
                aria-label="GitHub profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-zaeem-sheikh"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border-2 border-slate-200 text-slate-light hover:border-sky-cyan hover:text-sky-cyan hover:bg-sky-cyan-light transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="p-6 rounded-lg border-2 border-slate-200 bg-canvas-dark shadow-sm"
        >
          <h3 className="font-semibold text-slate-light mb-4 text-sm tracking-wide font-montserrat-alternates uppercase">
            Send Message
          </h3>
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                name="user_name"
                placeholder="Name"
                className="px-3 py-2 rounded bg-white border-2 border-slate-200 text-sm text-slate-light placeholder-slate-subtle/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan focus-visible:border-sky-cyan focus-visible:scale-[1.01] focus-visible:shadow-lg focus-visible:shadow-sky-cyan/10 transition-all duration-200 font-montserrat"
                required
                aria-label="Your name"
              />
              <input
                type="email"
                name="user_email"
                placeholder="Email"
                className="px-3 py-2 rounded bg-white border-2 border-slate-200 text-sm text-slate-light placeholder-slate-subtle/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan focus-visible:border-sky-cyan focus-visible:scale-[1.01] focus-visible:shadow-lg focus-visible:shadow-sky-cyan/10 transition-all duration-200 font-montserrat"
                required
                aria-label="Your email"
              />
            </div>

            {/* Subject */}
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full px-3 py-2 rounded bg-white border-2 border-slate-200 text-sm text-slate-light placeholder-slate-subtle/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan focus-visible:border-sky-cyan focus-visible:scale-[1.01] focus-visible:shadow-lg focus-visible:shadow-sky-cyan/10 transition-all duration-200 font-montserrat"
              required
              aria-label="Message subject"
            />

            {/* Message */}
            <textarea
              name="message"
              placeholder="Message"
              rows={5}
              className="w-full px-3 py-2 rounded bg-white border-2 border-slate-200 text-sm text-slate-light placeholder-slate-subtle/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan focus-visible:border-sky-cyan focus-visible:scale-[1.01] focus-visible:shadow-lg focus-visible:shadow-sky-cyan/10 transition-all duration-200 resize-none font-montserrat"
              required
              aria-label="Your message"
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full flex items-center justify-center gap-2 bg-sky-cyan text-white font-medium py-2.5 rounded text-sm hover:bg-sky-cyan-dark disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-white transition-all duration-200 font-montserrat-alternates font-semibold"
              aria-busy={status === "loading"}
            >
              {status === "loading" ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>
              )}
            </button>

            {/* Status Message */}
            {statusMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`flex items-center gap-2 text-xs py-3 px-4 rounded backdrop-blur-sm border-2 ${
                  status === "success"
                    ? "bg-green-50 text-green-700 border-green-200"
                    : "bg-red-50 text-red-700 border-red-200"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{statusMessage}</span>
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
