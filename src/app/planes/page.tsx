const plans = [
  {
    name: "Starter",
    price: "$299",
    period: "/mes",
    emoji: "🌱",
    color: "bg-[#90E0EF]/20 border-[#90E0EF]",
    btnColor: "bg-[#90E0EF] hover:bg-[#60C4DC]",
    features: ["Plan semanal básico", "Lista de compras", "5 recetas/semana", "Soporte por email"],
    popular: false,
  },
  {
    name: "Vital",
    price: "$499",
    period: "/mes",
    emoji: "🌿",
    color: "bg-[#FFA552]/10 border-[#FFA552]",
    btnColor: "bg-[#FFA552] hover:bg-[#E8853A]",
    features: ["Plan mensual personalizado", "Lista de compras inteligente", "Recetas ilimitadas", "Chat con nutriólogo", "Seguimiento semanal"],
    popular: true,
  },
  {
    name: "Premium",
    price: "$799",
    period: "/mes",
    emoji: "⭐",
    color: "bg-[#D4AAFF]/20 border-[#D4AAFF]",
    btnColor: "bg-[#D4AAFF] hover:bg-[#B88AEE] text-[#2D1B0E]",
    features: ["Todo en Vital", "Consultas 1:1 ilimitadas", "Análisis de laboratorio", "App móvil premium", "Descuentos en tienda 20%"],
    popular: false,
  },
];

export default function Planes() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-14">
        <span className="inline-block bg-[#D4AAFF]/20 text-[#9B6FCC] text-xs font-semibold px-4 py-1.5 rounded-full mb-4 border border-[#D4AAFF]/40">
          Planes de alimentación
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#2D1B0E]">Elige tu plan</h1>
        <p className="text-[#2D1B0E]/60 mt-3 max-w-lg mx-auto">
          Planes diseñados para adaptarse a tu ritmo de vida y llevar tu nutrición al siguiente nivel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {plans.map((p) => (
          <div key={p.name} className={`rounded-3xl border-2 p-8 relative ${p.color} ${p.popular ? "md:-mt-4 md:mb-4 shadow-xl" : ""}`}>
            {p.popular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFA552] text-white text-xs font-bold px-5 py-1.5 rounded-full">
                Más popular
              </span>
            )}
            <div className="text-5xl mb-4">{p.emoji}</div>
            <h2 className="text-2xl font-extrabold text-[#2D1B0E]">{p.name}</h2>
            <div className="mt-2 mb-6">
              <span className="text-4xl font-extrabold text-[#FFA552]">{p.price}</span>
              <span className="text-[#2D1B0E]/50 text-sm">{p.period}</span>
            </div>
            <ul className="space-y-3 mb-8">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-[#2D1B0E]/70">
                  <span className="text-[#FFA552] font-bold">✓</span> {f}
                </li>
              ))}
            </ul>
            <button className={`w-full py-3 rounded-full font-bold text-white transition-colors ${p.btnColor}`}>
              Empezar ahora
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
