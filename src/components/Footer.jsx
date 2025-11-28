export default function Footer() {
    return (
        <footer id="contact" className="py-32 bg-void relative overflow-hidden border-t border-border">
            <div className="marquee whitespace-nowrap overflow-hidden absolute top-10 opacity-5 pointer-events-none">
                <span className="font-display text-[12vw] font-bold text-white mx-8">MASTER CREATORS</span>
                <span className="font-display text-[12vw] font-bold text-white mx-8">MASTER CREATORS</span>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 text-center mt-20">
                <h2 className="font-display text-5xl md:text-6xl font-bold mb-8 uppercase">Ready to<br/>Deploy?</h2>
                <p className="font-mono text-gray-400 mb-12">Sin compromiso. Solo estrategia pura.</p>
                
                <form className="border border-border bg-surface/50 p-2 backdrop-blur-sm max-w-md mx-auto relative group" onSubmit={(e) => e.preventDefault()}>
                    <div className="absolute -inset-1 bg-gradient-to-r from-neon to-purple-600 opacity-20 group-hover:opacity-50 blur transition-opacity"></div>
                    <div className="relative bg-void p-6">
                        <input type="email" placeholder="CORREO_CORPORATIVO" className="w-full bg-transparent text-white font-mono text-sm p-4 border-b border-border focus:border-neon outline-none placeholder-gray-700 mb-4" />
                        <button className="w-full bg-white text-black font-mono font-bold uppercase py-4 hover:bg-neon transition-colors tracking-widest">
                            Initiate_Protocol
                        </button>
                    </div>
                </form>
                
                <div className="flex justify-center gap-8 mt-12 font-mono text-[10px] text-gray-600 uppercase">
                    <span>© 2025 Master Creators</span>
                    <span>System: Optimal</span>
                    <span>Loc: Mexico</span>
                </div>
            </div>
        </footer>
    );
}