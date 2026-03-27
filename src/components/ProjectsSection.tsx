"use client";

import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/constants";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="projetos" className="py-24">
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
            Meus{" "}
            <span className="bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
              Projetos
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-gradient-start to-gradient-end rounded-full mx-auto mb-4" />
          <p className="text-muted max-w-xl mx-auto">
            Explore estudos de caso concretos nos quais transformei desafios de negócios e UX em ferramentas digitais intuitivas, escaláveis e com alto potencial de conversão.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
