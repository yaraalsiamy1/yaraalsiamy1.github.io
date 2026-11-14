'use client';

import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, FileText } from 'lucide-react';
import { Section, SectionHeading } from '@/components/section-heading';
import { useLanguage } from '@/lib/language-context';
import { experienceData } from '@/lib/data';
import { FadeInImmediate } from '@/components/motion/fade';

export function Experience() {
  const { t, isRtl } = useLanguage();

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow={t('Professional Experience', 'الخبرة المهنية')}
        title={t(
          'Contributing to National Digital Transformation.',
          'المساهمة في التحول الرقمي الوطني.',
        )}
        description={t(
          'Supporting national-scale digital services through business analysis, documentation, and cross-functional collaboration.',
          'دعم الخدمات الرقمية الوطنية من خلال تحليل الأعمال، توثيق الأنظمة، والتعاون المشترك.',
        )}
      />


      <div className="mt-12 max-w-5xl mx-auto">
        <FadeInImmediate delay={0.1}>
          <div className="card-soft rounded-3xl border border-border/80 bg-card p-4 sm:p-6 md:p-8 shadow-xs relative overflow-hidden transition-all duration-300 hover:border-accent/40">
            {/* Decorative background glow */}
            <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />

            {/* Header / Subheadings */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-border/50 pb-4 mb-4">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-accent">
                  <Briefcase className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-foreground leading-tight">
                    {t(experienceData.title, experienceData.titleAr)}
                  </h3>
                  <p className="text-sm text-foreground/80 mt-1">
                    {t(experienceData.company, experienceData.companyAr)}
                  </p>
                </div>
              </div>


              <div className="flex flex-col sm:items-end text-left rtl:text-right sm:text-right text-xs gap-1 font-semibold text-accent mt-1 sm:mt-0">
                <span>{t('Mar 2025 – Jul 2025', 'مارس 2025 – يوليو 2025')}</span>
                <span className="text-muted-foreground font-medium">{t('(Hajj 1446 Season)', '(موسم حج 1446هـ)')}</span>
              </div>

            </div>

            {/* Overview Section */}
            <div className="mb-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-accent mb-2">
                {t('Overview', 'نبذة')}
              </h4>
              <p className="text-sm md:text-base leading-relaxed text-foreground/85">
                {t(experienceData.description, experienceData.descriptionAr)}
              </p>
            </div>

            {/* Two-Column Grid: Key Responsibilities & Technologies & Documentation */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-3 border-t border-border/40">
              {/* Left Column: Responsibilities (Col-span 7) */}
              <div className="md:col-span-7">
                <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-accent mb-3">
                  {t('Key Responsibilities', 'أبرز المسؤوليات')}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {(isRtl ? experienceData.bulletsAr : experienceData.bullets).map((bullet, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/80 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" strokeWidth={2} />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Technologies & Documentation (Col-span 5) */}
              <div className="md:col-span-5">
                <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-accent mb-3">
                  {t('Technologies & Documentation', 'الأدوات والمنهجيات المطبقة')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(isRtl ? experienceData.skillsAr : experienceData.skills).map((skill, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.03 }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-secondary/40 px-3.5 py-2 text-xs font-semibold text-foreground/90 transition-colors hover:border-accent/40"
                    >
                      <FileText className="h-3.5 w-3.5 text-accent shrink-0" />
                      <span>{skill}</span>
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeInImmediate>
      </div>

    </Section>
  );
}
