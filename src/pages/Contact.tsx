/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Mail, Send, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-20">
      <section className="bg-bone py-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-12"
            >
              <h1 className="text-5xl md:text-7xl mb-8">Contact Us</h1>
              <p className="text-xl text-gray-500 font-light leading-relaxed max-w-lg">
                We are here to guide you on your journey. Reach out to us for any questions regarding our programs, publications, or spiritual retreats.
              </p>
              
              <div className="space-y-8 pt-12">
                <div className="flex gap-6 group">
                  <div className="w-12 h-12 bg-warm-gray rounded-full flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-bone transition-all">
                    <Mail size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</p>
                    <p className="text-lg text-primary">connect@theindianschoolofnaturalspiritualsciences.com</p>
                  </div>
                </div>

                <div className="flex gap-6 group">
                  <div className="w-12 h-12 bg-warm-gray rounded-full flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-bone transition-all">
                    <MapPin size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Global Presence</p>
                    <p className="text-lg text-primary italic font-serif">India, Global Online Reach</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-12 md:p-16 shadow-2xl relative"
            >
              <h2 className="text-3xl mb-12">Get in Touch</h2>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">First Name</label>
                    <input type="text" className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Last Name</label>
                    <input type="text" className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent transition-all" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Email Address</label>
                  <input type="email" className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent transition-all" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">How can we help?</label>
                  <textarea rows={4} className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-accent transition-all resize-none" />
                </div>

                <div className="pt-6">
                  <button type="submit" className="w-full bg-primary text-bone py-5 uppercase tracking-[0.3em] font-bold text-xs flex items-center justify-center gap-3 hover:bg-secondary transition-all">
                    Send Message <Send size={16} />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder or Visual Accent */}
      <section className="h-[400px] bg-warm-gray grayscale opacity-50 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://static.wixstatic.com/media/20e363_03c628e9324e4d6eb2e737c37da6e0c7~mv2.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <p className="text-accent uppercase tracking-[0.5em] text-xs font-display">TISNSS Global Center</p>
          <h3 className="text-2xl mt-4 font-serif">Connecting Ancient Traditions with Global Citizens</h3>
        </div>
      </section>
    </div>
  );
}
