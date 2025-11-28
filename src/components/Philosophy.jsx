import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray(".counter").forEach(counter => {
                const target = counter.getAttribute("data-target");
                gsap.to(counter, {
                    innerText: target,
                    duration: 2, 
                    snap: { innerText: 1 },
                    scrollTrigger: { 
                        trigger: counter, 
                        start: "top 85%" 
                    },
                    onUpdate: function() { 
                        if(target.includes("k")) this.targets()[0].innerText += "k"; 
                    }
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="philosophy" className="py-24 border-t border-border bg-surface">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 px-6 md:px-12 items-center">
                <div>
                    <h2 className="font-display text-4xl md:text-6xl font-bold leading-none mb-8">
                        Honestidad <br/>
                        <span className="text-neon">Radical.</span>
                    </h2>
                    <p className="font-mono text-sm text-gray-400 mb-8 leading-relaxed">
                        &gt; No somos una consultora tradicional (No PDFs).<br/>
                        &gt; No somos una fábrica de software (No "Yes-men").<br/>
                        &gt; Si algo no funciona, te lo decimos.
                    </p>
                    <div className="grid grid-cols-2 gap-4 border-t border-border pt-8">
                        <div>
                            <span className="font-display text-5xl md:text-6xl font-bold text-white counter" data-target="40">0</span>
                            <span className="font-mono text-xs text-neon block mt-1">% REDUCCIÓN DE TIEMPO</span>
                        </div>
                        <div>
                            <span className="font-display text-5xl md:text-6xl font-bold text-white counter" data-target="8">0</span>
                            <span className="font-mono text-xs text-neon block mt-1">SEMANAS A MVP</span>
                        </div>
                    </div>
                </div>
                <div className="relative h-[400px] bg-void border border-border p-8 flex items-center justify-center overflow-hidden group">
                    <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
                    <div className="text-center relative z-10">
                        <span className="font-mono text-xs text-gray-500 mb-2 block">STATUS:</span>
                        <h3 className="font-display text-4xl font-bold text-white">Operational<br/>Clarity</h3>
                    </div>
                    <div className="absolute w-64 h-64 rounded-full border border-neon/20 group-hover:scale-150 transition-transform duration-1000 ease-out"></div>
                    <div className="absolute w-48 h-48 rounded-full border border-white/10 group-hover:scale-125 transition-transform duration-1000 delay-100 ease-out"></div>
                </div>
            </div>
        </section>
    );
}