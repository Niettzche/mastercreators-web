import { useEffect, useRef } from 'react';

export default function TheFriction() {
    const titleRef = useRef(null);

    useEffect(() => {
        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        const header = titleRef.current;
        let interval = null;

        const handleMouseOver = () => {
            let iteration = 0;
            const original = header.innerText; // Or data-value
            const dataValue = header.dataset.value;
            
            clearInterval(interval);
            
            interval = setInterval(() => {
                header.innerText = dataValue.split("").map((l, i) => {
                    if(i < iteration) return dataValue[i];
                    return letters[Math.floor(Math.random() * 36)];
                }).join("");
                
                if(iteration >= dataValue.length) clearInterval(interval);
                iteration += 1/3;
            }, 30);
        };

        header.addEventListener('mouseover', handleMouseOver);
        return () => {
            header.removeEventListener('mouseover', handleMouseOver);
            clearInterval(interval);
        };
    }, []);

    return (
        <section className="py-32 relative z-10 bg-surface/80 backdrop-blur-sm border-t border-border">
            <div className="px-6 md:px-12">
                <div className="flex items-end justify-between mb-16 border-b border-border pb-6">
                    <h2 ref={titleRef} className="font-display text-4xl md:text-6xl font-bold uppercase scramble-text cursor-pointer" data-value="The Friction">The Friction</h2>
                    <span className="font-mono text-xs text-gray-500 hidden md:block">[DIAGNOSTIC_LOG]</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-border">
                    <div className="card-tech p-12 border-r border-b border-border bg-void hover:bg-white/5 transition-colors group relative">
                        <div className="hud-corner tl"></div><div className="hud-corner tr"></div><div className="hud-corner bl"></div><div className="hud-corner br"></div>
                        <span className="font-mono text-xs text-neon mb-4 block">01 // ERR_MANUAL</span>
                        <h3 className="font-display text-3xl font-bold mb-4 text-white uppercase">Procesos<br/>Repetitivos</h3>
                        <p className="font-mono text-xs text-gray-400 leading-relaxed">
                            Tareas manuales que consumen horas. El trabajo mecánico debe ser eliminado por flujos automáticos 24/7.
                        </p>
                    </div>
                    <div className="card-tech p-12 border-r border-b border-border bg-void hover:bg-white/5 transition-colors group relative">
                        <div className="hud-corner tl"></div><div className="hud-corner tr"></div><div className="hud-corner bl"></div><div className="hud-corner br"></div>
                        <span className="font-mono text-xs text-neon mb-4 block">02 // ERR_CHAOS</span>
                        <h3 className="font-display text-3xl font-bold mb-4 text-white uppercase">Falta de<br/>Orden</h3>
                        <p className="font-mono text-xs text-gray-400 leading-relaxed">
                            Hacemos visible lo invisible. Documentación técnica y simplificación radical para claridad operativa total.
                        </p>
                    </div>
                    <div className="card-tech p-12 border-r border-b border-border bg-void hover:bg-white/5 transition-colors group relative">
                        <div className="hud-corner tl"></div><div className="hud-corner tr"></div><div className="hud-corner bl"></div><div className="hud-corner br"></div>
                        <span className="font-mono text-xs text-neon mb-4 block">03 // ERR_BLIND</span>
                        <h3 className="font-display text-3xl font-bold mb-4 text-white uppercase">Sin<br/>Datos</h3>
                        <p className="font-mono text-xs text-gray-400 leading-relaxed">
                            Intuición es riesgo. Implementamos dashboards en tiempo real para decisiones de alta precisión.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}