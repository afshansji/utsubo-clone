'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import LoadingScreen from '@/components/LoadingScreen';
import Header from '@/components/Header';
import ScrollSection from '@/components/ScrollSection';

const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false });

export default function About() {
  const [loaded, setLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<'who' | 'what'>('who');

  const specialties = [
    'Technical Direction',
    'Technical Consulting',
    'Realtime 3D / WebGL / WebGPU',
    'Interactive Motion Design',
    'Interactive Installations',
    'Websites & Web Games',
    'AR / VR / XR',
  ];

  const strengths = [
    'Art Direction',
    'UI/UX Design',
    'Motion Design',
    'Sound Design',
    '3D Modeling',
    'Animation',
  ];

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {loaded && (
        <>
          <Scene3D />
          <Header />

          <main className="relative z-10">
            <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-24">
              <ScrollSection className="text-center mb-16">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-extralight tracking-wider text-gradient">
                  We are a technology-first
                  <br />
                  creative studio
                </h1>
              </ScrollSection>

              <ScrollSection delay={200} className="w-full max-w-4xl">
                <div className="flex justify-center gap-8 mb-12">
                  <button
                    onClick={() => setActiveTab('who')}
                    className={`text-xs tracking-[0.2em] font-light uppercase pb-2 border-b transition-all duration-300 cursor-pointer ${
                      activeTab === 'who'
                        ? 'text-foreground/90 border-gold'
                        : 'text-foreground/40 border-transparent hover:text-foreground/60'
                    }`}
                  >
                    Who We Are
                  </button>
                  <button
                    onClick={() => setActiveTab('what')}
                    className={`text-xs tracking-[0.2em] font-light uppercase pb-2 border-b transition-all duration-300 cursor-pointer ${
                      activeTab === 'what'
                        ? 'text-foreground/90 border-gold'
                        : 'text-foreground/40 border-transparent hover:text-foreground/60'
                    }`}
                  >
                    What We Do
                  </button>
                </div>

                {activeTab === 'who' && (
                  <div className="animate-fade-in max-w-2xl mx-auto">
                    <p className="text-base md:text-lg font-light leading-relaxed text-foreground/70 tracking-wide text-center">
                      Limits are meant to be surpassed. At Utsubo, we believe that
                      fast-paced innovation is the key to unlocking new creative
                      possibilities. With an agile team of experts capable of
                      executing extreme changes in direction while moving at high
                      speed, we adapt swiftly to the ever-evolving digital landscape.
                      We love partnering with brands ready to explore new frontiers to
                      create out-of-this-world experiences tailored to their unique
                      needs.
                    </p>
                  </div>
                )}

                {activeTab === 'what' && (
                  <div className="animate-fade-in">
                    <div className="grid md:grid-cols-2 gap-16 max-w-3xl mx-auto">
                      <div>
                        <h3 className="text-[10px] tracking-[0.3em] text-foreground/40 font-light uppercase mb-6">
                          Our Specialties
                        </h3>
                        <ul className="space-y-3">
                          {specialties.map((item, i) => (
                            <li
                              key={i}
                              className="text-sm font-light text-foreground/70 tracking-wide hover:text-gold/80 transition-colors duration-300"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-[10px] tracking-[0.3em] text-foreground/40 font-light uppercase mb-6">
                          Our Strengths
                        </h3>
                        <ul className="space-y-3">
                          {strengths.map((item, i) => (
                            <li
                              key={i}
                              className="text-sm font-light text-foreground/70 tracking-wide hover:text-gold/80 transition-colors duration-300"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </ScrollSection>
            </section>
          </main>
        </>
      )}
    </>
  );
}
