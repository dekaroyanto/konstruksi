"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { BiBuilding } from "react-icons/bi";
import { FiChevronDown } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleWhatsAppRedirect = () => {
    const whatsappNumber = "62882006487100";
    const message = encodeURIComponent(
      "Halo, saya ingin konsultasi mengenai layanan PT. Bangun Nusantara.",
    );

    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  const navItems = [
    { name: "Beranda", href: "#beranda" },
    { name: "Tentang", href: "#tentang" },
    { name: "Layanan", href: "#keahlian", hasDropdown: true },
    { name: "Manajemen", href: "#manajemen" },
    { name: "Portofolio", href: "#proyek" },
    { name: "Kontak", href: "#kontak" },
  ];

  const dropdownItems = [
    "Konstruksi Bangunan",
    "Teknik Sipil",
    "Manajemen Proyek",
    "Konsultasi",
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: "fixed",
          top: "16px",
          left: 0,
          right: 0,
          zIndex: 999,
          padding: "0 16px",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            background: isScrolled
              ? "rgba(255,255,255,0.88)"
              : "rgba(255,255,255,0.72)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: "24px",
            boxShadow: isScrolled
              ? "0 12px 40px rgba(15,23,42,0.08)"
              : "0 8px 30px rgba(15,23,42,0.05)",
            transition: "all .35s ease",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 22px",
            }}
          >
            {/* Logo */}
            <a
              href="#beranda"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "16px",
                  background:
                    "linear-gradient(135deg,#1e3a8a 0%, #2563eb 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 10px 20px rgba(37,99,235,0.25)",
                }}
              >
                <BiBuilding color="white" size={22} />
              </div>

              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "1.05rem",
                    color: "#0f172a",
                  }}
                >
                  Bangun Nusantara
                </div>
                <div
                  style={{
                    fontSize: ".68rem",
                    color: "#64748b",
                    letterSpacing: ".08em",
                  }}
                >
                  CONTRACTOR & ENGINEERING
                </div>
              </div>
            </a>

            {/* Desktop Menu */}
            <div
              className="desktop-menu"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "28px",
              }}
            >
              {navItems.map((item) => (
                <div
                  key={item.name}
                  style={{ position: "relative" }}
                  onMouseEnter={() =>
                    item.hasDropdown && setActiveDropdown(item.name)
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={item.href}
                    style={{
                      textDecoration: "none",
                      color: "#334155",
                      fontWeight: 500,
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "10px 0",
                      transition: ".25s",
                    }}
                  >
                    {item.name}
                    {item.hasDropdown && (
                      <FiChevronDown
                        style={{
                          transform:
                            activeDropdown === item.name
                              ? "rotate(180deg)"
                              : "rotate(0)",
                          transition: ".25s",
                        }}
                      />
                    )}
                  </a>

                  {item.hasDropdown && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        background: "white",
                        borderRadius: "20px",
                        padding: "12px",
                        minWidth: "240px",
                        boxShadow: "0 20px 40px rgba(0,0,0,.08)",
                      }}
                    >
                      {dropdownItems.map((drop) => (
                        <a
                          key={drop}
                          href="#keahlian"
                          style={{
                            display: "block",
                            padding: "12px 14px",
                            borderRadius: "14px",
                            color: "#334155",
                            textDecoration: "none",
                          }}
                        >
                          {drop}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}

              <button
                onClick={handleWhatsAppRedirect}
                style={{
                  background: "linear-gradient(135deg,#1e3a8a,#2563eb)",
                  color: "white",
                  border: "none",
                  padding: "14px 22px",
                  borderRadius: "999px",
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 12px 24px rgba(37,99,235,.22)",
                  transition: "all .25s ease",
                }}
              >
                Konsultasi Gratis
              </button>
            </div>

            {/* Mobile Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="mobile-btn"
              style={{
                background: "#f8fafc",
                border: "none",
                width: "46px",
                height: "46px",
                borderRadius: "16px",
                cursor: "pointer",
                display: "none",
              }}
            >
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            style={{
              position: "fixed",
              top: "95px",
              left: "16px",
              right: "16px",
              background: "white",
              borderRadius: "24px",
              padding: "20px",
              boxShadow: "0 20px 40px rgba(0,0,0,.08)",
              zIndex: 998,
            }}
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                style={{
                  display: "block",
                  padding: "16px",
                  borderRadius: "16px",
                  color: "#334155",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
              >
                {item.name}
              </a>
            ))}

            <button
              onClick={() => {
                setIsOpen(false);
                handleWhatsAppRedirect();
              }}
              style={{
                width: "100%",
                marginTop: "12px",
                background: "linear-gradient(135deg,#1e3a8a,#2563eb)",
                color: "white",
                border: "none",
                padding: "16px",
                borderRadius: "18px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Konsultasi Gratis
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @media (max-width: 1024px) {
          .desktop-menu {
            display: none !important;
          }

          .mobile-btn {
            display: flex !important;
            align-items: center;
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}
