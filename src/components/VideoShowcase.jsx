"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaPlay, FaTimes } from "react-icons/fa";

const VideoShowcase = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const videos = [
    {
      id: 1,
      title: "Profil Perusahaan PT. Bangun Nusantara",
      thumbnail:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Pengenalan perusahaan dan visi misi kami",
    },
    {
      id: 2,
      title: "Proyek Pembangunan Jembatan",
      thumbnail:
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Proses pembangunan jembatan modern",
    },
    {
      id: 3,
      title: "Teknologi Konstruksi Modern",
      thumbnail:
        "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Penggunaan teknologi terbaru dalam konstruksi",
    },
  ];

  const openVideo = (video) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeVideo = () => {
    setIsModalOpen(false);
    setSelectedVideo(null);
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
      <section id="video" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
              Galeri Video
            </h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Simak profil perusahaan dan dokumentasi proyek konstruksi kami
            </p>
          </motion.div>

          {/* Desktop */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                onClick={() => openVideo(video)}
                className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-black/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                      <FaPlay className="text-white text-lg ml-1" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {video.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile Slider */}
          <div className="md:hidden">
            <div
              className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-5 pb-4"
              onScroll={(e) => {
                const scrollLeft = e.currentTarget.scrollLeft;
                const width = e.currentTarget.offsetWidth;
                setCurrentSlide(Math.round(scrollLeft / width));
              }}
            >
              {videos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  onClick={() => openVideo(video)}
                  className="min-w-full snap-center px-1"
                >
                  <div className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />

                      <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                          <FaPlay className="text-white text-lg ml-1" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">
                        {video.title}
                      </h3>
                      <p className="text-slate-600 text-sm">
                        {video.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-5">
              {videos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    const slider = document.querySelector(".snap-x");
                    slider?.scrollTo({
                      left: index * slider.offsetWidth,
                      behavior: "smooth",
                    });
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    currentSlide === index
                      ? "w-8 h-2 bg-orange-500"
                      : "w-2 h-2 bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {isModalOpen && selectedVideo && (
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
              text-white hover:bg-orange-500
              transition-all duration-300"
            >
              <FaTimes className="w-5 h-5" />
            </button>

            <div className="relative aspect-video max-h-[70vh] overflow-hidden rounded-2xl shadow-2xl bg-black">
              <iframe
                src={selectedVideo.url}
                title={selectedVideo.title}
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                suppressHydrationWarning
              />
            </div>

            <div className="mt-5 text-white px-1">
              <h3 className="text-xl md:text-2xl font-semibold mb-2">
                {selectedVideo.title}
              </h3>
              <p className="text-white/70 text-sm md:text-base">
                {selectedVideo.description}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default VideoShowcase;
