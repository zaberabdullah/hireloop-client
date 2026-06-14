"use client";

import { Input, Button } from "@heroui/react";
import { Magnifier, Pin, Briefcase } from "@gravity-ui/icons";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-full pt-60 pb-24 px-4 bg-black flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background World Glow - Figma style */}
      <div className="absolute top-20 w-[800px] h-[800px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-4xl text-center"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-400 mb-8 backdrop-blur-sm">
          <Briefcase width={14} />
          <span>50,000+ NEW JOBS THIS MONTH</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
          Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-sky-400">Dream Job</span> Today
        </h1>
        
        <p className="text-lg text-zinc-400 mb-12 max-w-xl mx-auto">
          HireLoop connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role — faster.
        </p>

        {/* The Exact Figma Search Box */}
        <div className="relative p-[1px] rounded-2xl bg-gradient-to-b from-blue-500/50 to-transparent shadow-[0_0_50px_-10px_rgba(99,102,241,0.3)]">
          <div className="bg-[#0f0f12] p-2 rounded-[15px] flex flex-col md:flex-row items-center gap-1">
            <div className="flex-1 w-full flex items-center px-4 py-3">
              <Magnifier className="text-zinc-500 mr-3" />
              <input className="bg-transparent border-none outline-none text-white w-full placeholder:text-zinc-600" placeholder="Job title, skill or company" />
            </div>
            
            <div className="w-full h-px md:w-px md:h-8 bg-white/10" />
            
            <div className="flex-1 w-full flex items-center px-4 py-3">
              <Pin className="text-zinc-500 mr-3" />
              <input className="bg-transparent border-none outline-none text-white w-full placeholder:text-zinc-600" placeholder="Location or Remote" />
            </div>
            
            <Button className="bg-violet-600 hover:bg-violet-500 text-white w-full md:w-14 h-12 rounded-[10px]">
              <Magnifier />
            </Button>
          </div>
        </div>

        {/* Trending Tags */}
        <div className="mt-8 flex justify-center items-center gap-4 text-sm text-zinc-500">
          <span>Trending Position:</span>
          <div className="flex gap-2">
            {["Product Designer", "AI Engineering", "Dev-ops Engineer"].map((tag) => (
              <button key={tag} className="px-4 py-1.5 rounded-full border border-white/5 bg-white/5 hover:bg-white/10 transition text-zinc-300">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}