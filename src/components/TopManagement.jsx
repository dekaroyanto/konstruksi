"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState, useRef } from "react";
import { FaLinkedin, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const TopManagement = () => {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const management = [
    {
      name: "Ir. Budi Santoso, M.T.",
      position: "Direktur Utama",
      education: "S2 Teknik Sipil - ITB",
      experience: "20+ tahun pengalaman proyek infrastruktur nasional",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a",
    },
    {
      name: "Dr. Siti Rahmawati, S.T., M.Arch",
      position: "Direktur Teknik",
      education: "Doktor Arsitektur - UGM",
      experience: "15+ tahun pengalaman desain konstruksi modern",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
    },
    {
      name: "Hendra Wijaya, S.E., M.M.",
      position: "Direktur Keuangan",
      education: "S2 Manajemen Keuangan - UI",
      experience: "18+ tahun pengalaman manajemen korporat",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
    },
  ];

  const handleScroll = () => {
    if (!scrollRef.current) return;

    const scrollLeft = scrollRef.current.scrollLeft;
    const cardWidth = scrollRef.current.offsetWidth;

    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(index);
  };

  if (!mounted) return null;

  const Card = ({ person, index }) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all"
    >
      <div className="relative h-80 overflow-hidden">
        <img
          src={`${person.image}?auto=format&fit=crop&w=800&q=80`}
          alt={person.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      <div className="p-7">
        <h3 className="text-xl font-semibold text-slate-900 mb-1">
          {person.name}
        </h3>

        <p className="text-blue-600 font-medium mb-4">{person.position}</p>

        <div className="space-y-2 text-sm text-slate-600">
          <p>{person.education}</p>
          <p>{person.experience}</p>
        </div>

        <div className="flex gap-4 pt-5 mt-5 border-t border-slate-100">
          {[FaLinkedin, FaEnvelope, FaPhoneAlt].map((Icon, i) => (
            <div
              key={i}
              className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center hover:bg-blue-50 transition cursor-pointer"
            >
              <Icon className="text-slate-500 hover:text-blue-600" />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="manajemen" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-blue-600 uppercase tracking-widest text-sm font-medium">
            Leadership
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-5">
            Top Management
          </h2>

          <p className="text-slate-600 text-lg">
            Dipimpin oleh profesional berpengalaman dengan visi strategis.
          </p>
        </motion.div>

        {/* MOBILE */}
        <div className="md:hidden">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          >
            {management.map((person, index) => (
              <div key={index} className="w-full shrink-0 snap-center px-1">
                <Card person={person} index={index} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-6">
            {management.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "w-8 bg-blue-600" : "w-2 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* DESKTOP */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {management.map((person, index) => (
            <Card key={index} person={person} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopManagement;
