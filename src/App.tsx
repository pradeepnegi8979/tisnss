/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import School from './pages/School';
import Programs from './pages/Programs';
import Syllabus from './pages/Syllabus';
import Speakers from './pages/Speakers';
import Publication from './pages/Publication';
import Events from './pages/Events';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="our-school" element={<School />} />
          <Route path="our-programs" element={<Programs />} />
          <Route path="our-syllabus" element={<Syllabus />} />
          <Route path="guest-speakers" element={<Speakers />} />
          <Route path="publication" element={<Publication />} />
          <Route path="events" element={<Events />} />
          <Route path="contact-us" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
