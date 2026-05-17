/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Calendar } from 'lucide-react';

const EVENTS = [
  { 
    title: 'Spiritual Retreat 2025', 
    date: 'August 15-22, 2025', 
    location: 'Rishikesh, India', 
    description: 'A transformative journey to the heart of the Himalayas, exploring ancient meditation practices.' 
  },
  { 
    title: 'Divine Mentorship Webinar', 
    date: 'Monthly Series', 
    location: 'Online', 
    description: 'Special sessions featuring our international guest speaker series on self-audit and isolation.' 
  },
];

export default function Events() {
  return (
    <div className="pt-20">
      <section className="bg-warm-gray py-32 border-b border-gray-100">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-5xl md:text-7xl mb-6">Upcoming Events</h1>
            <p className="text-accent uppercase tracking-widest text-sm font-display italic">Spiritual Journeys & Learning</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-bone">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-24">
            {EVENTS.map((event, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-12 group"
              >
                <div className="w-full md:w-1/2 aspect-[16/9] bg-warm-gray overflow-hidden">
                   <img 
                    src="https://static.wixstatic.com/media/nsplsh_313670494b5952614b4345~mv2_d_5210_3473_s_4_2.jpg" 
                    alt={event.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6">
                  <div className="flex flex-wrap gap-6 text-primary text-xs uppercase tracking-widest font-bold">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-accent" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <MapPin size={16} className="text-accent" />
                      {event.location}
                    </div>
                  </div>
                  <h3 className="text-3xl font-serif">{event.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {event.description}
                  </p>
                  <div className="pt-4">
                    <button className="text-primary font-bold text-xs uppercase tracking-[0.2em] border-b border-primary pb-2 hover:text-accent hover:border-accent transition-all">
                      More Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-3xl">Stay Notified</h2>
            <p className="text-gray-500 leading-relaxed">
              Subscribe to our newsletter to receive updates about new publications, upcoming webinars, and spiritual journeys to India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-grow bg-warm-gray border-b border-gray-200 py-4 px-6 focus:outline-none focus:border-accent transition-all"
              />
              <button className="bg-primary text-bone px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-secondary transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
