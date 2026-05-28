import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "PT. Bangun Nusantara - Kontraktor Profesional",
  description:
    "Perusahaan konstruksi terpercaya dengan tenaga ahli berpengalaman dan manajemen top professional",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning className="scroll-smooth">
      <body className={inter.className} suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
