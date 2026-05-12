/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Features } from "./components/sections/Features";
import { Platforms } from "./components/sections/Platforms";
import { Courses } from "./components/sections/Courses";
import { Pricing } from "./components/sections/Pricing";
import { BookingForm } from "./components/sections/BookingForm";
import { Testimonials } from "./components/sections/Testimonials";
import { FAQ } from "./components/sections/FAQ";
import { Contact } from "./components/sections/Contact";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Platforms />
        <Courses />
        <Pricing />
        <Testimonials />
        <BookingForm />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Toaster position="top-center" />
      
      {/* Floating CTA */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-3">
        <a 
          href="https://wa.me/817085834361" 
          target="_blank" 
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform"
        >
          <img src="https://www.vectorlogo.zone/logos/whatsapp/whatsapp-tile.svg" className="w-8 h-8" alt="WhatsApp" />
        </a>
        <a 
          href="#booking" 
          className="w-14 h-14 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform font-bold text-xs uppercase"
        >
          Trial
        </a>
      </div>
    </div>
  );
}

