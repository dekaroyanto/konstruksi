"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  const [mounted, setMounted] = useState(false);
  const [showRedirectModal, setShowRedirectModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setShowRedirectModal(true);

    const whatsappNumber = "62882006487100";

    const text = `
Halo, saya ingin menghubungi PT. Bangun Nusantara

Nama: ${formData.name}
Email: ${formData.email}
No. Telepon: ${formData.phone}

Pesan:
${formData.message}
`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      text,
    )}`;

    setTimeout(() => {
      window.open(whatsappUrl, "_blank");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setIsSubmitting(false);
      setShowRedirectModal(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: "Alamat",
      content: "Kota Cirebon, Jawa Barat",
    },
    {
      icon: FaPhoneAlt,
      title: "Telepon",
      content: "0882-0064-87100",
    },
    {
      icon: FaEnvelope,
      title: "Email",
      content: "info@bangunnusantara.co.id",
    },
    {
      icon: FaClock,
      title: "Operasional",
      content: "Senin - Jumat • 08:00 - 17:00",
    },
  ];

  if (!mounted) return null;

  return (
    <section id="kontak" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-orange-600 text-sm font-medium tracking-widest uppercase mb-4">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5">
            Hubungi Kami
          </h2>

          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Konsultasikan kebutuhan proyek konstruksi Anda bersama tim
            profesional kami.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start gap-4 border-b border-slate-100 pb-5"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
                  <info.icon className="w-4 h-4" />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 text-sm mb-1">
                    {info.title}
                  </h4>
                  <p className="text-slate-500">{info.content}</p>
                </div>
              </div>
            ))}

            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
              alt="Office"
              className="rounded-2xl mt-8 w-full h-[260px] object-cover"
            />
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="bg-slate-50 border border-slate-100 rounded-3xl p-8 md:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <InputField
                label="Nama Lengkap"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />

              <InputField
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />

              <InputField
                label="No. Telepon"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
              />

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Pesan
                </label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl font-medium flex items-center justify-center gap-3 transition"
              >
                {isSubmitting ? (
                  "Mengarahkan..."
                ) : (
                  <>
                    Kirim via WhatsApp
                    <FaPaperPlane />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Redirect Modal */}
      {showRedirectModal && (
        <div className="fixed inset-0 z-[9999] bg-black/30 backdrop-blur-sm flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
          >
            <div className="w-10 h-10 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-5"></div>

            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Mengarahkan ke WhatsApp
            </h3>

            <p className="text-slate-500 text-sm">
              Anda akan segera dialihkan untuk melanjutkan percakapan.
            </p>
          </motion.div>
        </div>
      )}
    </section>
  );
};

const InputField = ({ label, name, type = "text", value, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-slate-700 mb-2">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required
      className="w-full px-4 py-4 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
    />
  </div>
);

export default Contact;
