'use client';

import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/lib/data';
import { useLanguage } from '@/lib/language-context';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-card py-10">
      <div className="container-portfolio flex flex-col gap-6 md:flex-row md:items-center md:justify-between text-xs text-muted-foreground">
        <div className="flex flex-col gap-1">
          <p className="font-bold text-foreground">
            {t(`Designed & Developed by ${profile.name}`, `تصميم وتطوير ${profile.nameAr}`)}
          </p>
          <p className="text-muted-foreground/80 font-medium">
            {t('Artificial Intelligence Graduate', 'خريجة الذكاء الاصطناعي')} · © {year}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 font-medium">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Linkedin className="h-3.5 w-3.5 text-accent" />
            <span>LinkedIn</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Github className="h-3.5 w-3.5 text-accent" />
            <span>GitHub</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Mail className="h-3.5 w-3.5 text-accent" />
            <span>Email</span>
          </a>
          <a
            href="#home"
            className="flex items-center gap-1 text-accent transition-colors hover:text-accent-hover font-semibold ml-2"
          >
            <span>{t('Back to Top', 'العودة للأعلى')}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
