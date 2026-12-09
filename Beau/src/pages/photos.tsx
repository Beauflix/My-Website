import { Helmet } from '@dr.pogodin/react-helmet';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { photos } from 'virtual:content';

const site = 'https://beau.airoapp.ai';

// Flatten all photos across collections for lightbox navigation
type FlatPhoto = { src: string; caption: string; collectionTitle: string };

function buildFlatList(): FlatPhoto[] {
  const flat: FlatPhoto[] = [];
  photos.collections.forEach((col) => {
    col.photos.forEach((p) => {
      flat.push({ src: p.src, caption: p.caption, collectionTitle: col.title });
    });
  });
  return flat;
}

export default function PhotosPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const flatPhotos = buildFlatList();

  const openLightbox = (globalIndex: number) => setLightboxIndex(globalIndex);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + flatPhotos.length) % flatPhotos.length));
  const next = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % flatPhotos.length));

  // Build a global index map: collection index + photo index → flat index
  let globalCounter = 0;
  const indexMap: number[][] = photos.collections.map((col) =>
    col.photos.map(() => globalCounter++)
  );

  return (
    <>
      <Helmet>
        <title>Photos — Beau</title>
        <meta name="description" content="A photo gallery celebrating Beau — milestones, adventures, and everyday moments." />
        <link rel="canonical" href={`${site}/photos`} />
        <meta property="og:title" content="Photos — Beau" />
        <meta property="og:description" content="A photo gallery celebrating Beau — milestones, adventures, and everyday moments." />
        <meta property="og:url" content={`${site}/photos`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* Page Header */}
        <section className="bg-[#1a1612] pt-36 pb-16 md:pt-44 md:pb-20">
          <div className="container mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="text-[#c9923a] text-xs tracking-widest uppercase mb-4">
                {photos.hero.label}
              </p>
              <h1
                className="font-heading text-6xl md:text-8xl font-bold text-white leading-none"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {photos.hero.title}
              </h1>
              <div className="h-px w-16 bg-[#c9923a] mt-6 mb-4" />
              <p className="text-white/40 text-base font-light max-w-lg">
                {photos.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Collections */}
        <section className="bg-[#f5f0e8] py-20 md:py-28">
          <div className="container mx-auto px-6 lg:px-10">
            {photos.collections.map((collection, colIdx) => (
              <motion.div
                key={collection.id}
                className="mb-20 md:mb-28"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                {/* Collection title */}
                <div className="flex items-center gap-5 mb-8">
                  <h2
                    className="font-heading text-3xl md:text-4xl font-bold text-[#1a1612]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {collection.title}
                  </h2>
                  <div className="flex-1 h-px bg-[#1a1612]/15" />
                  <span className="text-xs tracking-widest text-[#1a1612]/30 uppercase">
                    {collection.photos.length} {collection.photos.length === 1 ? 'photo' : 'photos'}
                  </span>
                </div>

                {/* Masonry-style responsive grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                  {collection.photos.map((photo, photoIdx) => {
                    const globalIdx = indexMap[colIdx][photoIdx];
                    // Make first photo of each collection span 2 columns on lg
                    const isFeature = photoIdx === 0 && collection.photos.length >= 3;
                    return (
                      <motion.div
                        key={photo.id}
                        className={`relative overflow-hidden group cursor-pointer bg-[#1a1612]/5 ${
                          isFeature ? 'lg:col-span-2' : ''
                        }`}
                        style={{ aspectRatio: isFeature ? '16/9' : '4/3' }}
                        whileHover={{ scale: 1.01 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        onClick={() => openLightbox(globalIdx)}
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          style={{ filter: 'sepia(30%) contrast(1.05) brightness(0.97)' }}
                          loading="lazy"
                          width={800}
                          height={600}
                        />
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-[#1a1612]/0 group-hover:bg-[#1a1612]/40 transition-all duration-400 flex items-center justify-center pointer-events-none">
                          <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8" />
                        </div>
                        {/* Caption bar */}
                        {photo.caption && photo.caption !== 'Add your caption here' && (
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1a1612]/80 to-transparent px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-400 pointer-events-none">
                            <p className="text-white text-sm font-light">{photo.caption}</p>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}

            {/* Upload prompt */}
            <motion.div
              className="border-2 border-dashed border-[#1a1612]/20 rounded-none p-12 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-[#1a1612]/40 text-sm tracking-widest uppercase mb-2">
                Add More Photos
              </p>
              <p className="text-[#1a1612]/30 text-sm font-light">
                Click any photo above to edit its image, caption, or order. New collections can be added to the content file.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[100] bg-[#0d0b09]/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-10"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 md:left-8 text-white/50 hover:text-white transition-colors z-10 p-2"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={36} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              className="max-w-5xl max-h-[85vh] mx-16 md:mx-24"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={flatPhotos[lightboxIndex].src}
                alt={flatPhotos[lightboxIndex].caption}
                className="max-w-full max-h-[75vh] object-contain"
                style={{ filter: 'sepia(20%) contrast(1.05)' }}
              />
              <div className="mt-4 flex items-center justify-between">
                <p className="text-white/50 text-sm font-light">
                  {flatPhotos[lightboxIndex].caption !== 'Add your caption here'
                    ? flatPhotos[lightboxIndex].caption
                    : flatPhotos[lightboxIndex].collectionTitle}
                </p>
                <p className="text-white/30 text-xs tracking-widest">
                  {lightboxIndex + 1} / {flatPhotos.length}
                </p>
              </div>
            </motion.div>

            {/* Next */}
            <button
              className="absolute right-4 md:right-8 text-white/50 hover:text-white transition-colors z-10 p-2"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next photo"
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
