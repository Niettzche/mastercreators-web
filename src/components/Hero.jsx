import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const heroRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 2.4 }); // Wait for preloader

            tl.from("#hero-line", { scaleY: 0, duration: 0.8, ease: "power3.out" })
              .to(".reveal-inner", { y: "0%", duration: 1, ease: "power4.out", stagger: 0.1 }, "-=0.4")
              .to(".hero-el", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.1 }, "-=0.6");

            // Parallax for IMPACT text
            gsap.to(".parallax", {
                y: (i, target) => -100 * target.dataset.speed,
                ease: "none",
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className="relative min-h-screen pt-32 px-6 md:px-12 flex flex-col justify-center z-10 overflow-hidden">
            <div className="absolute right-0 top-1/3 opacity-[0.03] font-display font-bold text-[15vw] leading-none text-white pointer-events-none select-none parallax" data-speed="0.2">
                IMPACT
            </div>

            <div className="max-w-6xl border-l border-border pl-6 md:pl-12 relative">
                <div className="absolute -left-[1px] top-0 w-[2px] h-[100px] bg-neon origin-top transform scale-y-0" id="hero-line"></div>

                <span className="font-mono text-neon text-xs mb-6 block tracking-widest hero-el opacity-0 translate-y-4">/// INNOVATION_STUDIO_2025</span>
                
                <h1 className="font-display font-bold text-6xl md:text-[9vw] leading-[0.85] tracking-tighter text-white mb-8 uppercase">
                    <span className="reveal-text"><span className="reveal-inner">Chaos</span></span>
                    <span className="reveal-text"><span className="reveal-inner text-transparent bg-clip-text bg-gradient-to-r from-neon to-purple-900">Into Order</span></span>
                </h1>

                <p className="font-mono text-sm text-gray-400 max-w-xl leading-relaxed mb-12 hero-el opacity-0 translate-y-4">
                    Transformamos procesos manuales y repetitivos en sistemas inteligentes.
                    <br/><br/>
                    <span className="text-white">&gt; No PDFs vacíos.</span> <span className="text-white">&gt; No Tecnicismos.</span> <span className="text-neon">&gt; Solo Impacto Real.</span>
                </p>
                
                <div className="flex gap-6 hero-el opacity-0 translate-y-4">
                    <a href="#contact" className="border border-white/20 hover:border-neon px-8 py-4 font-display font-bold text-lg uppercase transition-all hover:bg-neon hover:text-black group relative overflow-hidden">
                        <span className="relative z-10">Start Transformation</span>
                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    </a>
                </div>
            </div>
        </section>
    );
}