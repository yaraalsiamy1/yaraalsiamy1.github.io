'use client';

import { Download, ExternalLink, FileText } from 'lucide-react';
import { Section, SectionHeading } from '@/components/section-heading';
import { useLanguage } from '@/lib/language-context';
import { FadeIn } from '@/components/motion/fade';
import { profile } from '@/lib/data';

export function Resume() {
  const { t, isRtl } = useLanguage();

  return (
    <Section id="resume">
      <SectionHeading
        eyebrow={t('Resume & Curriculum Vitae', 'السيرة الذاتية الرسمية')}
        title={t('Full qualifications, on demand.', 'معاينة واستعراض السيرة الذاتية.')}
        description={t(
          'View the updated CV inline, or download a high-resolution PDF copy directly.',
          'تتضمن السيرة الذاتية المؤهلات والخبرات الميدانية والمشاريع المنفذة والمهارات التقنية.',
        )}
      />

      <FadeIn delay={0.08} className="mt-12">
        <div className="card-soft overflow-hidden rounded-2xl border border-border/80 shadow-md">
          <div className="flex flex-col gap-4 border-b border-border bg-secondary/40 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <FileText className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">
                  {t(profile.name, profile.nameAr)} — {t('Curriculum Vitae', 'السيرة الذاتية')}
                </p>
                <p className="text-xs text-muted-foreground">PDF Document · Updated 2026</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent shadow-xs"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                {t('Open Document', 'فتح المستند')}
              </a>
              <a
                href={profile.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-bold text-accent-foreground transition-all duration-300 hover:bg-accent-hover hover:scale-105 shadow-sm"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                {t('Download CV', 'تحميل السيرة الذاتية PDF')}
              </a>
            </div>
          </div>

          <div className="relative aspect-[1/1.414] w-full bg-secondary/30 sm:aspect-[16/10]">
            <object
              data={profile.cvUrl}
              type="application/pdf"
              className="absolute inset-0 h-full w-full"
              aria-label={`${profile.name} CV PDF preview`}
            >
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  {t(
                    'The PDF preview is not available in this browser. You can download the file directly.',
                    'تعذر عرض المعاينة الحية في المتصفح. يمكنك تنزيل ملف السيرة الذاتية مباشرة.',
                  )}
                </p>
                <a
                  href={profile.cvUrl}
                  download
                  className="text-sm font-bold text-accent hover:underline"
                >
                  {t('Download CV PDF', 'اضغط هنا لتحميل السيرة الذاتية PDF')}
                </a>
              </div>
            </object>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
