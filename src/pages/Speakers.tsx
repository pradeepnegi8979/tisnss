/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Mic2, ExternalLink } from 'lucide-react';

const SPEAKERS = [
  { name: 'Dr. Praful Naik', title: 'Director & CEO, Prashak Techno Enterprises', topic: 'Look Beyond', img: 'https://static.wixstatic.com/media/e2bf4c_4cdebf3120114d1096896ffcbe9705ed~mv2.jpg/v1/fill/w_279,h_284,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image-empty-state.jpg' },
  { name: 'Heidi Cuppari', title: 'CEO, Dream Tank', topic: 'Children are Our Future Custodians',img:'https://static.wixstatic.com/media/e2bf4c_7a49a653bad0461983b9d7b3bc325438~mv2.jpg/v1/fill/w_279,h_284,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image-empty-state.jpg' },
  { name: 'Mr. Sanjiv Gupta', title: 'CEO, SpiceXpress', topic: 'Art of Finishing',img:'https://static.wixstatic.com/media/e2bf4c_0081396e15914024964afea1e69a72f4~mv2.png/v1/fill/w_279,h_284,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image-empty-state.png' },
  { name: 'Mr. Manu Gupta', title: 'Founder, Isha Music', topic: 'Art of Meditation', img:'https://static.wixstatic.com/media/e2bf4c_38f0f278fc0f47ea8bc26f318f06d2e9~mv2.jpeg/v1/fill/w_279,h_284,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image-empty-state.jpeg' },
  { name: 'Mr. Paritosh Shukla', title: 'CEO, Transphorm', topic: 'Happiness and Leadership',img:'https://static.wixstatic.com/media/e2bf4c_b90b41b4cdc84f0cb5e2094af6b35c29~mv2.jpg/v1/fill/w_279,h_284,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image-empty-state.jpg' },
  
  { name: 'Iqbal Chand Malhotra', title: 'Film-Maker & Director', topic: 'Karmic Debt & Past Life Regression', img:'https://static.wixstatic.com/media/2def35_aba174967c4c4a6d8d222b94ca471da0~mv2.jpg/v1/fill/w_279,h_284,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image-empty-state.jpg' },
  { name: 'Mary Hodnett', title: 'Therapist, Life and Wellness Coach', topic: 'Family Systems & Systems Overview', img:'https://static.wixstatic.com/media/2def35_b44e5ace17634edc8d0c997c716c0f02~mv2.jpg/v1/fill/w_279,h_284,al_c,lg_1,q_80,enc_avif,quality_auto/Image-empty-state.jpg' },
  { name: 'Tiger Ali Singh', title: 'CEO & President, Tiger Jeet Singh Corp', topic: 'Values and Family Systems',img:'https://static.wixstatic.com/media/2def35_f7e0c407fa3c437aafbad6a12bdf2e87~mv2.jpg/v1/fill/w_169,h_172,al_c,lg_1,q_80,enc_avif,quality_auto/Image-empty-state.jpg' },
  { name: 'Christine McGuinness', title: 'CEO, Back to Nature Ltd.', topic: 'The Nine Secrets of the Immunity System',img:'https://static.wixstatic.com/media/e2bf4c_a6e054c479f74d8b8fb7f60642c4c336~mv2.jpeg/v1/fill/w_279,h_284,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image-empty-state.jpeg' },
  { name: 'Mr. Veer Singh', title: 'Founder, Vana Retreat', topic: 'Selfishness, Ego and Soul', img:'https://static.wixstatic.com/media/e2bf4c_88539cdf590b48f4be36ad1e93327169~mv2.jpeg/v1/fill/w_279,h_284,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image-empty-state.jpeg' },
  { name: 'Kapil and Simmi Jain', title: 'Trust, Belief, Faith', topic: 'Spiritual Synergy',img:'https://static.wixstatic.com/media/e2bf4c_73218605354040d0a071508eeccd6db2~mv2.jpeg/v1/fill/w_279,h_284,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Image-empty-state.jpeg' },
  
  
  
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Speakers() {
  return (
    <div className="pt-20">
      <section className="bg-bone py-24 border-b border-warm-gray">
        <div className="container mx-auto px-6 text-center">
          <motion.div {...fadeInUp}>
            <div className="flex justify-center mb-6 text-accent">
              <Mic2 size={40} strokeWidth={1} />
            </div>
            <h1 className="text-5xl md:text-6xl mb-6">Our Guest Speaker Series</h1>
            <p className="text-gray-500 uppercase tracking-widest text-sm font-display">International Guest Lecture Series</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
            {SPEAKERS.map((speaker, idx) => (
              <motion.div 
                key={speaker.name}
                {...fadeInUp}
                transition={{ delay: (idx % 3) * 0.1 }}
                className="group border-b border-warm-gray pb-12"
              >
                <div className="aspect-[4/5] bg-warm-gray mb-8 overflow-hidden rounded-sm relative">
                   <img 
                    src={speaker.img} 
                    alt={speaker.name} 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" 
                  />
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <span className="bg-accent text-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                      Speaker
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-serif">{speaker.name}</h3>
                  <div className="space-y-1">
                    <p className="text-accent text-[10px] uppercase tracking-widest font-display font-medium">Position</p>
                    <p className="text-sm text-gray-500 leading-relaxed">{speaker.title}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-accent text-[10px] uppercase tracking-widest font-display font-medium">Lecture Topic</p>
                    <p className="text-lg italic font-serif text-primary">"{speaker.topic}"</p>
                  </div>
                  <button className="pt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary hover:text-accent transition-colors group/btn">
                    Read Biography <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach Counter */}
      <section className="py-24 bg-primary text-bone">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-serif text-accent tracking-tighter">50+</span>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">Global Experts</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-serif text-accent tracking-tighter">10+</span>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">Countries</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-serif text-accent tracking-tighter">100+</span>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">Lectures</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-serif text-accent tracking-tighter">5k+</span>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">Seekers Impacted</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
