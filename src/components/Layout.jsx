import { useState } from 'react';
import SmoothScroll from './SmoothScroll';
import Preloader from './Preloader';
import ParticleCanvas from './ParticleCanvas';
import Navbar from './Navbar';
import Footer from './Footer'; // Assuming Footer should also be part of the layout

export default function Layout({ children }) {
  const [loading, setLoading] = useState(true);

  return (
    <SmoothScroll>
      <Preloader onComplete={() => setLoading(false)} />
      
      {/* These elements are shared across pages using this layout */}
      <div className="noise"></div>
      <ParticleCanvas />
      <div className="fixed inset-0 bg-grid-pattern bg-[length:40px_40px] z-0 pointer-events-none opacity-20" id="bg-grid"></div>

      <Navbar />
      
      {/* The actual page content will be rendered here */}
      {children} 

      <Footer />
    </SmoothScroll>
  );
}