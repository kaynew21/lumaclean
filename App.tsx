/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyLuma from './components/WhyLuma';
import BeforeAfter from './components/BeforeAfter';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import BookingDrawer from './components/BookingDrawer';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [quoteOnly, setQuoteOnly] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState('home-cleaning');

  const handleOpenBooking = (serviceId: string = 'home-cleaning', isQuote: boolean = false) => {
    setSelectedServiceId(serviceId);
    setQuoteOnly(isQuote);
    setBookingOpen(true);
  };

  const handleOpenGeneralQuote = () => {
    handleOpenBooking('home-cleaning', true);
  };

  const handleOpenGeneralBooking = () => {
    handleOpenBooking('home-cleaning', false);
  };

  return (
    <div className="bg-luma-bg font-sans text-luma-charcoal selection:bg-luma-olive selection:text-luma-bg antialiased">
      {/* Premium Top Navigation */}
      <Navbar
        onBookClick={handleOpenGeneralBooking}
        onQuoteClick={handleOpenGeneralQuote}
      />

      {/* Main Page Layout Sections */}
      <main>
        {/* 1. Hero */}
        <Hero
          onBookClick={handleOpenGeneralBooking}
          onQuoteClick={handleOpenGeneralQuote}
        />

        {/* 2. About philosophy split */}
        <About />

        {/* 3. Services list-based editorial grid */}
        <Services
          onServiceBook={(serviceId) => handleOpenBooking(serviceId, false)}
        />

        {/* 4. Why Luma stats layout */}
        <WhyLuma />

        {/* 5. Before & After comparison slider */}
        <BeforeAfter />

        {/* 6. Testimonials editorial reviews */}
        <Testimonials />

        {/* 7. Process three-step method */}
        <Process />

        {/* 8. FAQ modern accordion */}
        <FAQ />
      </main>

      {/* 9. Final CTA & 10. Footer */}
      <Footer
        onBookClick={handleOpenGeneralBooking}
        onQuoteClick={handleOpenGeneralQuote}
      />

      {/* Stateful Sidebar Concierge / Calculator Drawer */}
      <BookingDrawer
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialServiceId={selectedServiceId}
        isQuoteOnly={quoteOnly}
      />
    </div>
  );
}
