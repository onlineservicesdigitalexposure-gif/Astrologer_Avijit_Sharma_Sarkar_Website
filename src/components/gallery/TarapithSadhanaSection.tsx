import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, MapPin, Play, Sparkles, ArrowDownRight, Film } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LotusDivider } from '@/components/ui/DecorativePatterns';
import { slideInLeft, slideInRight } from '@/lib/animations';

interface TarapithSadhanaSectionProps {
  onExploreTarapith: () => void;
}

const TARAPITH_CHAPTERS = [
  {
    step: '01',
    title: 'Shakti Peeth Arrival',
    caption: 'Maa Tara Welcome Arch Gate, Tarapith',
    image: '/image/Gallery/TarapithGate.jpeg',
  },
  {
    step: '02',
    title: 'Dhyana & Sankalpa',
    caption: 'Rudraksha & Floral Meditation at Camp',
    image: '/image/Gallery/Tarapith1.jpeg',
  },
  {
    step: '03',
    title: 'Bhoomi Yantra Sthapana',
    caption: 'Turmeric & Kumkum Mandala Consecration',
    image: '/image/Gallery/Tarapith5.jpeg',
  },
  {
    step: '04',
    title: 'Nishith Agni Havan',
    caption: 'Midnight Mahashmashan Yajna Flames',
    image: '/image/Gallery/Tarapith9.jpeg',
  },
];

export const TarapithSadhanaSection: React.FC<TarapithSadhanaSectionProps> = ({
  onExploreTarapith,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handleStartVideo = () => {
    setHasStarted(true);
    if (videoRef.current) {
      void videoRef.current.play();
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#FFFDF8] via-[#FFF7E6] to-[#FFFDF8] border-b border-[#F4B942]/35 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          badge="Shakti Peeth Pilgrimage"
          title="Tarapith Mahashmashan Sadhana & Live Ritual"
          subtitle="Authentic Midnight Nishith Havan Video & Sacred Moments from Tarapith Shakti Peeth, Birbhum"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Framed 9:16 Vertical Sacred Video Theater */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[340px]">
              {/* Subtle Gold Glow */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#F4B942] via-[#FFD166] to-[#E85D04] opacity-25 blur-md pointer-events-none" />

              <Card
                hoverEffect={false}
                className="relative p-3 sm:p-4 border-2 border-[#F4B942] bg-[#FFFDF8] shadow-premium-card space-y-3"
              >
                {/* Video Header Strip */}
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-gradient-to-r from-[#8F1717] to-[#C9361A] text-[#FFD166] border border-[#F4B942]/40">
                  <div className="flex items-center gap-1.5 text-[11px] font-serif font-bold uppercase tracking-wider">
                    <Film className="w-3.5 h-3.5 text-[#FFD166]" />
                    <span>Sacred Sadhana Video</span>
                  </div>
                  <span className="text-[10px] font-mono bg-[#3B1712]/60 text-[#FFFDF8] px-2 py-0.5 rounded-full border border-[#F4B942]/40">
                    0:14 HD
                  </span>
                </div>

                {/* 9:16 Vertical Video Player */}
                <div className="relative aspect-[9/16] w-full rounded-xl overflow-hidden bg-[#1A0906] border-2 border-[#F4B942]/60 shadow-soft-red">
                  <video
                    ref={videoRef}
                    src="/image/Gallery/TarapithVedio.mp4"
                    poster="/image/Gallery/Tarapith3.jpeg"
                    controls={hasStarted}
                    playsInline
                    preload="metadata"
                    onPlay={() => setHasStarted(true)}
                    className="w-full h-full object-cover"
                    aria-label="Shri Avijit Sharma Ssarrkar performing midnight Mahashmashan Havan ritual at Tarapith"
                  />

                  {!hasStarted && (
                    <button
                      type="button"
                      onClick={handleStartVideo}
                      className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-[#3B1712]/85 via-[#3B1712]/35 to-transparent text-white group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
                      aria-label="Play Tarapith Mahashmashan Havan Video"
                    >
                      <span className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FFD166] to-[#F28C28] text-[#6E1010] flex items-center justify-center shadow-lg border-2 border-white/80 group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 fill-current ml-0.5" />
                      </span>
                      <span className="px-4 py-1.5 rounded-full bg-[#8F1717]/90 border border-[#F4B942] text-xs font-serif font-bold text-[#FFD166] tracking-wide shadow-md">
                        Watch Midnight Havan Clip
                      </span>
                    </button>
                  )}
                </div>

                {/* Video Footer Caption */}
                <div className="px-1 pt-1 flex items-center justify-between gap-2 text-[11px] text-[#3B1712]/80 font-sans">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#8F1717]">
                    <MapPin className="w-3.5 h-3.5 text-[#F28C28]" />
                    Tarapith Mahashmashan
                  </span>
                  <span className="font-mono text-[#6B3E36]">Nishith Puja Ahuti</span>
                </div>
              </Card>
            </div>
          </motion.div>

          {/* Right Column: Narrative + 4-Stage Visual Strip */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#8F1717] text-[#FFD166] border border-[#F4B942] text-xs font-serif font-bold uppercase tracking-wider shadow-xs">
              <Flame className="w-3.5 h-3.5 text-[#FFD166]" />
              <span>Siddha Peeth Spiritual Practice</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-[#8F1717] leading-snug">
              Authentic Tantric Yajna & Bhoomi Kunda Sadhana at Tarapith
            </h3>

            <LotusDivider className="justify-start my-1" />

            <p className="text-sm sm:text-base text-[#3B1712]/90 leading-relaxed font-sans">
              As an initiated Bagalamukhi Sadhak, Shri Avijit Sharma Ssarrkar periodically undertakes rigorous Nishith (midnight) Sadhana at the sacred Shakti Peeth of <strong>Tarapith Mahashmashan</strong>. From drawing consecrated turmeric-and-kumkum Tantric Yantra mandalas inside earth-carved Bhoomi Kundas to offering midnight ghee Ahuti amidst blazing Agni flames, every ritual is conducted with strict scriptural discipline.
            </p>

            {/* 4-Stage Clickable Preview Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {TARAPITH_CHAPTERS.map((chapter) => (
                <button
                  key={chapter.step}
                  type="button"
                  onClick={onExploreTarapith}
                  className="group text-left rounded-xl overflow-hidden bg-[#FFFDF8] border border-[#F4B942]/45 hover:border-[#F4B942] shadow-sm hover:shadow-soft-gold transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#6E1010]">
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3B1712]/80 via-transparent to-transparent" />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#8F1717]/90 text-[#FFD166] border border-[#F4B942]/70 text-[10px] font-mono font-bold">
                      {chapter.step}
                    </span>
                  </div>
                  <div className="p-2.5 space-y-0.5">
                    <div className="font-serif font-bold text-xs text-[#8F1717] line-clamp-1">
                      {chapter.title}
                    </div>
                    <div className="text-[10px] text-[#3B1712]/75 line-clamp-1 font-sans">
                      {chapter.caption}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                size="md"
                iconLeft={<Sparkles className="w-4 h-4 text-[#FFD166]" />}
                iconRight={<ArrowDownRight className="w-4 h-4" />}
                onClick={onExploreTarapith}
              >
                Explore All 15 Tarapith Archives Below
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
