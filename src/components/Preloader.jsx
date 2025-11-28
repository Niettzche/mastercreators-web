import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Preloader({ onComplete }) {
    const preloaderRef = useRef(null);
    const loaderBarRef = useRef(null);
    const percentRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                if (onComplete) onComplete();
            }
        });

        tl.to(loaderBarRef.current, {
            width: "100%",
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: function () {
                let prog = Math.round(this.progress() * 100);
                if (percentRef.current) {
                    percentRef.current.innerText = prog + "%";
                }
            }
        })
        .to(preloaderRef.current, {
            y: "-100%",
            duration: 0.8,
            ease: "expo.inOut",
            delay: 0.2
        });

        return () => {
            tl.kill();
        };
    }, [onComplete]);

    return (
        <div ref={preloaderRef} id="preloader" className="fixed inset-0 bg-black z-[999] flex items-center justify-center">
            <div className="font-mono text-xs md:text-sm text-neon w-64">
                <div className="flex justify-between mb-2">
                    <span>INITIALIZING KERNEL...</span>
                    <span ref={percentRef} id="loader-percent">0%</span>
                </div>
                <div className="w-full h-1 bg-gray-900 rounded overflow-hidden">
                    <div ref={loaderBarRef} id="loader-bar" className="h-full bg-neon w-0"></div>
                </div>
                <div className="mt-2 text-gray-500 text-[10px] tracking-widest">LOADING ASSETS // MASTER_CREATORS_V1.0</div>
            </div>
        </div>
    );
}