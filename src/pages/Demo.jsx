import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, ArrowRight, Sparkles } from 'lucide-react';
// Navbar is now provided by Layout, so no import needed here.

const Demo = () => {
  const [step, setStep] = useState('input'); // input | chat | voice
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    setStep('chat');
    setMessages([{ role: 'user', text: inputValue }]);
    
    // Simulate AI Response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: 'Bienvenido 👋, Gracias por comunicarte con nosotros. Un asesor te atenderá en breve para ayudarte a encontrar tu próximo vehículo.' 
      }]);
    }, 2000);
  };

  const startVoice = () => {
    setStep('voice');
  };

  // Elegant cubic bezier for smooth, premium feel
  const elegantEase = [0.22, 1, 0.36, 1];

  return (
    // The main div no longer needs full background setup, Layout handles it.
    // It also doesn't need min-h-screen, as main will take full height within layout.
    <div className="text-white selection:bg-neon selection:text-white font-sans relative">
      
      {/* Background is now handled by the Layout component */}
      {/* Navbar is now handled by the Layout component */}

      <main className="relative z-10 w-full min-h-[calc(100vh-theme(spacing.20))] flex flex-col items-center justify-center px-6 pt-20"> {/* pt-20 for navbar height */}
        <AnimatePresence mode="wait">
          
          {/* === STATE: INPUT === */}
          {step === 'input' && (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ 
                opacity: 0, 
                y: -50, 
                filter: 'blur(15px)', 
                transition: { duration: 0.8, ease: elegantEase } 
              }}
              transition={{ duration: 1, ease: elegantEase }}
              className="w-full max-w-4xl text-center perspective-1000"
            >
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 1, ease: elegantEase }}
                className="font-display font-bold text-6xl md:text-8xl mb-16 leading-[0.85] tracking-tighter"
              >
                DESCRIBE TU <br />
                <span className="relative inline-block mt-2">
                   <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-neon via-purple-400 to-cyan animate-gradient-x bg-[length:200%_200%]">
                     VISIÓN
                   </span>
                   <motion.span 
                      className="absolute inset-0 bg-neon/30 blur-[40px]"
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 4, repeat: Infinity }}
                   />
                </span>
              </motion.h1>
              
              <form onSubmit={handleSubmit} className="relative group max-w-2xl mx-auto">
                <motion.div
                   className="absolute -inset-1 bg-gradient-to-r from-transparent via-neon/40 to-transparent blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-1000"
                />
                
                <div className="relative overflow-hidden">
                  <input
                    type="text"
                    autoFocus
                    placeholder="Ej: Plataforma de ventas automatizada..."
                    className="relative z-10 w-full bg-transparent border-b border-white/10 py-8 text-2xl md:text-4xl text-center focus:outline-none focus:border-neon/0 transition-all duration-500 placeholder:text-white/10 font-light font-display text-white/90"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                  {/* Animated Underline */}
                  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10">
                    <div className="absolute inset-0 bg-gradient-to-r from-neon to-cyan opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 w-full h-full" />
                  </div>
                </div>

                <motion.button 
                  type="submit"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.1, color: '#E000FF', textShadow: "0 0 8px rgb(224,0,255)" }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 transition-all z-20"
                >
                  <ArrowRight className="w-8 h-8" />
                </motion.button>
              </form>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="mt-12 flex items-center justify-center gap-4"
              >
                 <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-white/20" />
                 <p className="font-mono text-[10px] text-white/30 tracking-[0.3em] uppercase">
                    Press Enter to Initialize
                 </p>
                 <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-white/20" />
              </motion.div>
            </motion.div>
          )}

          {/* === STATE: CHAT === */}
          {step === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, filter: 'blur(20px)' }}
              transition={{ duration: 0.8, ease: elegantEase }}
              className="w-full max-w-3xl h-[65vh] flex flex-col relative z-20"
            >
              <div className="flex-1 bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 flex flex-col overflow-hidden shadow-[0_20px_100px_rgba(0,0,0,0.6)] relative">
                {/* Subtle gradient overlay on card */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                {/* Header */}
                <div className="h-20 border-b border-white/5 flex items-center px-8 justify-between bg-white/5 relative z-10">
                   <div className="flex items-center gap-4">
                      <div className="relative flex items-center justify-center w-8 h-8">
                        <div className="absolute inset-0 bg-neon rounded-full opacity-20 animate-ping" />
                        <div className="w-2 h-2 bg-neon rounded-full relative z-10 shadow-[0_0_10px_#E000FF]" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm tracking-wide">CORE_INTELLIGENCE</h3>
                        <p className="font-mono text-[9px] text-white/40 tracking-widest">V.2.5 CONNECTED</p>
                      </div>
                   </div>
                   <div className="w-px h-8 bg-white/10 mx-4" />
                   <Sparkles className="w-4 h-4 text-white/20" />
                </div>

                {/* Message Area */}
                <div className="flex-1 p-8 space-y-8 overflow-y-auto relative z-10 custom-scrollbar">
                  {messages.map((msg, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20, x: msg.role === 'user' ? 20 : -20 }}
                      animate={{ opacity: 1, y: 0, x: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`max-w-[85%] p-8 rounded-2xl backdrop-blur-md border transition-all duration-500 hover:border-opacity-50 ${
                        msg.role === 'user' 
                        ? 'border-white/20 bg-white/10 text-white shadow-lg' 
                        : 'border-neon/40 bg-gradient-to-br from-neon/10 to-purple-900/20 shadow-[0_0_40px_rgba(224,0,255,0.1)]'
                      }`}>
                        <p className="font-display text-lg md:text-xl leading-relaxed font-light">
                          {msg.text}
                        </p>
                      </div>
                      <span className="mt-3 font-mono text-[9px] text-white/20 uppercase tracking-widest px-2">
                        {msg.role === 'user' ? '01 // You' : '02 // System'}
                      </span>
                    </motion.div>
                  ))}
                  
                  {isTyping && (
                     <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        className="flex gap-1 pl-6 items-center h-8"
                     >
                        <span className="font-mono text-xs text-neon mr-3 animate-pulse">ANALYZING</span>
                        {[0, 1, 2].map(i => (
                           <motion.div
                              key={i}
                              className="w-1 h-1 bg-neon rounded-full"
                              animate={{ opacity: [0.2, 1, 0.2] }}
                              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                           />
                        ))}
                     </motion.div>
                  )}
                </div>

                {/* Actions */}
                {!isTyping && messages.length > 1 && (
                   <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-8 border-t border-white/5 bg-black/40 relative z-10"
                   >
                      <button 
                        onClick={startVoice}
                        className="w-full group relative overflow-hidden border border-white/10 rounded-xl py-6 transition-all duration-500 hover:border-neon hover:shadow-[0_0_40px_rgba(224,0,255,0.2)]"
                      >
                         <div className="absolute inset-0 bg-gradient-to-r from-neon/20 via-purple-900/20 to-neon/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                         <div className="relative z-10 flex items-center justify-center gap-4">
                            <Mic className="w-5 h-5 text-neon group-hover:scale-125 transition-transform duration-300" />
                            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">Simular llamada de voz</span>
                         </div>
                      </button>
                   </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* === STATE: VOICE === */}
          {step === 'voice' && (
            <motion.div
              key="voice"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center justify-center text-center w-full"
            >
               <div className="relative mb-20 scale-125">
                  {/* Central Core */}
                  <motion.div 
                    className="w-32 h-32 rounded-full bg-black border border-white/10 flex items-center justify-center relative z-20 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
                  >
                     <div className="absolute inset-1 rounded-full border border-neon/30" />
                     <Mic className="w-12 h-12 text-white" />
                  </motion.div>

                  {/* Orbital Rings - Complex Geometry */}
                  <motion.div 
                     className="absolute -inset-8 border border-white/5 rounded-full"
                     animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                     transition={{ rotate: { duration: 30, ease: "linear", repeat: Infinity }, scale: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
                  />
                  <motion.div 
                     className="absolute -inset-16 border border-dashed border-white/10 rounded-full opacity-30"
                     animate={{ rotate: -360 }}
                     transition={{ duration: 40, ease: "linear", repeat: Infinity }}
                  />
                  
                  {/* Spectral Waves */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 rounded-full border border-neon/20"
                      animate={{ 
                         scale: [1, 3], 
                         opacity: [0.5, 0],
                         borderWidth: ["1px", "0px"]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        delay: i * 1, 
                        ease: "easeOut" 
                      }}
                    />
                  ))}
               </div>

               <div className="space-y-6 max-w-2xl relative z-20">
                  <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.5 }}
                     className="flex items-center justify-center gap-3"
                  >
                     <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_red]" />
                     <span className="font-mono text-xs text-red-400 tracking-[0.2em]">REC_MODE</span>
                  </motion.div>
                  
                  <motion.p 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     transition={{ delay: 0.8 }}
                     className="font-display text-4xl md:text-5xl text-white font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40"
                  >
                     "Explícame la arquitectura de agentes..."
                  </motion.p>
               </div>
               
               {/* Maximalist Visualizer */}
               <div className="absolute bottom-0 left-0 w-full h-[30vh] flex items-end justify-between px-4 opacity-30 pointer-events-none">
                  {[...Array(40)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-full mx-[2px] bg-neon rounded-t-full"
                      animate={{ 
                         height: ["5%", `${Math.random() * 60 + 10}%`, "5%"],
                         opacity: [0.2, 0.8, 0.2]
                      }}
                      transition={{ 
                        duration: 0.8 + Math.random(), 
                        repeat: Infinity, 
                        ease: "easeInOut"
                      }}
                    />
                  ))}
               </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default Demo;
