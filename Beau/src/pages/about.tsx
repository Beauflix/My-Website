import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { about } from 'virtual:content';

const site = 'https://beau.airoapp.ai';

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${site}/about#webpage`,
    name: 'About Beau',
    url: `${site}/about`,
    isPartOf: { '@id': `${site}/#website` },
    about: { '@id': `${site}/#person` }
  };

  return (
    <>
      <Helmet>
        <title>About Beau — A Life Lived Fully</title>
        <meta name="description" content="Bold, spirited, unforgettable — the story of Beau, a man who has never let life pass him by." />
        <link rel="canonical" href={`${site}/about`} />
        <meta property="og:title" content="About Beau" />
        <meta property="og:description" content="Bold, spirited, unforgettable — the story of Beau." />
        <meta property="og:url" content={`${site}/about`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <main>
        {/* Page Header */}
        <section className="bg-[#1a1612] pt-36 pb-20 md:pt-44 md:pb-28">
          <div className="container mx-auto px-6 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}>
              
              <p className="text-[#c9923a] text-xs tracking-widest uppercase mb-4">
                {about.hero.label}
              </p>
              <h1
                className="font-heading text-6xl md:text-8xl font-bold text-white leading-none"
                style={{ fontFamily: 'var(--font-heading)' }}>
                
                {about.hero.title}
              </h1>
              <div className="h-px w-16 bg-[#c9923a] mt-8 mb-6" />
              <blockquote
                className="font-heading text-2xl md:text-3xl text-white/60 italic font-light max-w-xl"
                style={{ fontFamily: 'var(--font-heading)' }}>
                
                "{about.hero.quote}"
              </blockquote>
            </motion.div>
          </div>
        </section>

        {/* Intro */}
        <section className="bg-[#f5f0e8] py-20 md:py-28">
          <div className="container mx-auto px-6 lg:px-10 max-w-3xl">
            <motion.p
              className="text-[#1a1612]/70 text-xl md:text-2xl leading-relaxed font-light"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: 'easeOut' }}>
              
              {about.intro}
            </motion.p>
          </div>
        </section>

        {/* Story sections — alternating layout */}
        {about.sections.map((section, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <section
              key={section.id}
              className={`py-20 md:py-28 ${isEven ? 'bg-[#f5f0e8]' : 'bg-[#ede8df]'}`}>
              
              <div className="container mx-auto px-6 lg:px-10">
                <motion.div
                  className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center ${
                  isEven ? '' : 'md:[&>*:first-child]:order-2'}`
                  }
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}>
                  
                  {/* Text */}
                  <div>
                    <h2
                      className="font-heading text-3xl md:text-4xl font-bold text-[#1a1612] mb-6"
                      style={{ fontFamily: 'var(--font-heading)' }}>
                      
                      {section.heading}
                    </h2>
                    <div className="h-px w-12 bg-[#c9923a] mb-6" />
                    <p className="text-[#1a1612]/65 text-lg leading-relaxed font-light">
                      {section.body}
                    </p>
                  </div>

                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
                    







                    
                    {/* Amber accent */}
                    <div
                      className={`absolute bottom-0 w-1 h-1/4 bg-[#c9923a] ${
                      isEven ? 'right-0' : 'left-0'}`
                      } />
                    
                  </div>
                </motion.div>
              </div>
            </section>);

        })}

        {/* Closing */}
        <section className="bg-[#1a1612] py-24 md:py-32">
          <div className="container mx-auto px-6 lg:px-10 text-center max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: 'easeOut' }}>
              
              <div className="h-px w-16 bg-[#c9923a] mx-auto mb-8" />
              <p
                className="font-heading text-2xl md:text-3xl text-white/70 italic font-light leading-relaxed"
                style={{ fontFamily: 'var(--font-heading)' }}>
                
                {about.closing}
              </p>
              <div className="h-px w-16 bg-[#c9923a] mx-auto mt-8" />
            </motion.div>
          </div>
        </section>
      </main>
    </>);

}