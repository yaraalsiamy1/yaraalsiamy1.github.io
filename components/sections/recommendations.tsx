'use client';

import { motion } from 'framer-motion';
import { Download, ExternalLink, FileText, Quote, ShieldCheck, University } from 'lucide-react';
import { Section, SectionHeading } from '@/components/section-heading';
import { useLanguage } from '@/lib/language-context';
import { recommendations } from '@/lib/data';
import { FadeIn } from '@/components/motion/fade';

const ease = [0.22, 1, 0.36, 1] as const;

export function Recommendations() {
  const { t, isRtl } = useLanguage();

  return (
    <Section id="recommendations">
      <SectionHeading
        eyebrow={t('Academic Recommendations', 'التوصيات العلمية والأكاديمية')}
        title={t('Faculty & Supervisor Testimonials.', 'شهادات وتوصيات المشرفين والأعضاء الأكاديميين.')}
        description={t(
          'Official recommendation letters from department faculty members and graduation project supervisor at Umm Al-Qura University.',
          'خطابات توصية رسمية وموثقة من أعضاء الهيئة التدريسية بجامعة أم القرى ومشرفة مشروع التخرج.',
        )}
      />

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {recommendations.map((rec, idx) => {
          const initials = rec.name
            .replace(/Dr\.\s*/g, '')
            .split(' ')
            .slice(0, 2)
            .map((w) => w[0])
            .join('');

          return (
            <motion.article
              key={rec.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease, delay: idx * 0.08 },
                },
              }}
              className="card-soft card-soft-hover flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card p-5 md:p-6 shadow-xs group"
            >
              <div className="flex flex-col gap-4">
                {/* Professor Profile Header (LinkedIn Style) */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-border bg-secondary text-foreground font-bold text-base shadow-2xs">
                      {initials}
                    </div>
                    <div>
                      <h3 className="text-base font-bold tracking-tight text-foreground transition-colors">
                        {t(rec.name, rec.nameAr)}
                      </h3>
                      <p className="text-xs font-semibold text-muted-foreground mt-0.5">
                        {t(rec.position, rec.positionAr)}
                      </p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <University className="h-3 w-3 shrink-0 text-muted-foreground/70" />
                        <span>{t(rec.university, rec.universityAr)}</span>
                      </p>
                    </div>
                  </div>

                  <Quote className="h-6 w-6 text-muted-foreground/30 shrink-0" strokeWidth={1.5} />
                </div>

                {/* Recommendation Summary Quote */}
                <p className="text-xs md:text-sm leading-relaxed text-foreground/70 font-normal italic px-1">
                  "{t(rec.summary, rec.summaryAr)}"
                </p>
              </div>



              {/* Action Buttons: View Letter */}
              <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 gap-3">

                <span className="text-xs font-medium text-muted-foreground hidden sm:inline">
                  {t('Verified Official Document', 'مستند أكاديمي موثق')}
                </span>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <a
                    href={rec.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-foreground hover:bg-secondary/60 hover:text-foreground shadow-2xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {t('View Letter', 'عرض الخطاب')}
                  </a>
                </div>
              </div>

            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
