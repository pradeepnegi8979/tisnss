/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logo from "../images/logo.png";


const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Our School', path: '/our-school' },
  { name: 'Our Programs', path: '/our-programs' },
  { name: 'Our Syllabus', path: '/our-syllabus' },
  { name: 'Our Guest Speakers', path: '/guest-speakers' },
  { name: 'Publication', path: '/publication' },
  { name: 'Events', path: '/events' },
  { name: 'Contact Us', path: '/contact-us' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <NavLink to="/" className="flex gap-4 items-center">
          <div>
            <img src={logo} alt="TISNSS Logo" className="" style={{ width: '100px' }} />
          </div>
            <div className="flex flex-col">
            <span className="text-primary font-serif font-bold text-xl tracking-wide leading-tight">
            TISNSS
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-display text-secondary">
            Natural Spiritual Sciences
          </span>
           </div>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium transition-all duration-300 relative group ${
                  isActive ? 'text-primary' : 'text-gray-600 hover:text-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  <span className={`absolute bottom-0 left-4 right-4 h-0.5 bg-accent origin-left transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 opacity-50'}`} />
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-primary focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-bone border-b border-gray-100 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col py-6 px-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-lg font-serif transition-colors duration-300 ${
                      isActive ? 'text-accent' : 'text-primary'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
