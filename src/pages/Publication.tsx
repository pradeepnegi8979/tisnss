/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Search, ChevronRight } from 'lucide-react';

const PUBLICATIONS = [
  "When Shadow Meets Light - The Lunar Eclipse and the Awakening of the Soul",
  "Your Family is Karmic",
  "True Love is Limitless",
  "Dogs: Eternal Companions of Civilization",
  "Awaken with Adhyatma (Spirituality)",
  "Prayer is the Breath and Food for Soul",
  "HH Dalai Lama at 90: A Beacon of Ethics, Compassion, and Spiritual Resilience",
  "Love, Fear, Faith and Miracles",
  "Without churning of self, a man cannot reach anywhere",
  "All in Life is Balance",
  "Spinal Cord is the Brain and the Mind of the Soul",
  "Whatever is the creation, God is not a Myth",
  "Astrology is the Sciences of the Sciences",
  "With Open Eyes we see normal life, With Closed Eyes we see the Cosmic World",
  "Never Hurt Anyone",
  "Bathing with Luke Warm Water before going to Sleep is a Natural Medicine",
];

export default function Publication() {
  return (
    <div className="pt-20">
      <section className="bg-primary py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl text-bone mb-8">Publications</h1>
            <p className="text-white/50 text-xl font-light">
              Explore our collection of articles, insights, and teachings on natural and spiritual sciences.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-bone">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="w-full md:w-96">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Search articles..." 
                  className="w-full bg-white border-b border-gray-200 py-4 px-2 focus:outline-none focus:border-accent transition-all pl-10"
                />
                <Search size={18} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-accent transition-colors" />
              </div>
            </div>
            <div className="flex gap-4 text-[10px] uppercase tracking-widest font-bold">
              <button className="text-accent underline underline-offset-4">Recent</button>
              <button className="text-gray-400 hover:text-primary transition-colors">Popular</button>
              <button className="text-gray-400 hover:text-primary transition-colors">Archives</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-100 border border-gray-100">
            {PUBLICATIONS.map((pub, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white p-12 group hover:bg-warm-gray transition-all cursor-pointer h-full flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <span className="text-accent text-[10px] uppercase tracking-[0.2em] font-display">Thought Series</span>
                  <h3 className="text-2xl font-serif leading-snug group-hover:text-primary transition-colors">
                    {pub}
                  </h3>
                </div>
                <div className="pt-12 flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  Read Article <ChevronRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <button className="border border-primary px-12 py-5 text-xs font-bold uppercase tracking-[0.3em] hover:bg-primary hover:text-bone transition-all">
              Load More Publications
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
