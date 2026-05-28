"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FaShieldAlt,
  FaTrophy,
  FaUsers,
  FaClock,
  FaPlay,
  FaTimes,
} from "react-icons/fa";
import { useEffect, useState } from "react";

const About = () => {
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const video = {
    title: "Profil Perusahaan PT. Bangun Nusantara",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=2070&q=80",
    description:
      "Lihat perjalanan, visi, dan komitmen kami dalam menghadirkan solusi konstruksi terbaik.",
  };

  const stats = [
    { icon: FaShieldAlt, value: "15+", label: "Tahun" },
    { icon: FaTrophy, value: "120+", label: "Proyek" },
    { icon: FaUsers, value: "500+", label: "Tim" },
    { icon: FaClock, value: "98%", label: "On Time" },
  ];

  const openVideo = () => {
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeVideo = () => {
    setIsModalOpen(false);
    document.body.style.overflow = "auto";
  };

  useEffect(() => {
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      <section
        id="tentang"
        className="py-24 bg-gradient-to-b from-white to-slate-50"
      >
        <div className="container mx-auto px-6 lg:px-12">
          {/* Heading */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-6">
              Membangun dengan
              <span className="block text-blue-600">Presisi & Integritas</span>
            </h2>

            <p className="text-slate-600 text-lg leading-relaxed">
              PT. Bangun Nusantara menghadirkan solusi konstruksi modern dengan
              standar kualitas tinggi, ketepatan waktu, dan komitmen penuh
              terhadap kepuasan klien.
            </p>
          </motion.div>

          {/* Content */}
          <div className="grid lg:grid-cols-2 gap-14 items-center mb-20">
            {/* Video Thumbnail */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="relative cursor-pointer group"
              onClick={openVideo}
            >
              <div className="absolute -inset-4 bg-blue-100 rounded-3xl blur-3xl opacity-40"></div>

              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 transition">
                    <FaPlay className="text-white text-2xl ml-1" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h3 className="text-3xl font-semibold text-slate-900 mb-6">
                Solusi Konstruksi Profesional
              </h3>

              <p className="text-slate-600 leading-relaxed mb-8">
                Dengan pengalaman lebih dari satu dekade, kami menghadirkan
                pendekatan konstruksi yang efisien, transparan, dan berorientasi
                pada hasil terbaik untuk setiap proyek.
              </p>

              <div className="space-y-4">
                {[
                  "Standar kualitas internasional",
                  "Ketepatan waktu pelaksanaan",
                  "Tim ahli berpengalaman",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-white rounded-2xl px-5 py-4 shadow-sm border border-slate-100"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/80 backdrop-blur-md border border-slate-100 rounded-3xl p-6 text-center shadow-sm hover:shadow-lg transition-all"
              >
                <stat.icon className="w-7 h-7 text-blue-600 mx-auto mb-4" />

                <div className="text-3xl font-bold text-slate-900 mb-1">
                  {stat.value}
                </div>

                <div className="text-slate-500 text-sm font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Video */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-3xl xl:max-w-4xl mx-auto"
          >
            <button
              onClick={closeVideo}
              className="absolute top-3 right-3 md:-top-14 md:right-0 z-50
              w-11 h-11 rounded-full
              bg-white/10 backdrop-blur-md
              border border-white/20
              flex items-center justify-center
              text-white hover:bg-blue-600
              transition-all duration-300"
            >
              <FaTimes className="w-5 h-5" />
            </button>

            <div className="relative aspect-video max-h-[70vh] overflow-hidden rounded-2xl shadow-2xl bg-black">
              <iframe
                src={video.url}
                title={video.title}
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="mt-5 text-white px-1">
              <h3 className="text-xl md:text-2xl font-semibold mb-2">
                {video.title}
              </h3>
              <p className="text-white/70 text-sm md:text-base">
                {video.description}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default About;
