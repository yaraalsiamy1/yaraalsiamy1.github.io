'use client';

import { motion } from 'framer-motion';
import { Section, SectionHeading } from '@/components/section-heading';
import { useLanguage } from '@/lib/language-context';
import { about } from '@/lib/data';

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  const { t } = useLanguage();

  return (
    <Section id="about">
      <SectionHeading
        eyebrow={t('About Me', 'عن يارا')}
        title={t(about.heading, about.headingAr)}
        description={t(
          'Building intelligent systems that bridge research, engineering, and real-world impact.',
          'بناء أنظمة ذكية تربط بين البحث العلمي والهندسة والأثر الواقعي.',
        )}
      />


      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <p className="text-pretty text-base md:text-lg leading-relaxed text-foreground/90 font-medium">
            {t(about.story, about.storyAr)}
          </p>
          <p className="text-pretty text-sm md:text-base leading-relaxed text-muted-foreground font-normal">
            {t(about.storyDetail, about.storyDetailAr)}
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="card-soft rounded-2xl p-6 sm:p-7 border border-border/80 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-accent mb-4">
              {t('Core Expertise', 'الخبرات الأساسية')}
            </h3>


            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {about.expertise.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-40px' }}
                    variants={{
                      hidden: { opacity: 0, y: 12 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.45, ease, delay: idx * 0.04 },
                      },
                    }}
                    className="flex items-center gap-3 rounded-xl border border-border/70 bg-card p-3 transition-colors hover:border-accent/80"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-accent">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      {t(item.label, item.labelAr)}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
