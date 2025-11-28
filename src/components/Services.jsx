import { useState, useEffect } from 'react';

export default function Services() {
    const [activeBlade, setActiveBlade] = useState(1); // Default to 2nd blade (index 1)

    // Auto-open Automation on load (handled by initial state 1)
    // The original script had a timeout, but initial state is cleaner in React.

    return (
        <section id="services" className="py-32 bg-void relative z-20 overflow-hidden border-t border-border">
            
            <div className="px-6 md:px-12 mb-12 flex flex-col md:flex-row items-end justify-between">
                <div>
                    <span className="font-mono text-neon text-xs tracking-[0.3em] block mb-4 blink">/// SYSTEM_ARCHITECTURE</span>
                    <h2 className="font-display text-5xl md:text-7xl font-bold uppercase leading-[0.85] text-white">
                        Core<br/>Modules
                    </h2>
                </div>
                <p className="font-mono text-xs md:text-sm text-gray-500 max-w-xs text-right mt-6 md:mt-0">
                    [SELECT_MODULE]<br/>
                    Desplegar especificaciones técnicas y protocolos de ejecución.
                </p>
            </div>

            <div className="h-[80vh] min-h-[600px] flex flex-col md:flex-row border-y border-border">
                
                {/* Blade 1: Innovation */}
                <div 
                    className={`blade flex-1 border-b md:border-b-0 md:border-r border-border bg-void hover:bg-white/[0.02] group relative flex flex-col md:flex-row ${activeBlade === 0 ? 'active' : ''}`}
                    onMouseEnter={() => setActiveBlade(0)}
                >
                    <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                    <div className="w-full md:w-24 p-6 md:p-0 md:py-8 flex md:flex-col justify-between items-center border-b md:border-b-0 md:border-r border-border z-10 bg-void/80 backdrop-blur-sm">
                        <span className="font-mono text-xs text-cyan-400">01</span>
                        <h3 className="font-display font-bold text-xl md:text-3xl md:-rotate-90 whitespace-nowrap tracking-widest text-white group-hover:text-cyan-400 transition-colors">INNOVATION</h3>
                        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
                    </div>
                    <div className="blade-content flex-1 p-8 md:p-16 flex flex-col justify-end relative z-10">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[length:20px_20px] opacity-20 pointer-events-none"></div>
                        <div className="max-w-2xl">
                            <div className="font-mono text-cyan-400 text-xs mb-4 tracking-widest">&gt; ESTRATEGIA</div>
                            <h4 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-none">Blueprint<br/>Operativo</h4>
                            <p className="font-mono text-sm text-gray-300 mb-8 leading-relaxed border-l-2 border-cyan-500/50 pl-4">
                                Analizamos procesos end-to-end. Identificamos cuellos de botella. Diseñamos el "to-be" de tu organización.
                            </p>
                            <a href="#contact" className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-cyan-400 hover:text-white transition-colors">[Inicializar] →</a>
                        </div>
                    </div>
                </div>

                {/* Blade 2: Automation */}
                <div 
                    className={`blade flex-1 border-b md:border-b-0 md:border-r border-border bg-void hover:bg-white/[0.02] group relative flex flex-col md:flex-row ${activeBlade === 1 ? 'active' : ''}`}
                    onMouseEnter={() => setActiveBlade(1)}
                >
                    <div className="absolute inset-0 bg-neon/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                    <div className="w-full md:w-24 p-6 md:p-0 md:py-8 flex md:flex-col justify-between items-center border-b md:border-b-0 md:border-r border-border z-10 bg-void/80 backdrop-blur-sm">
                        <span className="font-mono text-xs text-neon">02</span>
                        <h3 className="font-display font-bold text-xl md:text-3xl md:-rotate-90 whitespace-nowrap tracking-widest text-white group-hover:text-neon transition-colors">AUTOMATION</h3>
                        <div className="w-2 h-2 bg-neon rounded-full animate-pulse"></div>
                    </div>
                    <div className="blade-content flex-1 p-8 md:p-16 flex flex-col justify-end relative z-10">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(224,0,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(224,0,255,0.1)_1px,transparent_1px)] bg-[length:20px_20px] opacity-20 pointer-events-none"></div>
                        <div className="max-w-2xl">
                            <div className="font-mono text-neon text-xs mb-4 tracking-widest">&gt; EJECUCIÓN LOW-CODE</div>
                            <h4 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-none">Flujos<br/>Inteligentes</h4>
                            <p className="font-mono text-sm text-gray-300 mb-8 leading-relaxed border-l-2 border-neon/50 pl-4">
                                Eliminamos fricción manual. Integraciones entre sistemas y bots operativos que corren 24/7.
                            </p>
                            <a href="#contact" className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-neon hover:text-white transition-colors">[Configurar] →</a>
                        </div>
                    </div>
                </div>

                {/* Blade 3: Academy */}
                <div 
                    className={`blade flex-1 border-b md:border-b-0 md:border-r border-border bg-void hover:bg-white/[0.02] group relative flex flex-col md:flex-row ${activeBlade === 2 ? 'active' : ''}`}
                    onMouseEnter={() => setActiveBlade(2)}
                >
                    <div className="absolute inset-0 bg-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                    <div className="w-full md:w-24 p-6 md:p-0 md:py-8 flex md:flex-col justify-between items-center border-b md:border-b-0 md:border-r border-border z-10 bg-void/80 backdrop-blur-sm">
                        <span className="font-mono text-xs text-orange-500">03</span>
                        <h3 className="font-display font-bold text-xl md:text-3xl md:-rotate-90 whitespace-nowrap tracking-widest text-white group-hover:text-orange-500 transition-colors">ACADEMY</h3>
                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                    </div>
                    <div className="blade-content flex-1 p-8 md:p-16 flex flex-col justify-end relative z-10">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.1)_1px,transparent_1px)] bg-[length:20px_20px] opacity-20 pointer-events-none"></div>
                        <div className="max-w-2xl">
                            <div className="font-mono text-orange-500 text-xs mb-4 tracking-widest">&gt; ADOPCIÓN</div>
                            <h4 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-none">Cultura<br/>Digital</h4>
                            <p className="font-mono text-sm text-gray-300 mb-8 leading-relaxed border-l-2 border-orange-500/50 pl-4">
                                Workshops y entrenamiento para que tus equipos adopten IA y herramientas modernas sin resistencia.
                            </p>
                            <a href="#contact" className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-orange-500 hover:text-white transition-colors">[Ver Programa] →</a>
                        </div>
                    </div>
                </div>

                {/* Blade 4: AI Lab */}
                <div 
                    className={`blade flex-1 bg-void hover:bg-white/[0.02] group relative flex flex-col md:flex-row ${activeBlade === 3 ? 'active' : ''}`}
                    onMouseEnter={() => setActiveBlade(3)}
                >
                    <div className="absolute inset-0 bg-acid/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                    <div className="w-full md:w-24 p-6 md:p-0 md:py-8 flex md:flex-col justify-between items-center border-b md:border-b-0 md:border-r border-border z-10 bg-void/80 backdrop-blur-sm">
                        <span className="font-mono text-xs text-acid">04</span>
                        <h3 className="font-display font-bold text-xl md:text-3xl md:-rotate-90 whitespace-nowrap tracking-widest text-white group-hover:text-acid transition-colors">AI_LAB</h3>
                        <div className="w-2 h-2 bg-acid rounded-full animate-pulse"></div>
                    </div>
                    <div className="blade-content flex-1 p-8 md:p-16 flex flex-col justify-end relative z-10">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.1)_1px,transparent_1px)] bg-[length:20px_20px] opacity-20 pointer-events-none"></div>
                        <div className="max-w-2xl">
                            <div className="font-mono text-acid text-xs mb-4 tracking-widest">&gt; EXPERIMENTACIÓN</div>
                            <h4 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-none">Agentes<br/>Autónomos</h4>
                            <p className="font-mono text-sm text-gray-300 mb-8 leading-relaxed border-l-2 border-acid/50 pl-4">
                                Prototipado rápido. MVPs en semanas. Agentes virtuales que califican leads y resuelven tickets.
                            </p>
                            <a href="#contact" className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-acid hover:text-white transition-colors">[Lanzar] →</a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}