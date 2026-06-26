import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#2D1B0E] text-white/70 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="text-xl font-bold text-[#FFA552] mb-2">Nutri<span className="text-[#D4AAFF]">Vital</span></p>
          <p className="text-sm leading-relaxed">Tu compañera en el camino hacia una alimentación consciente y un cuerpo feliz.</p>
        </div>
        <div>
          <p className="text-white font-semibold mb-3">Navegación</p>
          <ul className="space-y-2 text-sm">
            {[["Inicio", "/"], ["Servicios", "/#servicios"], ["Planes", "/planes"], ["Tienda", "/tienda"], ["Blog", "/blog"]].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-[#FFA552] transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-3">Contacto</p>
          <p className="text-sm">hola@nutrivital.com</p>
          <p className="text-sm mt-1">@nutrivital</p>
        </div>
      </div>
      <div className="border-t border-white/10 text-center py-4 text-xs text-white/40">
        © {new Date().getFullYear()} NutriVital. Todos los derechos reservados.
      </div>
    </footer>
  );
}
