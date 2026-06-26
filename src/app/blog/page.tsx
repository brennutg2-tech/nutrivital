const posts = [
  { tag: "Recetas", emoji: "🥗", title: "Bowl de proteínas con quinoa y aguacate", excerpt: "Una receta deliciosa, fácil y lista en 15 minutos perfecta para cualquier momento del día.", color: "bg-[#FFAECB]", mins: "5 min" },
  { tag: "Suplementos", emoji: "💊", title: "¿Cuándo tomar proteína en polvo?", excerpt: "Todo lo que necesitas saber sobre el timing de la proteína para maximizar tus resultados.", color: "bg-[#D4AAFF]", mins: "8 min" },
  { tag: "Hábitos", emoji: "🌅", title: "5 hábitos matutinos para una mejor digestión", excerpt: "Pequeños cambios en tu mañana que transformarán cómo te sientes durante el día.", color: "bg-[#90E0EF]", mins: "6 min" },
  { tag: "Recetas", emoji: "🍓", title: "Smoothie antioxidante de berries y espinaca", excerpt: "Combina sabor y nutrición en este batido que te dará energía para todo el día.", color: "bg-[#FFAECB]", mins: "3 min" },
  { tag: "Nutrición", emoji: "🧠", title: "La conexión entre el intestino y el cerebro", excerpt: "Descubre cómo lo que comes afecta directamente tu estado de ánimo y concentración.", color: "bg-[#FFA552]/30" , mins: "10 min" },
  { tag: "Hábitos", emoji: "💧", title: "Hidratación consciente: más allá del agua", excerpt: "Aprende a hidratarte de forma inteligente con alimentos y bebidas que potencian tu energía.", color: "bg-[#D4AAFF]", mins: "7 min" },
];

const tags = ["Todos", "Recetas", "Suplementos", "Hábitos", "Nutrición"];

export default function Blog() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <span className="inline-block bg-[#FFAECB]/30 text-[#CC6688] text-xs font-semibold px-4 py-1.5 rounded-full mb-4 border border-[#FFAECB]/40">
          Blog & Recursos
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#2D1B0E]">Aprende con NutriVital</h1>
        <p className="text-[#2D1B0E]/60 mt-3 max-w-lg mx-auto">
          Artículos, recetas y guías prácticas escritas por nutriólogos para ayudarte a tomar mejores decisiones.
        </p>
      </div>

      {/* Tags filter (visual only) */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {tags.map((t, i) => (
          <button
            key={t}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${i === 0 ? "bg-[#FFA552] text-white" : "bg-[#FFA552]/10 text-[#FFA552] hover:bg-[#FFA552]/20"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p) => (
          <article key={p.title} className="bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow border border-[#FFAECB]/20 cursor-pointer">
            <div className={`h-44 ${p.color} flex items-center justify-center text-5xl`}>
              {p.emoji}
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#FFA552] bg-[#FFA552]/10 px-3 py-1 rounded-full">{p.tag}</span>
                <span className="text-xs text-[#2D1B0E]/40">{p.mins} lectura</span>
              </div>
              <h3 className="font-bold text-[#2D1B0E] leading-snug mb-2">{p.title}</h3>
              <p className="text-sm text-[#2D1B0E]/60 leading-relaxed">{p.excerpt}</p>
              <button className="mt-4 text-[#FFA552] text-sm font-semibold hover:underline">Leer más →</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
