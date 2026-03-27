"use client";

import { motion } from "framer-motion";
import { ExternalLink, Lock } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import type { Project } from "@/lib/constants";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group relative flex flex-col rounded-2xl border border-card-border/60 bg-card-bg/40 backdrop-blur-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 hover:border-accent/40 hover:-translate-y-1"
    >
      {/* Image / Gradient Placeholder */}
      <div className="relative h-48 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={`Preview do projeto ${project.title}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-gradient-start/30 via-gradient-end/20 to-accent-light flex items-center justify-center">
            {project.isPlaceholder ? (
              <div className="flex flex-col items-center gap-2 text-muted">
                <Lock size={32} className="opacity-50" />
                <span className="text-sm font-medium">Em breve</span>
              </div>
            ) : (
              <span className="text-5xl font-bold font-[family-name:var(--font-outfit)] text-accent/40">
                {project.title.charAt(0)}
              </span>
            )}
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold font-[family-name:var(--font-outfit)] text-foreground mb-2 group-hover:text-accent transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-muted leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-2.5 py-1 rounded-md bg-tag-bg text-tag-text"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 mt-auto">
          {project.githubUrl && !project.isPlaceholder && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver código do ${project.title} no GitHub`}
              className="inline-flex items-center gap-2 rounded-lg border border-card-border px-4 py-2 text-sm font-medium text-foreground transition-all duration-200 hover:border-accent hover:text-accent"
            >
              <GithubIcon width={16} height={16} />
              Código
            </a>
          )}
          {project.deployUrl && !project.isPlaceholder && (
            <a
              href={project.deployUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver deploy do ${project.title}`}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-accent/20"
            >
              <ExternalLink size={16} />
              Demo
            </a>
          )}
          {project.isPlaceholder && (
            <span className="inline-flex items-center gap-2 text-sm text-muted-light italic">
              <Lock size={14} />
              Projeto em desenvolvimento
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
