"use client";

import { motion } from "framer-motion";
import { CodeXml, HeartHandshake } from "lucide-react";
import { HARD_SKILLS, SOFT_SKILLS, ABOUT_TEXT } from "@/lib/constants";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-section-alt">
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
            Sobre{" "}
            <span className="bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
              Mim
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gradient-start to-gradient-end rounded-full mx-auto" />
        </motion.div>

        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-16 text-base sm:text-lg text-muted leading-relaxed space-y-6"
        >
          <p>
            Formado em Análise e Desenvolvimento de Sistemas pela UNOESTE, minha base técnica foi forjada no <strong className="font-semibold text-foreground">Suporte de TI</strong> (ImobiBrasil e E-Gestora) e enriquecida pela experiência prática com <strong className="font-semibold text-foreground">Design Gráfico</strong>. Essa vivência multidisciplinar formou o meu maior diferencial: a combinação precisa entre o raciocínio lógico da programação e a sensibilidade estética do design.
          </p>
          <p>
            Hoje, como desenvolvedor <strong className="font-semibold text-accent">Front-End</strong>, minha missão é preencher a lacuna entre essas duas áreas. Eu não apenas escrevo código; eu projeto <strong className="font-semibold text-foreground">experiências focadas no usuário</strong>. Trabalho construindo interfaces{" "}
            <span className="bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent font-bold">
              escaláveis e visualmente deslumbrantes
            </span>
            , sustentadas por alto padrão de qualidade, performance e acessibilidade.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Hard Skills */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <div className="flex items-center gap-3 mb-8 justify-center md:justify-start">
              <div className="p-2.5 rounded-xl bg-accent-light text-accent">
                <CodeXml size={24} />
              </div>
              <h3 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-foreground">
                Hard Skills
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {HARD_SKILLS.map((skill) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="group flex flex-col items-center justify-center h-full min-h-[120px] gap-3 rounded-2xl bg-gradient-to-b from-card-bg/60 to-card-bg/20 backdrop-blur-md border border-card-border/80 p-5 transition-all duration-300 hover:border-accent/40 hover:from-card-bg/80 hover:to-card-bg/40 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1 relative overflow-hidden cursor-default"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="p-3 rounded-xl bg-accent-light/50 text-muted transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:scale-110 relative z-10">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                    <span className="text-sm font-semibold text-foreground text-center leading-tight relative z-10 transition-colors group-hover:text-accent">
                      {skill.name}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <div className="flex items-center gap-3 mb-8 justify-center md:justify-start">
              <div className="p-2.5 rounded-xl bg-accent-light text-accent">
                <HeartHandshake size={24} />
              </div>
              <h3 className="text-2xl font-bold font-[family-name:var(--font-outfit)] text-foreground">
                Soft Skills
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {SOFT_SKILLS.map((skill) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="group flex flex-col items-center justify-center h-full min-h-[120px] gap-3 rounded-2xl bg-gradient-to-b from-card-bg/60 to-card-bg/20 backdrop-blur-md border border-card-border/80 p-5 transition-all duration-300 hover:border-accent/40 hover:from-card-bg/80 hover:to-card-bg/40 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1 relative overflow-hidden cursor-default"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="p-3 rounded-xl bg-accent-light/50 text-muted transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:scale-110 relative z-10">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                    <span className="text-sm font-semibold text-foreground text-center leading-tight relative z-10 transition-colors group-hover:text-accent">
                      {skill.name}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
