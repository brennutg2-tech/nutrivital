const products = [
  { name: "Proteína Vegana Vainilla", price: "$450", emoji: "🌿", tag: "Más vendido", color: "bg-[#FFAECB]" },
  { name: "Colágeno + Vitamina C", price: "$380", emoji: "✨", tag: "Nuevo", color: "bg-[#D4AAFF]" },
  { name: "Omega 3 Premium", price: "$320", emoji: "🐟", tag: "", color: "bg-[#90E0EF]" },
  { name: "Magnesio Glicinato", price: "$290", emoji: "💤", tag: "Popular", color: "bg-[#FFA552]/40" },
  { name: "Vitamina D3 + K2", price: "$260", emoji: "☀️", tag: "", color: "bg-[#FFAECB]" },
  { name: "Probióticos 50B UFC", price: "$420", emoji: "🦠", tag: "Nuevo", color: "bg-[#D4AAFF]" },
];

export default function Tienda() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <span className="inline-block bg-[#FFA552]/10 text-[#FFA552] text-xs font-semibold px-4 py-1.5 rounded-full mb-4 border border-[#FFA552]/20">
          Suplementos naturales
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#2D1B0E]">Nuestra Tienda</h1>
        <p className="text-[#2D1B0E]/60 mt-3 max-w-lg mx-auto">
          Suplementos de alta calidad, respaldados por ciencia y formulados para tu bienestar.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.name} className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-shadow border border-[#FFAECB]/20">
            <div className={`h-48 ${p.color} flex items-center justify-center text-6xl relative`}>
              {p.tag && (
                <span className="absolute top-3 left-3 bg-[#2D1B0E] text-white text-xs font-bold px-3 py-1 rounded-full">
                  {p.tag}
                </span>
              )}
              {p.emoji}
            </div>
            <div className="p-5">
              <h3 className="font-bold text-[#2D1B0E] text-lg mb-1">{p.name}</h3>
              <p className="text-sm text-[#2D1B0E]/50 mb-4">Suplemento natural · 60 cápsulas</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-[#FFA552]">{p.price}</span>
                <button className="bg-[#FFA552] text-white text-sm font-bold px-5 py-2 rounded-full hover:bg-[#E8853A] transition-colors">
                  Agregar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
