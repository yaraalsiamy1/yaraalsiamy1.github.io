'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Section, SectionHeading } from '@/components/section-heading';
import { useLanguage } from '@/lib/language-context';
import { awardsData } from '@/lib/data';

const ease = [0.22, 1, 0.36, 1] as const;

function AwardCarousel({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/60 bg-secondary/30 shadow-2xs group/carousel">
      {images.map((img, idx) => (
        <motion.div
          key={img}
          initial={{ opacity: 0 }}
          animate={{ opacity: currentIndex === idx ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
          style={{ pointerEvents: currentIndex === idx ? 'auto' : 'none' }}
        >
          <img
            src={img}
            alt={`Award photo ${idx + 1}`}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-103"
          />
        </motion.div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-background/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/5">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 w-1.5 rounded-full transition-all ${
              currentIndex === idx ? 'bg-accent w-3.5' : 'bg-foreground/30 hover:bg-foreground/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function Awards() {
  const { t } = useLanguage();

  return (
    <Section id="awards">
      <SectionHeading
        eyebrow={t('Awards & Recognition', 'الجوائز والتقدير')}
        title={t('Recognizing academic and engineering excellence.', 'تقدير التميز الأكاديمي والابتكار التقني.')}
        description={t(
          'Milestones achieved through innovation, research, and competitive hackathons.',
          'محطات تميز حُققت من خلال الابتكار، والبحث العلمي، والمنافسات الوطنية.',
        )}
      />

      <div className="mt-12 flex flex-col gap-6 max-w-5xl mx-auto w-full">
        {awardsData.map((award, idx) => {
          const Icon = award.icon;
          const hasImages = award.images && award.images.length > 0;

          return (
            <motion.div
              key={award.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease, delay: idx * 0.08 },
                },
              }}
              className="card-soft card-soft-hover rounded-3xl border border-border/80 bg-card p-4 sm:p-6 md:p-8 flex flex-col justify-between w-full"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Text column */}
                <div className="md:col-span-8">
                  {/* Title & Icon row */}
                  <div className="flex items-center gap-3.5 mb-2.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-accent shadow-3xs">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="text-lg font-extrabold text-foreground tracking-tight leading-snug">
                      {t(award.title, award.titleAr)}
                    </h3>
                  </div>

                  {/* Clean Subtitle text below title */}
                  <p className="text-xs font-bold text-accent mb-4 tracking-wide">
                    {t(award.subtitle, award.subtitleAr)}
                  </p>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(award.description, award.descriptionAr)}
                  </p>

                </div>

                {/* Visual Media Column */}
                {hasImages ? (
                  <div className="md:col-span-4 w-full">
                    <AwardCarousel images={award.images!} />
                  </div>
                ) : (
                  <div className="md:col-span-4 w-full hidden md:flex items-center justify-end pr-4 rtl:pr-0 rtl:pl-4">
                    <div className="relative h-28 w-28 flex items-center justify-center rounded-3xl bg-secondary border border-accent/15 text-accent shadow-2xs group/trophy">
                      <Icon className="h-12 w-12 transition-transform duration-500 group-hover/trophy:scale-110" strokeWidth={1.5} />
                      <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-tr from-accent/5 to-transparent opacity-0 group-hover/trophy:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
