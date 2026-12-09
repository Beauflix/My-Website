import { Helmet } from '@dr.pogodin/react-helmet';
import { useState } from 'react';
import { motion } from 'motion/react';
import { memories } from 'virtual:content';

const site = 'https://beau.airoapp.ai';

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function MemoriesPage() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // Field mapping: only the message textarea goes in messages_attributes[0].body.
      // All other fields (name, email) go in conversation.data and user object.
      const res = await fetch('/api/contact/memories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: form.message }],
            data: {
              __gd_contact_form_title: 'Share a Memory',
            },
          },
          user: {
            name: form.name,
            email: form.email,
          },
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${site}/memories#webpage`,
    name: 'Memories — Beau',
    url: `${site}/memories`,
    isPartOf: { '@id': `${site}/#website` },
  };

  return (
    <>
      <Helmet>
        <title>Memories — Beau</title>
        <meta name="description" content="Share a memory of Beau — leave a story, a moment, or just a few words. Every memory matters." />
        <link rel="canonical" href={`${site}/memories`} />
        <meta property="og:title" content="Memories — Beau" />
        <meta property="og:description" content="Share a memory of Beau — leave a story, a moment, or just a few words." />
        <meta property="og:url" content={`${site}/memories`} />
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
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="text-[#c9923a] text-xs tracking-widest uppercase mb-4">
                {memories.hero.label}
              </p>
              <h1
                className="font-heading text-6xl md:text-8xl font-bold text-white leading-none"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {memories.hero.title}
              </h1>
              <div className="h-px w-16 bg-[#c9923a] mt-6 mb-4" />
              <p className="text-white/40 text-base font-light max-w-lg">
                {memories.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Form + Placeholder Messages */}
        <section className="bg-[#f5f0e8] py-20 md:py-28">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

              {/* Submit Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              >
                <h2
                  className="font-heading text-3xl md:text-4xl font-bold text-[#1a1612] mb-3"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {memories.formHeading}
                </h2>
                <div className="h-px w-12 bg-[#c9923a] mb-6" />
                <p className="text-[#1a1612]/55 text-base font-light leading-relaxed mb-10">
                  {memories.formSubtext}
                </p>

                {status === 'success' ? (
                  <motion.div
                    className="border border-[#c9923a]/40 bg-[#c9923a]/8 p-8"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p
                      className="font-heading text-xl font-bold text-[#1a1612] mb-2"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Thank you.
                    </p>
                    <p className="text-[#1a1612]/60 text-sm font-light">
                      Your memory has been received. It means everything.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-6 text-xs tracking-widest uppercase text-[#c9923a] hover:text-[#1a1612] transition-colors duration-300"
                    >
                      Share another memory
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="mem-name"
                          className="text-xs tracking-widest uppercase text-[#1a1612]/50"
                        >
                          Your Name
                        </label>
                        <input
                          id="mem-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          placeholder="Jane Smith"
                          className="bg-transparent border border-[#1a1612]/20 px-4 py-3 text-[#1a1612] placeholder:text-[#1a1612]/25 text-sm focus:outline-none focus:border-[#c9923a] transition-colors duration-300"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="mem-email"
                          className="text-xs tracking-widest uppercase text-[#1a1612]/50"
                        >
                          Email <span className="normal-case text-[#1a1612]/30">(optional)</span>
                        </label>
                        <input
                          id="mem-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="jane@example.com"
                          className="bg-transparent border border-[#1a1612]/20 px-4 py-3 text-[#1a1612] placeholder:text-[#1a1612]/25 text-sm focus:outline-none focus:border-[#c9923a] transition-colors duration-300"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="mem-message"
                        className="text-xs tracking-widest uppercase text-[#1a1612]/50"
                      >
                        Your Memory
                      </label>
                      <textarea
                        id="mem-message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                        placeholder="Tell us about a moment with Beau…"
                        className="bg-transparent border border-[#1a1612]/20 px-4 py-3 text-[#1a1612] placeholder:text-[#1a1612]/25 text-sm focus:outline-none focus:border-[#c9923a] transition-colors duration-300 resize-none"
                      />
                    </div>

                    {status === 'error' && (
                      <p className="text-red-600 text-sm">
                        Something went wrong — please try again.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="self-start bg-[#1a1612] text-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-[#c9923a] transition-colors duration-400 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === 'sending' ? 'Sending…' : 'Leave Your Memory'}
                    </button>
                  </form>
                )}
              </motion.div>

              {/* Placeholder messages */}
              <motion.div
                className="flex flex-col gap-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
              >
                <div className="flex items-center gap-4 mb-2">
                  <h2
                    className="font-heading text-2xl font-bold text-[#1a1612]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    From the people who love him
                  </h2>
                </div>

                {memories.placeholderMessages.map((msg, idx) => (
                  <motion.div
                    key={msg.id}
                    className="border-l-2 border-[#c9923a]/40 pl-6 py-1"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.1 }}
                  >
                    <p className="text-[#1a1612]/70 text-base font-light leading-relaxed italic mb-3">
                      "{msg.message}"
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="text-[#1a1612] text-sm font-medium">{msg.name}</span>
                      <span className="text-[#1a1612]/30 text-xs">{msg.date}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
