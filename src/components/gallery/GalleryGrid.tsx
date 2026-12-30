import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ChevronLeft, ChevronRight, X, Sparkles, MapPin, Play, Film } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '@/data/gallery';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface GalleryGridProps {
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
}

const CATEGORIES = [
  'All',
  'Tarapith Sadhana',
  'Spiritual',
  'Consultation',
  'Events',
  'Promotional',
  'Videos',
] as const;

const filterItemsByCategory = (items: GalleryItem[], category: string): GalleryItem[] => {
  if (category === 'All') return items;
  if (category === 'Videos') return items.filter((item) => item.mediaType === 'video');
  return items.filter((item) => item.category === category);
};

export const GalleryGrid: React.FC<GalleryGridProps> = ({
  selectedCategory: controlledCategory,
  onSelectCategory,
}) => {
  const [internalCategory, setInternalCategory] = useState<string>('All');
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);
  const selectedCategory = controlledCategory ?? internalCategory;

  const [pagination, setPagination] = useState<{ category: string; count: number }>({
    category: selectedCategory,
    count: 12,
  });
  const visibleCount = pagination.category === selectedCategory ? pagination.count : 12;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATEGORIES) {
      counts[cat] = filterItemsByCategory(GALLERY_ITEMS, cat).length;
    }
    return counts;
  }, []);

  // Filter items based on category
  const filteredItems = useMemo(
    () => filterItemsByCategory(GALLERY_ITEMS, selectedCategory),
    [selectedCategory]
  );

  // Visible items slice to prevent mobile lag
  const displayedItems = filteredItems.slice(0, visibleCount);

  // Lightbox Navigation Helpers
  const activeItem = activeItemIndex !== null ? filteredItems[activeItemIndex] : null;

  const handleNext = useCallback(() => {
    if (activeItemIndex === null || filteredItems.length === 0) return;
    setActiveItemIndex((activeItemIndex + 1) % filteredItems.length);
  }, [activeItemIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (activeItemIndex === null || filteredItems.length === 0) return;
    setActiveItemIndex((activeItemIndex - 1 + filteredItems.length) % filteredItems.length);
  }, [activeItemIndex, filteredItems.length]);

  const handleClose = useCallback(() => {
    setActiveItemIndex(null);
  }, []);

  // Keyboard Navigation: Left/Right arrows & Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeItemIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') handleClose();
    };

    if (activeItemIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItemIndex, handleNext, handlePrev, handleClose]);

  const handleCategoryChange = (category: string) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    } else {
      setInternalCategory(category);
    }
    setPagination({ category, count: 12 });
  };

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          const count = categoryCounts[cat] ?? 0;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-serif font-bold rounded-full border transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[#8F1717] text-[#FFD166] border-[#F4B942] shadow-md scale-105'
                  : 'bg-[#FFFDF8] text-[#3B1712] border-[#F4B942]/40 hover:border-[#F4B942] hover:bg-[#FFF7E6]'
              }`}
            >
              {cat === 'Videos' && <Film className="w-3.5 h-3.5 shrink-0" />}
              <span>{cat}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-[#FFD166]/20 text-[#FFD166]'
                    : 'bg-[#F4B942]/20 text-[#8F1717]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive Grid Container: Mobile: 2 cols, Tablet: 3 cols, Desktop: 4 cols */}
      {filteredItems.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border-2 border-dashed border-[#F4B942]/50 bg-[#FFFDF8] space-y-3">
          <p className="font-serif font-bold text-lg text-[#8F1717]">
            No items found in this category yet.
          </p>
          <Button variant="outline" size="sm" onClick={() => handleCategoryChange('All')}>
            Show All Sacred Archives
          </Button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          <AnimatePresence>
            {displayedItems.map((item, idx) => {
              const isVideo = item.mediaType === 'video';
              const aspectClass =
                item.aspectRatio === 'portrait'
                  ? 'aspect-3/4'
                  : item.aspectRatio === 'landscape'
                  ? 'aspect-4/3'
                  : 'aspect-square';

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    onClick={() => setActiveItemIndex(idx)}
                    className="group overflow-hidden p-0 h-full flex flex-col justify-between border-2 border-[#F4B942]/35 hover:border-[#F4B942] shadow-sm hover:shadow-soft-gold"
                  >
                    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#6E1010]`}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3B1712]/80 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />

                      {/* Centered Play Overlay for Video Items */}
                      {isVideo ? (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#FFD166] to-[#F28C28] text-[#6E1010] flex items-center justify-center shadow-lg border-2 border-white/80 group-hover:scale-110 transition-transform duration-300">
                            <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                          </span>
                        </div>
                      ) : (
                        <div className="absolute top-2.5 right-2.5 bg-[#8F1717]/90 text-[#FFD166] p-1.5 rounded-full border border-[#F4B942] opacity-0 group-hover:opacity-100 transition-opacity">
                          <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </div>
                      )}

                      {/* Video Duration Badge */}
                      {isVideo && (
                        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-[#8F1717]/90 text-[#FFD166] text-[9px] sm:text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-[#F4B942]">
                          <Film className="w-2.5 h-2.5" />
                          {item.duration || 'VIDEO'}
                        </span>
                      )}

                      {/* Category Tag */}
                      <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-[#F4B942]/90 text-[#3B1712] text-[9px] sm:text-[10px] font-bold font-serif px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-3 sm:p-4 space-y-1.5">
                      <h3 className="font-serif font-bold text-xs sm:text-sm text-[#3B1712] group-hover:text-[#8F1717] transition-colors line-clamp-1 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-[#3B1712]/75 line-clamp-1 font-sans hidden sm:block">
                        {item.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Load More Button for Mobile & Desktop Performance */}
      {visibleCount < filteredItems.length && (
        <div className="text-center pt-4">
          <Button
            variant="gold"
            size="md"
            iconLeft={<Sparkles className="w-4 h-4 text-[#8F1717]" />}
            onClick={() =>
              setPagination({
                category: selectedCategory,
                count: visibleCount + 12,
              })
            }
          >
            Load More Sacred Archives ({filteredItems.length - visibleCount} Remaining)
          </Button>
        </div>
      )}

      {/* Fullscreen Interactive Lightbox Modal (Supports Photos & Video) */}
      <AnimatePresence>
        {activeItem && activeItemIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-[#3B1712]/90 backdrop-blur-md"
            />

            {/* Lightbox Main Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl bg-[#FFFDF8] rounded-2xl border-2 border-[#F4B942] shadow-soft-red z-10 overflow-hidden flex flex-col max-h-[90vh]"
              role="dialog"
              aria-label={activeItem.title}
              aria-modal="true"
            >
              {/* Lightbox Top Header */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-gradient-to-r from-[#8F1717] to-[#C9361A] text-[#FFD166] border-b border-[#F4B942]/40">
                <div className="flex items-center gap-2 text-xs font-serif font-bold">
                  {activeItem.mediaType === 'video' ? (
                    <Film className="w-3.5 h-3.5 text-[#FFD166]" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-[#FFD166]" />
                  )}
                  <span>
                    {activeItem.category} • {activeItem.mediaType === 'video' ? 'Video' : 'Image'}{' '}
                    {activeItemIndex + 1} of {filteredItems.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="p-1.5 rounded-full hover:bg-white/15 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
                  aria-label="Close Lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Body: Image or Video Display + Navigation Controls */}
              <div className="relative flex-1 bg-[#6E1010]/20 flex items-center justify-center p-2 sm:p-6 overflow-hidden min-h-[300px]">
                {/* Previous Item Button */}
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-3 z-20 p-2.5 rounded-full bg-[#8F1717]/85 text-[#FFD166] hover:bg-[#8F1717] border border-[#F4B942] shadow-md transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
                  aria-label="Previous item"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {activeItem.mediaType === 'video' && activeItem.videoSrc ? (
                  <video
                    key={activeItem.id}
                    src={activeItem.videoSrc}
                    poster={activeItem.image}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[60vh] max-w-full rounded-xl border border-[#F4B942]/40 shadow-md bg-black"
                  />
                ) : (
                  <motion.img
                    key={activeItem.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="max-h-[60vh] max-w-full object-contain rounded-xl border border-[#F4B942]/40 shadow-md"
                  />
                )}

                {/* Next Item Button */}
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-3 z-20 p-2.5 rounded-full bg-[#8F1717]/85 text-[#FFD166] hover:bg-[#8F1717] border border-[#F4B942] shadow-md transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
                  aria-label="Next item"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Lightbox Bottom Details */}
              <div className="p-4 sm:p-6 bg-[#FFFDF8] border-t border-[#F4B942]/30 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-[#8F1717]">
                    {activeItem.title}
                  </h3>
                  {activeItem.location && (
                    <span className="text-xs font-serif font-bold text-[#F28C28] flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {activeItem.location}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#3B1712]/85 leading-relaxed font-sans">
                  {activeItem.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
