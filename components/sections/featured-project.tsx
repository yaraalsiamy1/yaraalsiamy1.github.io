'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';
import { Section } from '@/components/section-heading';
import { useLanguage } from '@/lib/language-context';
import { FadeIn } from '@/components/motion/fade';
import { LinkButton } from '@/components/link-buttons';
import { featuredProject } from '@/lib/data';

const ease = [0.22, 1, 0.36, 1] as const;

function ProjectMediaCarousel({ items }: { items: { src: string; alt: string }[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/60 bg-secondary/30 shadow-2xs group/carousel">
      {items.map((item, idx) => {
        const isVideo = item.src.endsWith('.mp4') || item.src.endsWith('.webm');
        return (
          <motion.div
            key={item.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentIndex === idx ? 1 : 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center bg-card"
            style={{ pointerEvents: currentIndex === idx ? 'auto' : 'none' }}
          >
            {isVideo ? (
              <video
                src={item.src}
                className="h-full w-full object-contain"
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-contain transition-transform duration-500 hover:scale-103"
                loading="lazy"
              />
            )}
          </motion.div>
        );
      })}

      {/* Slide Indicators */}
      {items.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-background/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/5">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                currentIndex === idx ? 'bg-accent w-3.5' : 'bg-foreground/30 hover:bg-foreground/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function FeaturedProject() {
  const { t, lang } = useLanguage();
  const features = lang === 'ar' ? featuredProject.keyFeaturesAr : featuredProject.keyFeatures;

  return (
    <Section id="featured-project">
      <FadeIn className="mb-8 flex flex-col gap-2">
        <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
          {t('Featured Project', 'المشروع المميز')}
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-4xl w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20px' }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease },
            },
          }}
          className="card-soft rounded-3xl border border-border/80 bg-card p-4 sm:p-6 md:p-8 flex flex-col gap-6 w-full"
        >
          {/* 1. Media at the top (centered and size restricted) */}
          <div className="w-full max-w-2xl mx-auto">
            <ProjectMediaCarousel items={featuredProject.gallery} />
          </div>

          {/* 2. Content details below the media */}
          <div className="flex flex-col gap-5 text-left rtl:text-right">
            {/* Badges Row */}
            <div className="flex flex-wrap gap-2">
              {featuredProject.badges.map((badge, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-semibold text-accent shadow-3xs"
                >
                  {t(badge.text, badge.textAr)}
                </span>
              ))}
            </div>

            {/* Title */}
            <div>
              <h2 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight leading-tight">
                {t(featuredProject.name, featuredProject.nameAr)} — {t(featuredProject.tagline, featuredProject.taglineAr)}
              </h2>
            </div>

            {/* Description */}
            <p className="text-xs md:text-sm leading-relaxed text-foreground/80 font-normal">
              {t(featuredProject.overview, featuredProject.overviewAr)}
            </p>

            {/* Key Features Section */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-3">
                {t('Key System Features', 'المميزات الأساسية للنظام')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs md:text-sm font-semibold text-foreground/90">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <span className="text-accent">•</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions Row */}
            <div className="flex flex-wrap items-center gap-4 border-t border-border/60 pt-4 mt-2">
              <LinkButton href={featuredProject.demoUrl} variant="primary" icon={ExternalLink}>
                {t('View Demo', 'عرض الديمو')}
              </LinkButton>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
