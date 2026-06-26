"use client";
import Link from "next/link";
import { useState } from "react";

const services = [
  {
    icon: "🥗",
    title: "Consulta Nutricional",
    desc: "Evaluación personalizada de tus hábitos alimenticios y plan de acción adaptado a tus metas.",
    color: "bg-[#FFAECB]/20 border-[#FFAECB]",
  },
  {
    icon: "📋",
    title: "Planes Alimenticios",
    desc: "Planes semanales y mensuales diseñados según tu estilo de vida, preferencias y objetivos.",
    color: "bg-[#D4AAFF]/20 border-[#D4AAFF]",
  },
  {
    icon: "💊",
    title: "Guía de Suplementos",
    desc: "Asesoría experta sobre qué suplementos tomar, cuándo y cómo para maximizar resultados.",
    color: "bg-[#90E0EF]/20 border-[#90E0EF]",
  },
  {
    icon: "📖",
    title: "Educación Nutricional",
    desc: "Talleres, guías y recursos para entender la nutrición y tomar decisiones informadas.",
    color: "bg-[#FFA552]/20 border-[#FFA552]",
  },
];

const posts = [
  {
    tag: "Recetas",
    emoji: "🥗",
    title: "Bowl de proteínas con quinoa y aguacate",
    excerpt: "Una receta deliciosa, fácil y lista en 15 minutos perfecta para cualquier momento del día.",
    color: "bg-[#FFAECB]",
  },
  {
    tag: "Suplementos",
    emoji: "💊",
    title: "¿Cuándo tomar proteína en polvo?",
    excerpt: "Todo lo que necesitas saber sobre el timing de la proteína para maximizar tus resultados.",
    color: "bg-[#D4AAFF]",
  },
  {
    tag: "Hábitos",
    emoji: "🌅",
    title: "5 hábitos matutinos para una mejor digestión",
    excerpt: "Pequeños cambios en tu mañana que transformarán cómo te sientes durante el día.",
    color: "bg-[#90E0EF]",
  },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubscribed(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-80px] right-[-80px] w-96 h-96 rounded-full bg-[#FFAECB]/30 blur-3xl" />
          <div className="absolute bottom-[-60px] left-[-60px] w-72 h-72 rounded-full bg-[#D4AAFF]/30 blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 flex flex-col md:flex-row items-center gap-12 relative">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block bg-[#FFA552]/10 text-[#FFA552] text-xs font-semibold px-4 py-1.5 rounded-full mb-5 border border-[#FFA552]/20">
              Nutrición que te cambia la vida 🌿
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-[#2D1B0E] mb-6">
              Come bien,<br />
              <span className="text-[#FFA552]">vive mejor.</span>
            </h1>
            <p className="text-[#2D1B0E]/60 text-lg mb-8 max-w-md">
              Planes personalizados, suplementos naturales y todo el conocimiento que necesitas para transformar tu alimentación.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Link href="/planes" className="bg-[#FFA552] text-white font-bold px-8 py-3.5 rounded-full hover:bg-[#E8853A] transition-colors text-center">
                Ver planes →
              </Link>
              <Link href="/tienda" className="border-2 border-[#FFA552] text-[#FFA552] font-bold px-8 py-3.5 rounded-full hover:bg-[#FFA552]/10 transition-colors text-center">
                Tienda
              </Link>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FFAECB] via-[#D4AAFF] to-[#90E0EF] opacity-60" />
              <div className="absolute inset-6 rounded-full bg-[#FFF8F2] flex items-center justify-center text-8xl">
                🥑
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#FFA552]">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-3 gap-4 text-center text-white">
          {[["500+", "Clientes satisfechos"], ["12+", "Planes disponibles"], ["100%", "Ingredientes naturales"]].map(([num, label]) => (
            <div key={label}>
              <p className="text-3xl md:text-4xl font-extrabold">{num}</p>
              <p className="text-sm text-white/80 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#2D1B0E]">Nuestros Servicios</h2>
          <p className="text-[#2D1B0E]/60 mt-3 max-w-lg mx-auto">Todo lo que necesitas para empezar y mantener una vida más saludable.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div key={s.title} className={`rounded-2xl border p-6 ${s.color} hover:scale-105 transition-transform`}>
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-bold text-[#2D1B0E] mb-2">{s.title}</h3>
              <p className="text-sm text-[#2D1B0E]/60 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Blog preview */}
      <section className="bg-[#D4AAFF]/10 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#2D1B0E]">Del Blog</h2>
            <Link href="/blog" className="text-[#FFA552] font-semibold text-sm hover:underline">Ver todo →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((p) => (
              <article key={p.title} className="bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className={`h-40 ${p.color} flex items-center justify-center text-5xl`}>
                  {p.emoji}
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-[#FFA552] bg-[#FFA552]/10 px-3 py-1 rounded-full">{p.tag}</span>
                  <h3 className="font-bold text-[#2D1B0E] mt-3 mb-2 leading-snug">{p.title}</h3>
                  <p className="text-sm text-[#2D1B0E]/60">{p.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-[#FFAECB]/30 via-[#FFF8F2] to-[#D4AAFF]/30 rounded-3xl p-10 md:p-16 text-center border border-[#FFAECB]/40">
          <span className="text-4xl">💌</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#2D1B0E] mt-4 mb-3">Únete a nuestra comunidad</h2>
          <p className="text-[#2D1B0E]/60 mb-8 max-w-md mx-auto">
            Recibe recetas, consejos de nutrición y descuentos exclusivos directamente en tu correo. Sin spam, prometido.
          </p>
          {subscribed ? (
            <div className="bg-[#FFA552]/10 border border-[#FFA552]/30 text-[#FFA552] font-semibold px-8 py-4 rounded-2xl inline-block">
              ¡Gracias! Ya eres parte de NutriVital 🎉
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="flex-1 px-5 py-3 rounded-full border border-[#FFAECB] bg-white text-[#2D1B0E] placeholder-[#2D1B0E]/30 outline-none focus:ring-2 focus:ring-[#FFA552]"
              />
              <button type="submit" className="bg-[#FFA552] text-white font-bold px-7 py-3 rounded-full hover:bg-[#E8853A] transition-colors whitespace-nowrap">
                Suscribirme
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
