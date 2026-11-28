"use client";
import { useRef, useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setLoading(true);

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      .then(
        () => {
          setSuccess("Message sent.");
          formRef.current?.reset();
          setLoading(false);
          setTimeout(() => setSuccess(""), 3000);
        },
        (error) => {
          setSuccess("Something went wrong.");
          console.error("EmailJS error:", error);
          setLoading(false);
          setTimeout(() => setSuccess(""), 3000);
        }
      );
  };

  return (
    <section className="py-20 px-6 md:px-16 max-w-6xl mx-auto" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-12 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
          Let's Connect
        </h2>
        <p className="text-text-secondary text-sm md:text-base">
          Have a project or idea? Feel free to reach out.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div>
            <h3 className="font-semibold text-text-primary mb-4">
              Contact Information
            </h3>
            <a
              href="mailto:zaeemsheikh102@gmail.com"
              className="flex items-center gap-3 text-text-secondary hover:text-accent-blue transition"
            >
              <Mail className="w-5 h-5" />
              <span className="text-sm">zaeemsheikh102@gmail.com</span>
            </a>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/MuhammadZaeem500"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded border border-slate-800 text-text-secondary hover:border-accent-blue hover:text-accent-blue transition"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-zaeem-sheikh"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded border border-slate-800 text-text-secondary hover:border-accent-blue hover:text-accent-blue transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="p-6 rounded border border-slate-800 bg-dark-surface"
        >
          <h3 className="font-semibold text-text-primary mb-4">
            Send Message
          </h3>
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                name="user_name"
                placeholder="Name"
                className="px-3 py-2 rounded bg-dark-bg border border-slate-800 text-sm"
                required
              />
              <input
                type="email"
                name="user_email"
                placeholder="Email"
                className="px-3 py-2 rounded bg-dark-bg border border-slate-800 text-sm"
                required
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full px-3 py-2 rounded bg-dark-bg border border-slate-800 text-sm"
              required
            />
            <textarea
              name="message"
              placeholder="Message"
              rows={5}
              className="w-full px-3 py-2 rounded bg-dark-bg border border-slate-800 text-sm"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-accent-blue text-dark-bg font-medium py-2.5 rounded text-sm"
            >
              <Send className="w-4 h-4" />
              {loading ? "Sending..." : "Send"}
            </button>
            {success && (
              <p className="text-xs text-accent-blue">{success}</p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
