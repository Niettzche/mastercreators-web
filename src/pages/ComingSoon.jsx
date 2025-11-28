import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const ComingSoon = () => {
  return (
    <div className="relative min-h-[calc(100vh-theme(spacing.20))] flex flex-col items-center justify-center overflow-hidden px-6 pt-20">
      
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon/20 rounded-full blur-[120px] opacity-20 animate-pulse" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center"
      >
        <div className="mb-8 flex justify-center">
           <div className="relative">
              <div className="absolute inset-0 bg-neon blur-xl opacity-50" />
              <span className="relative z-10 font-mono text-neon text-sm tracking-[0.5em] uppercase border border-neon/30 px-4 py-1 rounded-full bg-black/50 backdrop-blur-md">
                Under Construction
              </span>
           </div>
        </div>

        <h1 className="font-display font-bold text-6xl md:text-9xl mb-6 leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40">
          COMING
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon via-purple-500 to-cyan animate-gradient-x">
            SOON
          </span>
        </h1>

        <p className="font-light text-white/60 max-w-xl mx-auto text-lg md:text-xl mb-12 leading-relaxed">
          Estamos preparando una experiencia revolucionaria. 
          <br />
          El futuro de la automatización está cargando...
        </p>

        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-white/5 border border-white/10 hover:border-neon/50 rounded-none overflow-hidden transition-all duration-300"
          >
            <div className="absolute inset-0 bg-neon/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <div className="relative flex items-center gap-3">
              <ArrowLeft className="w-4 h-4 text-neon group-hover:-translate-x-1 transition-transform duration-300" />
              <span className="font-mono text-xs font-bold tracking-widest uppercase text-white">
                Return_Home
              </span>
            </div>
          </motion.button>
        </Link>
      </motion.div>

      {/* Footer-like Decoration */}
      <div className="absolute bottom-12 left-0 w-full px-12 flex justify-between items-end pointer-events-none opacity-30">
         <div className="flex flex-col gap-2">
            <div className="w-px h-12 bg-white/50" />
            <span className="font-mono text-[10px] tracking-widest">SYS_LOCKED</span>
         </div>
         <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
               <div key={i} className={`w-1 h-1 rounded-full ${i === 4 ? 'bg-neon animate-ping' : 'bg-white/20'}`} />
            ))}
         </div>
      </div>
    </div>
  );
};

export default ComingSoon;
