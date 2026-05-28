"use client";

import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { FaCheckCircle } from "react-icons/fa";
import { useEffect, useState } from "react";

const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="min-h-screen bg-slate-100 flex items-center justify-center">
        <h1 className="text-slate-800 text-4xl font-bold">Loading...</h1>
      </section>
    );
  }

  const stats = ["ISO 9001", "15+ Tahun", "100+ Proyek"];

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-100"
      id="beranda"
    >
      {/* Background */}
      <div className="absolute inset-0">
        {/* Image */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 brightness-95"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2070&q=80')",
          }}
        />

        {/* Overlay agar clean tapi gambar tetap terlihat */}
        <div className="absolute inset-0 bg-white/30" />

        {/* Gradient fokus untuk teks */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/25 to-transparent" />

        {/* Depth tambahan */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Glow modern */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-300/20 blur-[120px] rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-28 pb-16">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-slate-200 text-slate-700 text-sm font-medium mb-8 shadow-sm"
          >
            Excellence Since 2009
          </motion.div> */}

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight text-slate-900"
          >
            Membangun Masa Depan
            <span className="block bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Nusantara
            </span>
          </motion.h1>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
          >
            {/* Ke section proyek */}
            <a
              href="#proyek"
              className="group px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Lihat Proyek
              <HiArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>

            {/* Ke section kontak */}
            <a
              href="#kontak"
              className="px-8 py-4 rounded-2xl border border-slate-300 bg-white/80 hover:bg-white text-slate-800 font-semibold transition-all duration-300 shadow-sm text-center"
            >
              Konsultasi Gratis
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-14 grid grid-cols-3 gap-3 sm:gap-5 max-w-2xl mx-auto"
          >
            {stats.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center px-3 py-4 rounded-2xl bg-white/75 backdrop-blur-md border border-slate-200 shadow-sm"
              >
                <FaCheckCircle className="text-blue-600 w-5 h-5 mb-2" />
                <span className="text-slate-700 text-xs sm:text-sm font-medium text-center">
                  {item}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
