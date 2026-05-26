'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import LoadingScreen from '@/components/LoadingScreen';
import Header from '@/components/Header';
import ScrollSection from '@/components/ScrollSection';

const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false });

export default function Contact() {
  const [loaded, setLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<'business' | 'join'>('business');

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {loaded && (
        <>
          <Scene3D />
          <Header />

          <main className="relative z-10">
            <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-24">
              <ScrollSection className="w-full max-w-2xl">
                <div className="flex justify-center gap-8 mb-16">
                  <button
                    onClick={() => setActiveTab('business')}
                    className={`text-xs tracking-[0.2em] font-light uppercase pb-2 border-b transition-all duration-300 cursor-pointer ${
                      activeTab === 'business'
                        ? 'text-foreground/90 border-gold'
                        : 'text-foreground/40 border-transparent hover:text-foreground/60'
                    }`}
                  >
                    New Business
                  </button>
                  <button
                    onClick={() => setActiveTab('join')}
                    className={`text-xs tracking-[0.2em] font-light uppercase pb-2 border-b transition-all duration-300 cursor-pointer ${
                      activeTab === 'join'
                        ? 'text-foreground/90 border-gold'
                        : 'text-foreground/40 border-transparent hover:text-foreground/60'
                    }`}
                  >
                    Join Us
                  </button>
                </div>

                {activeTab === 'business' && (
                  <div className="animate-fade-in">
                    <form className="space-y-8">
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] text-foreground/40 font-light uppercase mb-3">
                          Name
                        </label>
                        <input
                          type="text"
                          className="w-full bg-transparent border-b border-foreground/20 focus:border-gold/60 text-sm font-light text-foreground/80 py-3 outline-none transition-colors duration-300"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] text-foreground/40 font-light uppercase mb-3">
                          Email
                        </label>
                        <input
                          type="email"
                          className="w-full bg-transparent border-b border-foreground/20 focus:border-gold/60 text-sm font-light text-foreground/80 py-3 outline-none transition-colors duration-300"
                          placeholder="your@email.com"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] text-foreground/40 font-light uppercase mb-3">
                          Message
                        </label>
                        <textarea
                          rows={4}
                          className="w-full bg-transparent border-b border-foreground/20 focus:border-gold/60 text-sm font-light text-foreground/80 py-3 outline-none transition-colors duration-300 resize-none"
                          placeholder="Tell us about your project"
                        />
                      </div>
                      <button
                        type="submit"
                        className="text-xs tracking-[0.2em] font-light text-foreground/50 hover:text-gold border border-foreground/20 hover:border-gold/50 px-8 py-3 transition-all duration-500 uppercase cursor-pointer"
                      >
                        Send Message
                      </button>
                    </form>

                    <div className="mt-12 text-center">
                      <span className="text-xs tracking-widest text-foreground/30 font-light">
                        or{' '}
                        <a
                          href="#"
                          className="text-foreground/50 hover:text-gold underline underline-offset-4 transition-colors duration-300"
                        >
                          Schedule a Call
                        </a>
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'join' && (
                  <div className="animate-fade-in text-center">
                    <p className="text-base md:text-lg font-light leading-relaxed text-foreground/70 tracking-wide mb-8">
                      We&apos;re always looking for talented individuals who share our
                      passion for pushing the boundaries of digital experiences.
                    </p>
                    <a
                      href="mailto:careers@utsubo.com"
                      className="inline-block text-xs tracking-[0.2em] font-light text-foreground/50 hover:text-gold border border-foreground/20 hover:border-gold/50 px-8 py-3 transition-all duration-500 uppercase"
                    >
                      Get in Touch
                    </a>
                  </div>
                )}

                <div className="mt-20 text-center">
                  <p className="text-xs font-light text-foreground/30 tracking-wide leading-relaxed">
                    1-13-18 Nishishinsaibashi, Chuo Ward,
                    <br />
                    Osaka, Japan 542-0086
                  </p>
                </div>
              </ScrollSection>
            </section>
          </main>
        </>
      )}
    </>
  );
}
