/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Calendar, Users, Star } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Programs() {
  return (
    <div className="pt-20">
      <section className="bg-primary text-bone py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div {...fadeInUp}>
            <span className="text-accent uppercase tracking-[0.3em] font-display text-xs mb-4 block">Professional Certification</span>
            <h1 className="text-5xl md:text-7xl mb-8">Our Programs</h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Discover yourself and the universe through exploration and connection with body, mind and spirit.
            </p>
          </motion.div>
        </div>
        <div className="absolute inset-0 opacity-10 bg-[url('https://static.wixstatic.com/media/nsplsh_313670494b5952614b4345~mv2_d_5210_3473_s_4_2.jpg')] bg-cover bg-center"></div>
      </section>

      <section className="py-24 bg-bone">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="w-full lg:w-2/3">
              <motion.div {...fadeInUp} className="space-y-12">
                <div>
                  <h2 className="text-4xl mb-6">Life & Divine Mentorship Program</h2>
                  <div className="w-24 h-1 bg-accent mb-8" />
                </div>
                
                <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                  <h3 className="text-2xl text-primary font-serif italic">Program Description</h3>
                  <p>
                    Our mentorship program will allow seekers to discover themselves and the universe through exploration and connection with body, mind and spirit through Self-Knowledge. 
                    Upon completion of this program, students can become qualified Mentors who are able to help benefit society by providing life and spiritual coaching.
                  </p>
                  <p>
                    Our distance-learning Life & Divine Mentorship program will enable eligible candidates to earn a recognized Diploma in two years. 
                    Students may also take part in spiritual journeys organized each year to India.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                  <div className="space-y-6">
                    <h3 className="text-2xl text-primary font-serif italic">Key Outcomes</h3>
                    <ul className="space-y-4">
                      {[
                        'Motivate and inspire others to reach life and spiritual goals',
                        'Effectively organize, plan & strategize to help others reach their objectives',
                        'Showcase leadership, communication skills & accountability'
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 group">
                          <CheckCircle className="text-accent mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-warm-gray p-8 rounded-sm space-y-6">
                    <h3 className="text-2xl text-primary font-serif italic">Program Details</h3>
                    <ul className="space-y-4 text-sm text-gray-600">
                      <li className="flex gap-4">
                        <Calendar className="text-accent shrink-0" size={20} />
                        <div><strong>Mentorship Program</strong></div>
                      </li>
                      <li className="flex gap-4">
                        <Users className="text-accent shrink-0" size={20} />
                        <div><strong>One to One Session</strong> </div>
                      </li>
                      <li className="flex gap-4">
                        <Star className="text-accent shrink-0" size={20} />
                        <div><strong>Group Sessions</strong></div>
                      </li>
                      <li className="flex gap-4">
                        <Star className="text-accent shrink-0" size={20} />
                        <div><strong>Special webinars taught by international award-winning Guest speakers</strong></div>
                      </li>
                      <li className="flex gap-4">
                        <Star className="text-accent shrink-0" size={20} />
                        <div><strong>Seminars on World religions, interfaith beliefs and spiritual practices</strong></div>
                      </li>
                      <li className="flex gap-4">
                        <Star className="text-accent shrink-0" size={20} />
                        <div><strong>Workshops on various schools of Meditation practice</strong></div>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="w-full lg:w-1/3">
              <motion.div 
                {...fadeInUp}
                transition={{ delay: 0.3 }}
                className="sticky top-32 bg-white p-10 border border-warm-gray shadow-sm"
              >
                <h3 className="text-2xl mb-6">Enrollment Inquiries</h3>
                <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                  Join our next cohort of seekers. Contact us to learn about eligibility and registration.
                </p>
                <button className="w-full bg-primary text-bone py-4 uppercase tracking-[0.2em] font-bold text-xs hover:bg-secondary transition-colors">
                  Contact Admissions
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-warm-gray overflow-hidden" style={{ display: 'none' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Program Highlights</h2>
            <p className="text-accent italic font-serif">Year 1 of the Life & Divine Mentorship Program</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div 
                key={item}
                {...fadeInUp}
                transition={{ delay: item * 0.1 }}
                className="aspect-square bg-bone relative group overflow-hidden"
              >
                <img 
                  src="https://static.wixstatic.com/media/20e363_03c628e9324e4d6eb2e737c37da6e0c7~mv2.jpg" 
                  alt="Program Highlight" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <span className="text-bone uppercase tracking-widest text-xs">View Memory</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
