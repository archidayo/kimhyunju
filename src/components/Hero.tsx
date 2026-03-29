import React from "react";
import { motion } from "motion/react";
import { useSite } from "../context/SiteContext";
import { Sparkles, ArrowRight } from "lucide-react";
import { cn } from "../lib/utils";

const Hero: React.FC = () => {
  const { state } = useSite();
  const { content } = state;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Immersive Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[120px]" />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-purple-300 text-xs font-bold uppercase tracking-[0.2em] mb-8">
              <Sparkles size={14} className="animate-spin-slow" />
              Imagination Store Open
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
              {content.heroTitle.split(" ").map((word, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.8, ease: "circOut" }}
                    className={cn("block", i >= 2 ? "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500" : "")}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <p className="text-xl text-zinc-400 max-w-lg mb-12 leading-relaxed font-medium">
              {content.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-black font-black rounded-full flex items-center gap-3 group transition-all"
              >
                상상력 쇼핑하기 <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <div className="flex -space-x-4 items-center">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-black bg-zinc-800 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
                <div className="pl-8 text-sm font-bold text-zinc-500">
                  +1,200명이 상상 중
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 w-full aspect-square rounded-[60px] overflow-hidden border border-white/10 shadow-2xl shadow-purple-500/20">
              <img 
                src="https://picsum.photos/seed/imagination/1000/1000" 
                alt="Imagination" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/40 to-transparent mix-blend-overlay" />
            </div>
            
            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl z-20"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                  <Sparkles size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase">New Idea</p>
                  <p className="font-bold">상상력이 입고되었습니다</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
