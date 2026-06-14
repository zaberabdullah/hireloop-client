"use client";

import { Card } from "@heroui/react";
import { Briefcase, Factory, Persons, StarFill } from "@gravity-ui/icons";
import { motion } from "motion/react";

export default function StatsSection() {
  const stats = [
    { icon: Briefcase, value: "50K", label: "Active Jobs" },
    { icon: Factory, value: "12K", label: "Companies" },
    { icon: Persons, value: "2M", label: "Job Seekers" },
    { icon: StarFill, value: "97%", label: "Satisfaction Rate" },
  ];

  return (
    <section className="relative overflow-hidden bg-black pt-16 pb-24 lg:pt-40">
      
      {/* গ্লোব ইমেজ ব্যাকগ্রাউন্ড হিসেবে সেট করা */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90" 
        style={{ 
          backgroundImage: "url('/images/globe.png')",
        }} 
      />

      {/* গ্লো ইফেক্ট */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.35),transparent_60%)]" />
      
      {/* ডার্ক ওভারলে */}
      <div className="absolute inset-0 z-0 bg-black/50" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight text-white ">
            Assisting over 15,000 job seekers
            <br />
            find their dream positions.
          </h2>
          <motion.p animate={{ opacity: [0, 1] }} transition={{ duration: 3 }} whileHover={{ rotate: 360 }} className="mt-4 text-lg text-white /70  tracking-wide">
            Remote Jobs
          </motion.p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border border-white/10 bg-black/40 backdrop-blur-xl shadow-none">
                <div className="p-6 md:p-8">
                  <div className="mb-8 h-5 w-5 text-white/70">
                    <Icon />
                  </div>
                  <h3 className="text-4xl font-bold text-white md:text-5xl">{stat.value}</h3>
                  <p className="mt-3 text-sm text-white/70">{stat.label}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}