/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { TreePine } from 'lucide-react';

export default function Syllabus() {
  return (
    <div className="pt-20 min-h-screen flex items-center bg-bone pb-24">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex justify-center mb-12 text-primary">
            <TreePine size={80} strokeWidth={1} />
          </div>
          <h1 className="text-accent uppercase tracking-[0.5em] text-xs font-display mb-8">Our Syllabus Philosophy</h1>
          <h2 className="text-4xl md:text-7xl font-serif leading-tight text-primary italic">
            "TREE IS GOD & <br />ITS BRANCHES ARE RELIGION"
          </h2>
          <div className="mt-16 w-32 h-px bg-accent/30 mx-auto" />
          <p className="mt-12 text-gray-400 font-display text-[10px] uppercase tracking-[0.3em] max-w-sm mx-auto">
            Our curriculum is designed to explore the unified source of all spiritual traditions.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
