'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  Download,
  FileText,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { profile, socialIcons, stats } from '@/lib/data';
import { useLanguage } from '@/lib/language-context';
import { FadeInImmediate } from '@/components/motion/fade';
import { IconButton, LinkButton } from '@/components/link-buttons';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t, isRtl } = useLanguage();

  return (
    <section id="home" className="relative overflow-hidden pt-24 sm:pt-36 md:pt-40 pb-12 sm:pb-16">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-soft opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(123,154,204,0.16),transparent_70%)]" />

      <div className="container-portfolio">
        <div className="flex flex-col items-start gap-6 max-w-4xl">
          <div>
            {/* Modern AI Domains Eyebrow */}
            <FadeInImmediate delay={0.12}>
              <p className="eyebrow mb-3">
                <span>
                  {t(
                    'AI · Computer Vision · NLP · Digital Twin Systems · IoT',
                    'الذكاء الاصطناعي · الرؤية الحاسوبية · التوأم الرقمي · إنترنت الأشياء',
                  )}
                </span>
              </p>
            </FadeInImmediate>


            {/* Name as Strongest Visual Anchor */}
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease, delay: 0.18 },
                },
              }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground tracking-tight leading-[1.12] sm:leading-[1.08] text-balance"
            >
              {t(profile.name, profile.nameAr)}
            </motion.h1>

            {/* Research & Production Statement */}
            <FadeInImmediate delay={0.28} className="mt-5">
              <p className="max-w-2xl text-pretty text-sm sm:text-base md:text-lg leading-relaxed text-foreground/85 font-normal">
                {t(profile.statement, profile.statementAr)}
              </p>
            </FadeInImmediate>
          </div>

          {/* Action Buttons */}
          <FadeInImmediate delay={0.45}>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-2">
              <LinkButton href={profile.cvUrl} icon={Download}>
                {t('Resume', 'السيرة الذاتية')}
              </LinkButton>
              <LinkButton href="#recommendations" icon={FileText} variant="ghost">
                {t('Recommendations', 'التوصيات العلمية')}
              </LinkButton>
              <div className="flex items-center gap-2">
                <IconButton icon={socialIcons.linkedin} href={profile.linkedin} label="LinkedIn" />
                <IconButton icon={socialIcons.github} href={profile.github} label="GitHub" />
                <IconButton icon={socialIcons.email} href={`mailto:${profile.email}`} label="Email" />
              </div>
            </div>
          </FadeInImmediate>


        </div>

        {/* 3 Premium Stat Cards on Single Clean Title Line */}
        <FadeInImmediate delay={0.6} className="w-full mt-10 sm:mt-14">
          <div className="grid w-full grid-cols-1 gap-3.5 sm:gap-4 sm:grid-cols-3 lg:grid-cols-3">

            {stats.map((stat) => {
              const StatIcon = stat.icon;
              return (
                <a
                  key={stat.title}
                  href={stat.href}
                  className="card-soft card-soft-hover rounded-2xl p-4 sm:p-5 border border-border/80 bg-card flex flex-col justify-between cursor-pointer group/stat transition-all duration-300 hover:-translate-y-1 text-left rtl:text-right"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-accent group-hover/stat:bg-accent group-hover/stat:text-accent-foreground transition-colors">
                      <StatIcon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold tracking-tight text-foreground group-hover/stat:text-accent transition-colors leading-snug">
                      {t(stat.title, stat.titleAr)}
                    </h3>
                    {'badges' in stat && stat.badges ? (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {stat.badges.map((badge, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center rounded-md bg-secondary/80 px-2 py-0.5 text-[10px] font-medium text-foreground/80 border border-border/60"
                          >
                            {t(badge.en, badge.ar)}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">
                        {t(stat.subtitle, stat.subtitleAr)}
                      </p>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </FadeInImmediate>

      </div>
    </section>
  );
}
