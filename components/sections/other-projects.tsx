'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import { Section, SectionHeading } from '@/components/section-heading';
import { useLanguage } from '@/lib/language-context';
import { projects } from '@/lib/data';
import { FadeIn } from '@/components/motion/fade';

const ease = [0.22, 1, 0.36, 1] as const;

export function OtherProjects() {
  const { t, isRtl } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Computer Vision',
    'Generative AI',
    'NLP',
  ];

  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === 'All') return true;
    return project.category === selectedCategory;
  });

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow={t('Applied Portfolio', 'المشاريع والنماذج التطبيقية')}
        title={t('Specialized AI Systems & Applications.', 'مشاريع ونماذج تطبيقية في الذكاء الاصطناعي.')}
        description={t(
          'Applied computer vision, NLP, and generative AI systems developed throughout my academic and engineering journey.',
          'أنظمة ونماذج تطبيقية متخصصة في مجالات الرؤية الحاسوبية، معالجة اللغات الطبيعية، والذكاء الاصطناعي التوليدي.',
        )}
      />

      {/* Category Filter Badges */}
      <div className="mt-8 mb-10 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300 ${
              selectedCategory === cat
                ? 'bg-accent text-accent-foreground shadow-xs'
                : 'border border-border bg-card text-muted-foreground hover:border-accent/60 hover:text-foreground'
            }`}
          >
            {cat === 'All' ? t('All Domains', 'جميع المجالات') : cat}
          </button>
        ))}
      </div>

      {/* Responsive Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease, delay: idx * 0.05 },
              },
            }}
            className="card-soft card-soft-hover group flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs"
          >
            <div>
              {/* Optional Preview Image Placeholder */}
              {project.image && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-secondary/50 border-b border-border/40">
                  <img
                    src={project.image}
                    alt={t(project.title, project.titleAr)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="rounded-full border border-border/80 bg-card/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent shadow-2xs">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-border/80 bg-card/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold text-muted-foreground shadow-2xs">
                      {t(project.date, project.dateAr)}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-5">
                <h3 className="text-base font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
                  {t(project.title, project.titleAr)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground font-normal">
                  {t(project.description, project.descriptionAr)}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0 flex flex-col gap-4">
              {/* Technology Tags */}
              <div className="flex flex-wrap gap-1.5 border-t border-border/40 pt-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border/60 bg-secondary/40 px-2 py-0.5 text-[10px] font-medium text-foreground/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* GitHub & Read More Buttons */}
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/40">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-accent hover:text-accent transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover transition-colors"
                >
                  <span>{t('Read More', 'التفاصيل')}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
