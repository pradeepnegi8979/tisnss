/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-bone py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-serif">The Indian School of Natural Spiritual Sciences</h3>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              An online school of natural sciences is a modern adaptation of the ancient Gurukul system, 
              where we incorporate the ancient teachings and practices with the latest research.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-display uppercase tracking-widest text-xs text-accent">Navigation</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><NavLink to="/" className="hover:text-accent transition-colors">Home</NavLink></li>
                <li><NavLink to="/our-school" className="hover:text-accent transition-colors">Our School</NavLink></li>
                <li><NavLink to="/our-programs" className="hover:text-accent transition-colors">Our Programs</NavLink></li>
              </ul>
            </div>
            <div className="space-y-4 pt-8">
              <ul className="space-y-2 text-sm text-white/70">
                <li><NavLink to="/publication" className="hover:text-accent transition-colors">Publication</NavLink></li>
                <li><NavLink to="/events" className="hover:text-accent transition-colors">Events</NavLink></li>
                <li><NavLink to="/contact-us" className="hover:text-accent transition-colors">Contact Us</NavLink></li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-display uppercase tracking-widest text-xs text-accent">Contact</h4>
            <div className="space-y-2 text-sm text-white/70">
              <p>connect@theindianschoolofnaturalspiritualsciences.com</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white/40">
          <p>©2025 The Indian School of Natural Spiritual Sciences</p>
          <p className="mt-4 md:mt-0">Ancient Wisdom for the Global Citizen</p>
        </div>
      </div>
    </footer>
  );
}
