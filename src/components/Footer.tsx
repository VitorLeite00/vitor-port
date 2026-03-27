import { Mail, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-card-border bg-card-bg">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo / Copyright */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-lg font-bold font-[family-name:var(--font-outfit)] text-foreground">
              <span className="text-accent">&lt;</span>
              Vitor
              <span className="text-accent"> /&gt;</span>
            </span>
            <p className="text-xs text-muted flex items-center gap-1">
              © {currentYear} — Feito com
              <Heart
                size={12}
                className="text-red-500 fill-red-500"
                aria-hidden="true"
              />
              por Vitor Leite
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de Vitor Leite"
              className="p-2.5 rounded-lg bg-skill-bg text-muted hover:bg-accent hover:text-white transition-all duration-200"
            >
              <GithubIcon width={18} height={18} />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Vitor Leite"
              className="p-2.5 rounded-lg bg-skill-bg text-muted hover:bg-accent hover:text-white transition-all duration-200"
            >
              <LinkedinIcon width={18} height={18} />
            </a>
            <a
              href={SOCIAL_LINKS.email}
              aria-label="Email de Vitor Leite"
              className="p-2.5 rounded-lg bg-skill-bg text-muted hover:bg-accent hover:text-white transition-all duration-200"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
