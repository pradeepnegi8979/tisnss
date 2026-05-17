/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, BookOpen, ScrollText } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};


export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a1a0a]">
      {/* Spiritual Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#C5A059]/10 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a2f1a]/50 to-[#1a2f1a]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-accent font-display text-xs uppercase tracking-[0.4em] mb-8 block"
          >
            Empowering Modern Souls
          </motion.span>
          <h1 className="text-5xl md:text-8xl text-bone mb-8 leading-[1.1] font-serif font-medium">
            Ancient Wisdom <br />
            <span className="italic text-accent">for The Global Citizen</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            An online school of natural sciences is a modern adaptation of the ancient Gurukul system, 
            where we incorporate the ancient teachings and practices with the latest research 
            relevant to the issues we face in the 21st century.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-accent text-primary px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-xl shadow-accent/20 flex items-center gap-3">
              Enroll Now <ArrowRight size={14} />
            </button>
            <button className="text-white/80 hover:text-accent font-medium transition-colors border-b border-white/20 hover:border-accent pb-1 uppercase tracking-widest text-[10px]">
              Explore Our School
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-12 h-12 border border-accent/20 rounded-full hidden lg:block" 
      />
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-10 w-24 h-24 border border-white/5 rounded-full hidden lg:block" 
      />
    </section>

      {/* The Gurukul System */}
      <section className="py-24 bg-bone">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <div className="flex items-center gap-4 text-accent mb-6">
                <div className="h-px w-12 bg-accent" />
                <span className="uppercase tracking-[0.2em] text-xs font-display">Philosophy</span>
              </div>
              <h2 className="text-4xl md:text-5xl mb-8 leading-tight">The Traditional Gurukul System</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  “Mata, Pita, Guru, Daivam” translates to “Mother, Father, Guru, God,” a powerful saying in India. 
                  A Guru is able to transform mundane existence by giving it a higher purpose and meaning, essentially bridging our connection to God.
                </p>
                <p>
                  Each of these four roles, like the legs of a chair, play a critical part in a person’s life with spirituality, beginning with the Guru. 
                  In ancient India, a Gurukula or Gurukulam was a type of education system in the Vedic school of thought.
                </p>
                <p>
                  The objective of our school is to give everyone the key to the treasure of ancient knowledge and wisdom.
                </p>
              </div>
            </motion.div>
            
            <div className="relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="aspect-square bg-warm-gray overflow-hidden rounded-sm shadow-2xl relative z-10"
              >
                <img 
                  src="https://static.wixstatic.com/media/e2bf4c_59a3c88d68af4ce98561c331fbcb540b~mv2.png/v1/fill/w_693,h_529,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Gurukula-system-of-Education.png" 
                  alt="Gurukul System" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                />
              </motion.div>
              <div className="absolute -top-6 -right-6 w-full h-full border border-accent/20 -z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-24 bg-warm-gray">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent italic font-serif text-xl">Pearls of Wisdom from the Founder-Chairman</span>
              <h2 className="text-4xl md:text-5xl mt-4">Message from the Founder & Chairman</h2>
            </div>
            
            <div className="bg-white p-12 md:p-20 shadow-sm relative">
              <div className="absolute top-0 left-0 text-accent opacity-10 p-4">
                <Sparkles size={80} />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start relative z-10">
                <div className="md:col-span-1">
                  <div className="aspect-[3/4] bg-bone mb-6 overflow-hidden rounded-sm">
                    <img 
                      src="https://static.wixstatic.com/media/e2bf4c_350b69b4e31d4008a0c39dfc98328169~mv2.jpg/v1/crop/x_488,y_0,w_1978,h_2086/fill/w_382,h_420,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Shashi%20Ji%20April%202020%20(2)_edited_edited.jpg" 
                      alt="Shashi Bhushan Dubey" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-2xl mb-1">Shashi Bhushan Dubey</h3>
                  <p className="text-accent font-display text-xs uppercase tracking-widest">Founder & Chairman</p>
                </div>
                
                <div className="md:col-span-2 space-y-6 text-gray-600 leading-relaxed italic text-lg lg:text-xl">
                  <p>
                    "Today everyone’s life is busy. No one has time to invest in themselves and the result is disconnection. 
                    People are disconnected from themselves, from others and from nature."
                  </p>
                  <p>
                    "The practice of natural and spiritual sciences helps us to reconnect, to have trust, faith, 
                    live by good core values and act for the greater good."
                  </p>
                  <p>
                    "Invest in yourself, and be surprised as you discover who you truly are – body, mind and soul in alignment."
                  </p>
                  <div className="pt-6">
                    <button className="text-primary font-medium flex items-center gap-2 group">
                      Read the full message <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives / Pillars */}
      <section className="py-24 bg-bone">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              {...fadeInUp}
              className="p-10 bg-warm-gray/50 rounded-sm hover:bg-white hover:shadow-xl transition-all duration-500 group"
            >
              <div className="w-12 h-12 bg-primary/5 text-primary flex items-center justify-center mb-8 rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                <BookOpen size={24} />
              </div>
              <h3 className="text-3xl mb-6">Think</h3>
              <p className="text-gray-600 leading-relaxed">
                Reflect on the ancient knowledge. Question the mundane and seek the metaphysical.
              </p>
            </motion.div>
            
            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.1 }}
              className="p-10 bg-warm-gray/50 rounded-sm hover:bg-white hover:shadow-xl transition-all duration-500 group"
            >
              <div className="w-12 h-12 bg-primary/5 text-primary flex items-center justify-center mb-8 rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                <Sparkles size={24} />
              </div>
              <h3 className="text-3xl mb-6">Act</h3>
              <p className="text-gray-600 leading-relaxed">
                Implement teachings in daily life. Act with ethics, values, and compassion for the welfare of mankind.
              </p>
            </motion.div>

            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="p-10 bg-warm-gray/50 rounded-sm hover:bg-white hover:shadow-xl transition-all duration-500 group"
            >
              <div className="w-12 h-12 bg-primary/5 text-primary flex items-center justify-center mb-8 rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                <ScrollText size={24} />
              </div>
              <h3 className="text-3xl mb-6">Finish</h3>
              <p className="text-gray-600 leading-relaxed">
                Achieve the ultimate goal of self-discovery and enlightenment. Mind, body and soul in alignment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* President's Section */}
      <section className="py-24 bg-primary text-bone">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/3">
              <div className="aspect-square rounded-full border-2 border-accent/20 p-4">
                <div className="w-full h-full rounded-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                  <img 
                    src="https://static.wixstatic.com/media/e2bf4c_167cc45fbc774aa4a537a75e8db82496~mv2.jpeg/v1/crop/x_0,y_64,w_932,h_948/fill/w_294,h_310,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202021-09-02%20at%206_52_21%20PM.jpeg" 
                    alt="Dr. Sadhna Dixit" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3 space-y-8">
              <span className="text-accent font-display text-xs uppercase tracking-widest">Message from the President</span>
              <h2 className="text-4xl md:text-5xl">Dr. Sadhna Dixit</h2>
              <p className="text-xl text-white/70 font-light italic leading-relaxed">
                "We are a global school of ancient knowledge and wisdom. Our teaching is ethics and values based. 
                Natural and Spiritual Sciences can teach you how to develop cosmic energy and divine force and attain your goals."
              </p>
              <button className="border border-accent text-accent hover:bg-accent hover:text-primary px-8 py-4 transition-all uppercase tracking-widest text-xs font-bold">
                Read Full Message
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
