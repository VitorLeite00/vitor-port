"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { SOCIAL_LINKS } from "@/lib/constants";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Visual only — no backend integration
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contato" className="py-24 bg-section-alt">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-outfit)] mb-4">
            Entre em{" "}
            <span className="bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
              Contato
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gradient-start to-gradient-end rounded-full mx-auto mb-4" />
          <p className="text-muted max-w-xl mx-auto">
            Pronto para elevar o padrão digital do seu próximo projeto? Vamos discutir como nossa colaboração pode transformar sua visão em código.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Nome
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Seu nome"
                  className="w-full rounded-xl border border-input-border/60 bg-input-bg/40 backdrop-blur-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-light outline-none transition-all duration-200 focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="seu@email.com"
                  className="w-full rounded-xl border border-input-border/60 bg-input-bg/40 backdrop-blur-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-light outline-none transition-all duration-200 focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Mensagem
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Conte-me sobre seu projeto..."
                className="w-full rounded-xl border border-input-border/60 bg-input-bg/40 backdrop-blur-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-light outline-none transition-all duration-200 focus:border-accent focus:ring-2 focus:ring-accent/20 resize-none"
              />
            </div>

            <button
              type="submit"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gradient-start to-gradient-end px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent/25 transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 cursor-pointer"
            >
              {submitted ? "Mensagem Enviada! ✓" : "Enviar Mensagem"}
              {!submitted && (
                <Send
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              )}
            </button>
          </motion.form>

          {/* Contact Info */}
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="rounded-2xl border border-card-border/60 bg-card-bg/40 backdrop-blur-md p-6 space-y-6">
              <h3 className="text-lg font-bold font-[family-name:var(--font-outfit)] text-foreground">
                Informações
              </h3>

              <a
                href={SOCIAL_LINKS.email}
                className="flex items-center gap-3 text-muted hover:text-accent transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-accent-light text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-muted-light">Email</p>
                  <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                    contato@vitorleite.dev
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 text-muted">
                <div className="p-2.5 rounded-lg bg-accent-light text-accent">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-muted-light">Localização</p>
                  <p className="text-sm font-medium text-foreground">
                    Brasil
                  </p>
                </div>
              </div>

              {/* Social */}
              <div className="pt-4 border-t border-card-border">
                <p className="text-sm font-medium text-foreground mb-3">
                  Redes Sociais
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub de Vitor Leite"
                    className="p-2.5 rounded-lg bg-skill-bg text-foreground hover:bg-accent hover:text-white transition-all duration-200"
                  >
                    <GithubIcon width={18} height={18} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn de Vitor Leite"
                    className="p-2.5 rounded-lg bg-skill-bg text-foreground hover:bg-accent hover:text-white transition-all duration-200"
                  >
                    <LinkedinIcon width={18} height={18} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.email}
                    aria-label="Email de Vitor Leite"
                    className="p-2.5 rounded-lg bg-skill-bg text-foreground hover:bg-accent hover:text-white transition-all duration-200"
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
