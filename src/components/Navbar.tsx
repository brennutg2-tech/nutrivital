"use client";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/planes", label: "Planes" },
  { href: "/tienda", label: "Tienda" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#FFF8F2]/90 backdrop-blur border-b border-[#FFAECB]/30">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <Link href="/" className="text-xl font-bold text-[#FFA552]">
          Nutri<span className="text-[#D4AAFF]">Vital</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-[#2D1B0E]/70 hover:text-[#FFA552] transition-colors">
              {l.label}
            </Link>
          ))}
          <Link href="/#newsletter" className="bg-[#FFA552] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-[#E8853A] transition-colors">
            Suscribirse
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-[#2D1B0E]" onClick={() => setOpen(!open)} aria-label="Menú">
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current" />
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#FFAECB]/30 bg-[#FFF8F2] px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-[#2D1B0E]/70 hover:text-[#FFA552]" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/#newsletter" className="bg-[#FFA552] text-white text-sm font-semibold px-5 py-2 rounded-full text-center hover:bg-[#E8853A] transition-colors" onClick={() => setOpen(false)}>
            Suscribirse
          </Link>
        </div>
      )}
    </nav>
  );
}
