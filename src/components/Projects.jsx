"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiExternalLink, FiZoomIn, FiChevronDown } from "react-icons/fi";

const Projects = () => {
  const [filter, setFilter] = useState("all");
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

  const projects = [
    {
      title: "Gedung Perkantoran Green Tower",
      category: "gedung",
      location: "Jakarta Selatan",
      year: "2023",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    },
    {
      title: "Jembatan Suramadu Access",
      category: "infrastruktur",
      location: "Surabaya",
      year: "2022",
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216",
    },
    {
      title: "Apartemen Mewah Residence",
      category: "gedung",
      location: "Jakarta Pusat",
      year: "2023",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00",
    },
    {
      title: "Jalan Tol Lingkar Luar",
      category: "infrastruktur",
      location: "Jabodetabek",
      year: "2022",
      image:
        "https://images.unsplash.com/photo-1503708928676-1cb796a0891e?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Pusat Perbelanjaan Modern",
      category: "komersial",
      location: "Bandung",
      year: "2023",
      image:
        "https://plus.unsplash.com/premium_photo-1663099422090-4215b5e3ad34?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Rumah Sakit Internasional",
      category: "gedung",
      location: "Surabaya",
      year: "2024",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d",
    },
  ];

  const categories = [
    { value: "all", label: "Semua Proyek" },
    { value: "gedung", label: "Bangunan Gedung" },
    { value: "infrastruktur", label: "Infrastruktur" },
    { value: "komersial", label: "Komersial" },
  ];

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const handleScroll = () => {
    if (!scrollRef.current) return;

    const scrollLeft = scrollRef.current.scrollLeft;
    const cardWidth = scrollRef.current.offsetWidth;
    setActiveIndex(Math.round(scrollLeft / cardWidth));
  };

  if (!mounted) return null;

  const ProjectCard = ({ project, index }) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all"
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={`${project.image}?auto=format&fit=crop&w=1200&q=80`}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="p-7">
        <h3 className="text-xl font-semibold text-slate-900 mb-3">
          {project.title}
        </h3>

        <div className="flex justify-between text-sm text-slate-500">
          <span>{project.location}</span>
          <span>{project.year}</span>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="proyek" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="text-blue-600 uppercase tracking-widest text-sm font-medium">
            Portfolio
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-5">
            Proyek Unggulan
          </h2>

          <p className="text-slate-600 text-lg">
            Portofolio proyek dengan kualitas eksekusi terbaik.
          </p>
        </motion.div>

        {/* Dropdown */}
        <div className="flex justify-center mb-14">
          <div className="relative w-full max-w-sm">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full appearance-none bg-white border border-slate-200 rounded-2xl px-5 py-4 text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>

            <FiChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Mobile */}
        <div className="md:hidden">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          >
            {filteredProjects.map((project, index) => (
              <div key={index} className="w-full shrink-0 snap-center px-1">
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-6">
            {filteredProjects.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "w-8 bg-blue-600" : "w-2 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
