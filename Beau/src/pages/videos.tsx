import { Helmet } from '@dr.pogodin/react-helmet';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X } from 'lucide-react';
import { videos } from 'virtual:content';

const site = 'https://beau.airoapp.ai';

export default function VideosPage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <>
      <Helmet>
        <title>Videos — Beau</title>
        <meta name="description" content="Watch Beau — captured on film. Videos celebrating his life, spirit, and personality." />
        <link rel="canonical" href={`${site}/videos`} />
        <meta property="og:title" content="Videos — Beau" />
        <meta property="og:description" content="Watch Beau — captured on film." />
        <meta property="og:url" content={`${site}/videos`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* Page Header */}
        <section className="bg-[#120f0c] pt-36 pb-16 md:pt-44 md:pb-20">
          <div className="container mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="text-[#c9923a] text-xs tracking-widest uppercase mb-4">
                {videos.hero.label}
              </p>
              <h1
                className="font-heading text-6xl md:text-8xl font-bold text-white leading-none"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {videos.hero.title}
              </h1>
              <div className="h-px w-16 bg-[#c9923a] mt-6 mb-4" />
              <p className="text-white/40 text-base font-light max-w-lg">
                {videos.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Video Grid */}
        <section className="bg-[#1a1612] py-20 md:py-28">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {videos.clips.map((clip, idx) => (
                <motion.div
                  key={clip.id}
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: idx * 0.08 }}
                  onClick={() => clip.src ? setActiveVideo(clip.src) : null}
                >
                  {/* Thumbnail */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                    <img
                      src={clip.thumbnail}
                      alt={clip.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      style={{ filter: 'sepia(30%) brightness(0.75) contrast(1.1)' }}
                      loading="lazy"
                      width={640}
                      height={360}
                    />
                    <div className="absolute inset-0 bg-[#120f0c]/30 group-hover:bg-[#120f0c]/20 transition-colors duration-400 pointer-events-none" />

                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-14 h-14 rounded-full border border-white/50 flex items-center justify-center group-hover:border-[#c9923a] group-hover:bg-[#c9923a]/15 transition-all duration-400">
                        <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                      </div>
                    </div>

                    {/* Order badge */}
                    <div className="absolute top-3 left-3 bg-[#1a1612]/80 text-white/50 text-xs tracking-widest px-2 py-1">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="pt-4 pb-2 border-b border-white/10">
                    <h2
                      className="font-heading text-lg font-bold text-white group-hover:text-[#c9923a] transition-colors duration-300"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {clip.title}
                    </h2>
                    <p className="text-white/40 text-sm font-light mt-1 leading-relaxed">
                      {clip.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Upload prompt */}
            <motion.div
              className="mt-16 border border-dashed border-white/10 p-12 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-white/30 text-sm tracking-widest uppercase mb-2">
                Add Your Videos
              </p>
              <p className="text-white/20 text-sm font-light">
                Click any video card above to update the thumbnail, title, or video source. Add more clips by editing the content file.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="fixed inset-0 z-[100] bg-[#0d0b09]/97 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-10"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <X size={28} />
            </button>
            <motion.div
              className="w-full max-w-4xl mx-6"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={activeVideo}
                controls
                autoPlay
                className="w-full"
                style={{ aspectRatio: '16/9' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
