'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import LoadingScreen from '@/components/LoadingScreen';
import Header from '@/components/Header';
import ScrollSection from '@/components/ScrollSection';
import ScrollIndicator from '@/components/ScrollIndicator';
import InteractButton from '@/components/InteractButton';
import Link from 'next/link';

const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false });

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {loaded && (
        <>
          <Scene3D />
          <Header />
          <ScrollIndicator sections={5} />

          <main className="relative z-10">
            {/* Section 1 - Hero */}
            <section className="min-h-screen flex flex-col items-center justify-end pb-20 px-6">
              <div className="text-center max-w-2xl animate-fade-in-up">
                <p className="text-base md:text-lg font-light leading-relaxed text-foreground/80 tracking-wide">
                  We are a technology-first creative studio crafting
                  ambitious digital experiences with no technical limits.
                </p>
              </div>
              <div className="mt-8 animate-scroll-hint">
                <span className="text-[10px] tracking-[0.3em] text-foreground/40 font-light uppercase">
                  Scroll to continue
                </span>
              </div>
            </section>

            {/* Section 2 - Origin */}
            <section className="min-h-screen flex items-center justify-center px-6">
              <ScrollSection className="max-w-2xl text-center">
                <p className="text-base md:text-lg font-light leading-relaxed text-foreground/80 tracking-wide">
                  Utsubo was born out of our relentless pursuit of surpassing
                  technological limits to provide brands with unique ways to make
                  their stories stand out like never before.
                </p>
                <p className="mt-8 text-base md:text-lg font-light leading-relaxed text-foreground/60 tracking-wide">
                  In everything from the web to games, metaverses, and interactive
                  installations, we strive to create Moments Out of Time that bring
                  people together.
                </p>
              </ScrollSection>
            </section>

            {/* Section 3 - Digital Age */}
            <section className="min-h-screen flex items-center justify-center px-6">
              <ScrollSection className="max-w-2xl text-center" delay={200}>
                <p className="text-base md:text-lg font-light leading-relaxed text-foreground/80 tracking-wide">
                  In this digital age, the competition for audience attention has
                  never been fiercer. Users are constantly in search of new forms of
                  engagement.
                </p>
                <p className="mt-8 text-base md:text-lg font-light leading-relaxed text-foreground/60 tracking-wide">
                  Amplify your next idea with a spectacular approach that will create
                  a lasting impact on minds and leave your competitors in the dust.
                </p>
              </ScrollSection>
            </section>

            {/* Section 4 - Expect the Unexpected */}
            <section className="min-h-screen flex flex-col items-center justify-center px-6">
              <ScrollSection className="text-center" delay={200}>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-wider text-gradient mb-12">
                  Expect the Unexpected
                </h2>
                <Link
                  href="/about"
                  className="inline-block text-xs tracking-[0.2em] font-light text-foreground/50 hover:text-gold border border-foreground/20 hover:border-gold/50 px-8 py-3 transition-all duration-500 uppercase"
                >
                  Read More About Us
                </Link>
              </ScrollSection>

              <ScrollSection className="mt-20" delay={400}>
                <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
                  {[
                    'Lead the Future',
                    'The Constant Quest',
                    'Groundbreaking Experiences',
                    'Explosive Innovation',
                    'Expect the Unexpected',
                  ].map((item, i) => (
                    <span
                      key={i}
                      className="text-xs tracking-[0.15em] text-foreground/30 font-light uppercase hover:text-gold/60 transition-colors duration-300 cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </ScrollSection>
            </section>

            {/* Section 5 - Interact */}
            <section className="min-h-screen flex flex-col items-center justify-center px-6">
              <ScrollSection delay={200}>
                <InteractButton />
              </ScrollSection>
              <div className="mt-12">
                <span className="text-[10px] tracking-[0.3em] text-foreground/40 font-light uppercase animate-scroll-hint inline-block">
                  Scroll to continue
                </span>
              </div>
            </section>
          </main>
        </>
      )}
    </>
  );
}
