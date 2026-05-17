/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Users, Quote } from 'lucide-react';
import { img } from 'motion/react-client';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const TEAM = [
  { name: 'Shashi Bhushan Dubey', role: 'Founder and Chairman', img:'https://static.wixstatic.com/media/e2bf4c_350b69b4e31d4008a0c39dfc98328169~mv2.jpg/v1/crop/x_705,y_0,w_1546,h_2086/fill/w_206,h_278,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Shashi%20Ji%20April%202020%20(2)_edited_edited.jpg' },
  { name: 'Dr. Sadhna Dixit', role: 'President', img:'https://static.wixstatic.com/media/e2bf4c_167cc45fbc774aa4a537a75e8db82496~mv2.jpeg/v1/crop/x_0,y_91,w_932,h_1254/fill/w_206,h_278,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202021-09-02%20at%206_52_21%20PM.jpeg' },
  { name: 'Sudhir Mishra', role: 'Vice President Business & Finance', img:'https://static.wixstatic.com/media/e2bf4c_08a8dd94b8d749e191561d872a7aa9b5~mv2.jpeg/v1/crop/x_90,y_34,w_1165,h_1537/fill/w_206,h_277,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WhatsApp%20Image%202021-09-02%20at%206_58_03%20PM.jpeg' },
  { name: 'Sanchli Aggarwal', role: 'Director Operations & Programs', img:'https://static.wixstatic.com/media/e2bf4c_e062c8ce5e5e46dc8eaf975e4a7c2e82~mv2.jpg/v1/crop/x_175,y_143,w_337,h_391/fill/w_206,h_245,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG-20190704-WA0005s.jpg' },
];

export default function School() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-warm-gray py-24 text-center">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp}>
            <h1 className="text-5xl md:text-7xl mb-6">Our School</h1>
            <p className="text-accent uppercase tracking-widest text-sm font-display">TISNSS Philosophy & Roots</p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-bone">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div {...fadeInUp} className="space-y-8">
              <div className="flex items-center gap-4 text-primary">
                <Eye size={32} strokeWidth={1.5} />
                <h2 className="text-3xl">Our Vision</h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our vision is to revive the tradition of Gurukulam from ancient India by reforming it to suit the modern man in the 21st century. 
                Through our distance-learning programs and retreats, students will gain holistic wisdom on life and living.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our uniquely designed curriculum offers students a chance to focus deeply on personal development, 
                while building confidence and trust in the divine, and cosmic energies to transform themselves from within.
              </p>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="space-y-8">
              <div className="flex items-center gap-4 text-primary">
                <Target size={32} strokeWidth={1.5} />
                <h2 className="text-3xl">Our Mission</h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our mission is to provide an innovative educational system that is deep-rooted in natural and spiritual sciences 
                derived from both material and metaphysical knowledge. We aim to offer a curriculum that is well-rounded for the 
                individual who is seeking to enlighten mind, body and soul.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We aspire to develop students into global citizens who actively promote the welfare of mankind, 
                nature, health and well-being through awareness, compassion, kindness, respect and humility.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Team */}
      <section className="py-24 bg-warm-gray">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6 text-accent">
              <Users size={40} strokeWidth={1} />
            </div>
            <h2 className="text-4xl md:text-5xl">Our Team</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member, idx) => (
              <motion.div 
                key={member.name}
                {...fadeInUp}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 group hover:shadow-xl transition-all duration-500"
              >
                <div className="aspect-[4/5] bg-bone mb-6 overflow-hidden">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <h3 className="text-xl mb-1">{member.name}</h3>
                <p className="text-accent text-[10px] uppercase tracking-widest font-display">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inspiration Quote */}
      <section className="py-32 bg-primary text-bone relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-5 p-12">
          <Quote size={200} />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <h2 className="text-2xl md:text-3xl text-accent underline underline-offset-8 mb-12">Our Inspiration</h2>
            <div className="space-y-6 text-xl md:text-2xl font-light italic leading-relaxed">
              <p>"Go not to the temple to put flowers upon the feet of God, First fill your own house with the Fragrance of love..."</p>
              <p>"Go not to the temple to light candles before the altar of God, First remove the darkness of sin from your heart..."</p>
              <p>"Go not to the temple to bow down your head in prayer, First learn to bow in humility before your fellowmen..."</p>
              <p>"Go not to the temple to pray on bended knees, First bend down to lift someone who is down-trodden."</p>
              <p>"Go not to the temple to ask for forgiveness for your sins, First forgive from your heart those who have sinned against you."</p>
            </div>
            <div className="pt-8">
              <span className="text-accent uppercase tracking-[0.3em] font-display text-sm">— Rabindranath Tagore</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
