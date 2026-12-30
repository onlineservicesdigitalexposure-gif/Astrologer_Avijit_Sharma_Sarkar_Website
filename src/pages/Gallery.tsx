import React, { useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { TarapithSadhanaSection } from '@/components/gallery/TarapithSadhanaSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CallToActionSection } from '@/components/sections/CallToActionSection';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const gridSectionRef = useRef<HTMLElement | null>(null);

  const handleExploreTarapith = () => {
    setSelectedCategory('Tarapith Sadhana');
    gridSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <SEO
        title="Sanctuary Gallery, Tarapith Sadhana & KP Certification | R.A. Divine Astrology"
        description="View gallery photos, Tarapith Mahashmashan Sadhana & sacred Havan video, official KP Astrology certifications, and sanctuary consultations by Avijit Sharma Ssarrkar."
        canonicalPath="/gallery"
      />

      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-[#6E1010] via-[#8F1717] to-[#6E1010] text-[#FFD166] py-16 lg:py-20 relative overflow-hidden border-b-2 border-[#F4B942]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4B942]/20 border border-[#F4B942]/40 text-xs font-serif font-bold uppercase tracking-wider text-[#FFD166]">
            <Sparkles className="w-3.5 h-3.5" />
            Authentic Local Archives
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            Sacred Gallery & Visual Highlights
          </h1>
          <p className="text-base sm:text-lg text-[#FFFDF8]/85 max-w-2xl mx-auto font-display italic">
            Visual Highlights of Tarapith Mahashmashan Sadhana, Bagalamukhi Havans, Consecrated Yantras, Certificates & Sanctuary Moments
          </p>
        </div>
      </section>

      {/* Featured Tarapith Shakti Peeth Sadhana & Sacred Video Spotlight */}
      <TarapithSadhanaSection onExploreTarapith={handleExploreTarapith} />

      {/* Main Gallery Section */}
      <section
        id="sacred-archives-grid"
        ref={gridSectionRef}
        className="py-24 bg-[#FFF7E6] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            badge="Sacred Archives"
            title="Glimpses of Divine Energy & Sanctuary Practice"
            subtitle="Explore authentic imagery and ritual video of Tarapith Sadhana, sacred Pujas, astrological consultations, official certificates, and sanctuary atmosphere."
          />

          <GalleryGrid
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>
      </section>

      {/* Bottom CTA */}
      <CallToActionSection />
    </>
  );
};

export default Gallery;
