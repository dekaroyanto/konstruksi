"use client";

import { BiBuilding } from "react-icons/bi";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  const quickLinks = [
    { name: "Beranda", href: "#beranda" },
    { name: "Tentang", href: "#tentang" },
    { name: "Keahlian", href: "#keahlian" },
    { name: "Proyek", href: "#proyek" },
    { name: "Kontak", href: "#kontak" },
  ];

  const socials = [
    { icon: FaFacebookF },
    { icon: FaLinkedinIn },
    { icon: FaInstagram },
  ];

  return (
    <footer className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        {/* Top */}
        <div className="grid lg:grid-cols-12 gap-12 border-b border-white/10 pb-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <BiBuilding className="h-6 w-6 text-orange-400" />
              </div>

              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  Bangun Nusantara
                </h2>
                <p className="text-sm text-slate-400">
                  Construction & Engineering
                </p>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-md">
              Solusi konstruksi modern dengan kualitas presisi, integritas, dan
              komitmen penuh untuk setiap proyek.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-5">
              Navigasi
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-5">
              Kontak
            </h3>

            <div className="space-y-4 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-orange-400" />
                <span>Cirebon, Jawa Barat</span>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-orange-400" />
                <span>0882-0064-87100</span>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-orange-400" />
                <span>info@bangunnusantara.co.id</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-slate-500 text-center md:text-left">
            © 2026 PT. Bangun Nusantara. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {socials.map((social, index) => (
              <button
                key={index}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-orange-400 hover:border-orange-400/30 hover:bg-orange-500/5 transition-all duration-300"
              >
                <social.icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
