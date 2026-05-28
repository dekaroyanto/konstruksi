"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FaHardHat,
  FaRulerCombined,
  FaTools,
  FaTruck,
  FaBuilding,
  FaLightbulb,
} from "react-icons/fa";

const Expertise = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const scrollRef = useRef(null);

  const expertises = [
    {
      icon: FaBuilding,
      title: "Konstruksi Bangunan",
      description: "Perumahan, apartemen, dan gedung komersial modern.",
    },
    {
      icon: FaRulerCombined,
      title: "Teknik Sipil",
      description: "Pembangunan jalan, jembatan, dan infrastruktur publik.",
    },
    {
      icon: FaHardHat,
      title: "Manajemen Proyek",
      description: "Eksekusi presisi dengan kontrol penuh.",
    },
    {
      icon: FaTools,
      title: "Renovasi",
      description: "Transformasi bangunan secara efisien.",
    },
    {
      icon: FaTruck,
      title: "Logistik Material",
      description: "Distribusi material cepat dan terukur.",
    },
    {
      icon: FaLightbulb,
      title: "Konsultasi",
      description: "Perencanaan teknis berbasis solusi.",
    },
  ];

  const duplicatedExpertises = [...expertises, ...expertises, ...expertises];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const singleSetWidth = container.scrollWidth / 3;

      if (container.scrollLeft >= singleSetWidth * 2) {
        container.scrollLeft = singleSetWidth;
      }

      if (container.scrollLeft <= 0) {
        container.scrollLeft = singleSetWidth;
      }
    };

    container.scrollLeft = container.scrollWidth / 3;
    container.addEventListener("scroll", handleScroll);

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="keahlian"
      className="py-24 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-blue-600 font-medium uppercase tracking-wider text-sm">
            Expertise
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-5">
            Keahlian Kami
          </h2>

          <p className="text-slate-600 text-lg">
            Solusi konstruksi modern dengan pendekatan profesional.
          </p>
        </motion.div>

        {/* MOBILE - Manual Infinite Scroll */}
        <div className="md:hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
          >
            {duplicatedExpertises.map((expertise, index) => (
              <div
                key={index}
                className="snap-center shrink-0 w-[85vw] bg-white rounded-3xl border border-slate-100 p-7 shadow-sm"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
                  <expertise.icon className="w-6 h-6 text-blue-600" />
                </div>

                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {expertise.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {expertise.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertises.map((expertise, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl border border-slate-100 p-7 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
                <expertise.icon className="w-6 h-6 text-blue-600" />
              </div>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {expertise.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                {expertise.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
