import { Navbar } from '@/components/sections/navbar';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Experience } from '@/components/sections/experience';
import { FeaturedProject } from '@/components/sections/featured-project';
import { OtherProjects } from '@/components/sections/other-projects';
import { Awards } from '@/components/sections/awards';
import { Recommendations } from '@/components/sections/recommendations';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yara Ismail Alsiamy',
  jobTitle: 'Artificial Intelligence Specialist & Machine Learning Engineer',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Umm Al-Qura University',
  },
  knowsAbout: [
    'Machine Learning',
    'Computer Vision',
    'Natural Language Processing',
    'Deep Learning',
    'Digital Twin Systems',
    'Internet of Things',
    'Business Analysis',
  ],
  url: 'https://github.com/yaraalsiamy1',
};

function SectionDivider() {
  return (
    <div className="container-portfolio my-4">
      <hr className="border-t border-border/40" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar />
      <main>
        {/* 1. Hero */}
        <Hero />
        <SectionDivider />

        {/* 2. About Me */}
        <About />
        <SectionDivider />

        {/* 3. Professional Experience */}
        <Experience />
        <SectionDivider />

        {/* 4. Featured Project (Warif - Centerpiece) */}
        <FeaturedProject />
        <SectionDivider />

        {/* 5. Other AI Projects */}
        <OtherProjects />
        <SectionDivider />

        {/* 6. Awards & Recognition */}
        <Awards />
        <SectionDivider />

        {/* 7. Academic Recommendations */}
        <Recommendations />
        <SectionDivider />

        {/* 8. Contact */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
