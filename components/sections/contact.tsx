'use client';

import { Download, ExternalLink, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { Section, SectionHeading } from '@/components/section-heading';
import { useLanguage } from '@/lib/language-context';
import { FadeIn } from '@/components/motion/fade';
import { profile } from '@/lib/data';

export function Contact() {
  const { t } = useLanguage();

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow={t('Get In Touch', 'تواصل')}
        title={t("Let's connect.", 'يسعدني التواصل معك.')}
        description={t(
          "I'm always happy to connect about Artificial Intelligence, research, innovation, or exciting opportunities.",
          'يسعدني دائماً التواصل لبحث آفاق الذكاء الاصطناعي، الأبحاث، الابتكار، والفرص المهنية الواعدة.',
        )}
      />

      <FadeIn delay={0.08} className="mt-12 max-w-4xl mx-auto">
        <div className="card-soft rounded-2xl p-7 sm:p-10 border border-border/80 shadow-xs bg-card flex flex-col gap-8">


          {/* Contact Details Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Email */}
            <a
              href={`mailto:${profile.email}`}
              className="flex flex-col justify-between rounded-xl border border-border/70 bg-card p-4 transition-all duration-300 hover:border-accent hover:-translate-y-0.5 shadow-2xs"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-accent">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold text-foreground">Email</span>
              </div>
              <span className="text-xs text-muted-foreground truncate">{profile.email}</span>
            </a>

            {/* LinkedIn */}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-xl border border-border/70 bg-card p-4 transition-all duration-300 hover:border-accent hover:-translate-y-0.5 shadow-2xs"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-accent">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold text-foreground">LinkedIn</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-muted-foreground/60" />
              </div>
              <span className="text-xs text-muted-foreground">in/yara-alsiamy</span>
            </a>

            {/* GitHub */}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-xl border border-border/70 bg-card p-4 transition-all duration-300 hover:border-accent hover:-translate-y-0.5 shadow-2xs"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-accent">
                    <Github className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold text-foreground">GitHub</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-muted-foreground/60" />
              </div>
              <span className="text-xs text-muted-foreground">github.com/yaraalsiamy1</span>
            </a>

            {/* Location */}
            <div className="flex flex-col justify-between rounded-xl border border-border/70 bg-card p-4 shadow-2xs">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-accent">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold text-foreground">{t('Location', 'الموقع')}</span>
              </div>
              <span className="text-xs text-muted-foreground">{t(profile.location, profile.locationAr)}</span>
            </div>
          </div>

          {/* Resume Download CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/60 pt-6">
            <div>
              <p className="text-xs font-bold text-foreground">
                {t('Need a copy of my Resume?', 'هل ترغب بتحميل السيرة الذاتية الرسمية؟')}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {t('Available in PDF format.', 'متوفرة بصيغة PDF عالية الجودة.')}
              </p>
            </div>
            <a
              href={profile.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground transition-all duration-300 hover:bg-accent-hover hover:scale-105 shadow-2xs w-full sm:w-auto justify-center"
            >
              <Download className="h-4 w-4" />
              <span>{t('Download Resume PDF', 'تحميل السيرة الذاتية PDF')}</span>
            </a>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
