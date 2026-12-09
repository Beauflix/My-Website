import React, { useEffect, useRef } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';

const site = 'https://beaubrigham.com';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
  { '@type': 'WebSite', '@id': `${site}/#website`, name: 'Beau', url: `${site}/` },
  { '@type': 'WebPage', '@id': `${site}/#webpage`, url: `${site}/`, name: 'Beau', isPartOf: { '@id': `${site}/#website` } }]

};

export default function HomePage() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    const play = () => {v.play().catch(() => {});};
    play();
    document.addEventListener('touchstart', play, { once: true });
    return () => document.removeEventListener('touchstart', play);
  }, []);

  return (
    <>
      <Helmet>
        <title>Beau</title>
        <meta name="description" content="Photos, videos, and memories of Beau." />
        <link rel="canonical" href={`${site}/`} />
        <meta property="og:title" content="Beau" />
        <meta property="og:description" content="Photos, videos, and memories of Beau." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site}/`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main className="bg-[#0e0c0a]">

        {/* ─── HERO VIDEO — full screen ─────────────────────────────────── */}
        <section className="relative" style={{ height: '100svh' }}>
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            style={{ WebkitTransform: 'translateZ(0)', objectFit: 'cover' } as React.CSSProperties}>
            
            <source src="/videos/hero.mp4" type="video/mp4" />
            <source src="/airo-assets/videos/pages/home/hero-video" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70 pointer-events-none" />

          <div className="absolute inset-0 flex items-end justify-start p-6 pb-16 pointer-events-none">
            <motion.h1
              className="font-heading font-bold leading-none text-white"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.15em', fontSize: 'clamp(3.5rem, 18vw, 8rem)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}>
              
              BEAU
            </motion.h1>
          </div>

          <motion.div
            className="absolute bottom-6 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}>
            
            <div className="w-px h-10 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
          </motion.div>
        </section>

        {/* ─── SCROLLABLE FEED ──────────────────────────────────────────── */}
        <section className="bg-[#0e0c0a]">

          {/* Photo 1 — full width */}
          <motion.div
            className="w-full overflow-hidden"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            
            <img src="/airo-assets/images/pages/home/photo-1" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 68 — laughing portrait — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-68" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 78 + 79 — moto jump with crowd + wheelie straight at camera — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-78" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-79" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 121 — Oscars red carpet selfie — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-121" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photo 114 — truck bed crew hanging out — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-114" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 101 — desert hillside moto jump — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-101" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={600} />
          </motion.div>

          {/* Photos 88 + 89 — moto wheelie over truck (side) + moto jump over truck (front) — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-88" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-89" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photos 2 + 3 — side by side */}
          <div className="grid grid-cols-2">
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              
              <img src="/airo-assets/images/pages/home/photo-2" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              
              <img src="/airo-assets/images/pages/home/photo-3" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 4 — full width */}
          <motion.div
            className="w-full overflow-hidden"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            
            <img src="/airo-assets/images/pages/home/photo-4" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 5 + 6 — side by side */}
          <div className="grid grid-cols-2">
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              
              <img src="/airo-assets/images/pages/home/photo-5" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '1/1' }} loading="lazy" width={600} height={600} />
            </motion.div>
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              
              <img src="/airo-assets/images/pages/home/photo-6" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '1/1' }} loading="lazy" width={600} height={600} />
            </motion.div>
          </div>

          {/* Photo 7 — full width */}
          <motion.div
            className="w-full overflow-hidden"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            
            <img src="/airo-assets/images/pages/home/photo-7" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 58 — river tubing thumbs up — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-58" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 69 + 70 — cliff jump leap + helicopter — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-69" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-70" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photos 98 + 99 — Wynn neon (wide) + Wynn neon (close) — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-98" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-99" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 136 — snowboarder arms out in forest — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-136" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photos 8 + 9 — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-8" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '1/1' }} loading="lazy" width={600} height={600} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-9" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '1/1' }} loading="lazy" width={600} height={600} />
            </motion.div>
          </div>

          {/* Photo 10 — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            
          </motion.div>

          {/* Photo 11 — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-11" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 12 + 13 — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              
            </motion.div>
          </div>

          {/* Photo 14 — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            
          </motion.div>

          {/* Photos 15 + 16 — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              
            </motion.div>
          </div>

          {/* Photo 17 — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-17" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 59 + 60 — b&w portrait + lake dive — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-59" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-60" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 71 — hanging from tree in sunlight — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-71" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 80 — loading bike onto truck — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-80" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 90 — BRIGHAM jersey back on trail — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-90" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 122 — desert landscape portrait — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-122" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 115 — Lake Tahoe tube ride — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-115" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 116 + 117 — sand dune carving turn + fist pump on top — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-116" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-117" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photo 118 — big air jump off sand dune — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-118" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 123 — dirt track moto carving — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-123" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={900} height={1200} />
          </motion.div>

          {/* Photos 128 + 129 — forest trail wheelie + dust roost hillside — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-128" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-129" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photos 124 + 125 — fresh tattoo wrap + Fox helmet/jump composite — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-124" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-125" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photo 126 — b&w Canon camera portrait — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            
          </motion.div>

          {/* Photos 102 + 103 — two guys on forest trail + party trio laughing — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-102" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-103" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 18 — full width (car crew) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-18" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 19 + 20 — side by side (bartending + cliff climbing) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-19" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-20" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photos 21 + 22 — side by side (dirt bike jumps) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-21" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-22" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 138 — two little kids as children — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-138" alt="" className="w-full object-cover" style={{ maxHeight: '85vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photo 23 — full width (portrait) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-23" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 24 + 25 — side by side (guitar + field) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-24" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-25" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 26 — full width (motocross guns) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-26" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 61 — rocky lakeside scramble — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-61" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 72 + 73 — car ride golden light + Maui cliff jump — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-72" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-73" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photo 27 — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-27" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 28 + 29 — side by side (car selfie + Rome bus) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-28" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-29" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 134 — snowboarding wipeout lift — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-134" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photo 30 — full width (Trevi Fountain) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-30" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 31 — full width (train) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-31" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 32 + 33 — side by side (dirt bike high-five + golf) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-32" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-33" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 34 — full width (tree climb) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-34" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 62 + 63 — cliff climbers + cliff overlook — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-62" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-63" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 74 — Maui backflip off cliff — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-74" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 81 + 82 — moto no-hands jump + Coachella water bottle — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-81" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-82" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photos 91 + 108 — moto jump in forest (white bike) + moto jump in forest (dirt track) — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-91" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-108" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photos 104 + 105 — red wall duo + rock climbing smiling — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-104" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-105" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 35 — full width (guitar Pacifica CA) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-35" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 36 — full width (ornate bar) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-36" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 37 — full width (Golden Gate crew) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-37" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 38 + 39 — side by side (poker table + rooftop) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-38" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-39" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photo 40 — full width (car crew) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-40" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 140 — Canon camera on beach shoot — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-140" alt="" className="w-full object-cover" style={{ maxHeight: '85vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photos 41 + 42 — side by side (moto helmet + night moto) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-41" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-42" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 43 — full width (waterfall) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-43" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 64 + 65 — cliff jump silhouette + motocross no-hander — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-64" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-65" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 133 — vintage aviators beer raised — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-133" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photos 131 + 132 — Emmy Awards red carpet — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-131" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-132" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 75 — sitting on cliff overlooking ocean — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-75" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 83 + 84 — moto jump in forest + wheelie in forest — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-83" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-84" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photo 119 — dust roost straight at camera — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-119" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 120 — sunglasses portrait — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-120" alt="" className="w-full object-cover" style={{ maxHeight: '85vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photo 127 — GoPro action shot — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-127" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photo 130 — concert pink mohawk — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-130" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photo 106 — close portrait — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-106" alt="" className="w-full object-cover" style={{ maxHeight: '85vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 92 — cliff jump into ocean cove — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-92" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 100 — campfire log lift — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-100" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 141 — two guys being filmed at outdoor market — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-141" alt="" className="w-full object-cover" style={{ maxHeight: '85vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photos 112 + 113 — standing on cliff ledge + mid-air cliff dive — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-112" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-113" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 111 — cliff dive over Lake Tahoe — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-111" alt="" className="w-full object-cover" style={{ maxHeight: '95vh' }} loading="lazy" width={900} height={1200} />
          </motion.div>

          {/* Photos 44 + 45 — side by side (car ride + camera guy) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-44" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-45" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photo 137 — skydiving laugh — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-137" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photo 46 — full width (golf by ocean) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-46" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 47 — full width (backyard party) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-47" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 48 + 49 — side by side (concert crew + dog on mountain) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-48" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-49" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photo 50 — full width (b&w bar selfie) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-50" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 51 — full width (cliff jump Yosemite) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-51" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 66 + 67 — motocross stunt + wheelie — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-66" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-67" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photos 76 + 77 — river backflip + dirt bike jump — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-76" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-77" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 135 — snowboarder on mountain ridge — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-135" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photo 85 — dirt bike in forest trail — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-85" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 107 — backyard BBQ group — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-107" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 93 + 94 — b&w Trafalgar Square lion + London Eye selfie — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-93" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-94" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 139 — memorial plaque with two brothers — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-139" alt="" className="w-full object-cover" style={{ maxHeight: '85vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photos 86 + 87 — moto jump over truck (wide) + moto jump over truck (close) — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-86" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-87" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photo 109 — 3D glasses crew — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-109" alt="" className="w-full object-cover" style={{ maxHeight: '70vh' }} loading="lazy" width={1200} height={500} />
          </motion.div>

          {/* Photo 142 — helmets on at the track — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-142" alt="" className="w-full object-cover" style={{ maxHeight: '85vh' }} loading="lazy" width={1200} height={900} />
          </motion.div>

          {/* Photos 95 + 96 — moto wheelie on dirt road + moto jump through trees — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-95" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-96" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

          {/* Photo 110 — canyon rope swing — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-110" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photo 97 — Las Vegas Strip from the Wynn — full width */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-97" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 52 + 53 — side by side (Half Dome cables + two friends selfie) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-52" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-53" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 54 — full width (rock climbing) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-54" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 55 + 56 — side by side (skydive van + cliff jump) */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-55" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-56" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '3/4' }} loading="lazy" width={600} height={800} />
            </motion.div>
          </div>

          {/* Photo 57 — full width (Tamarack Resort crew) */}
          <motion.div className="w-full overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <img src="/airo-assets/images/pages/home/photo-57" alt="" className="w-full object-cover" style={{ maxHeight: '90vh' }} loading="lazy" width={1200} height={800} />
          </motion.div>

          {/* Photos 143 + 144 — b&w three guys at lunch + Coors Light bar — side by side */}
          <div className="grid grid-cols-2">
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}>
              <img src="/airo-assets/images/pages/home/photo-143" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
            <motion.div className="overflow-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <img src="/airo-assets/images/pages/home/photo-144" alt="" className="w-full h-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" width={600} height={450} />
            </motion.div>
          </div>

        </section>

      </main>
    </>);

}