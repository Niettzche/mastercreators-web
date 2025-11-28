import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
         // Navbar logic
    }, []);

    const getLink = (hash) => {
        return isHome ? hash : `/${hash}`;
    };

    return (
        <nav className="fixed w-full z-50 top-0 border-b border-border bg-void/90 backdrop-blur-md transition-transform duration-500" id="nav">
            <div className="px-6 md:px-12 h-20 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-3 h-3 bg-neon rotate-45 group-hover:rotate-90 transition-transform duration-300"></div>
                    <span className="font-mono text-xs tracking-[0.2em] group-hover:text-neon transition-colors">MASTER_CREATORS</span>
                </Link>
                
                <div className="hidden md:flex gap-12">
                    <a href={getLink('#services')} className="font-mono text-[10px] uppercase tracking-widest hover:text-neon transition-colors">[01] System_Architecture</a>
                    <a href={getLink('#philosophy')} className="font-mono text-[10px] uppercase tracking-widest hover:text-neon transition-colors">[02] Protocol</a>
                    <Link to="/demo" className="font-mono text-[10px] uppercase tracking-widest hover:text-neon transition-colors text-neon">[03] Live_Demo</Link>
                </div>

                <a href={getLink('#contact')} className="bg-white text-black px-6 py-3 font-mono text-xs font-bold uppercase hover:bg-neon hover:tracking-widest transition-all duration-300" style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}>
                    Agendar_Sesión
                </a>
            </div>
        </nav>
    );
}