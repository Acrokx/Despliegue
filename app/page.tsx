import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-pink-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-cyan-400/20 rounded-full blur-xl animate-pulse delay-500"></div>
        <div className="absolute bottom-20 right-10 w-28 h-28 bg-green-400/20 rounded-full blur-xl animate-pulse delay-1500"></div>
      </div>

      {/* Patrón de fondo sutil */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="text-center text-white max-w-6xl mx-auto">
          {/* Logo/Título principal */}
          <div className="mb-12">
            <h1 className="text-6xl md:text-8xl font-black mb-4 bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
              Yu-Gi-Oh!
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Card Manager
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-red-500 mx-auto rounded-full"></div>
          </div>

          {/* Descripción */}
          <p className="text-xl md:text-2xl mb-16 max-w-3xl mx-auto leading-relaxed text-gray-200">
            ¡Desata el poder de las cartas! Gestiona tu colección, crea decks legendarios y domina el duelo en el mundo de Yu-Gi-Oh!
          </p>

          {/* Cards de navegación */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Link
              href="/cards"
              className="group relative bg-gradient-to-br from-red-600/80 to-red-800/80 backdrop-blur-sm rounded-xl p-8 hover:from-red-500/90 hover:to-red-700/90 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50 border border-red-500/30"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-400/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">🃏</div>
                <h3 className="text-2xl font-bold mb-3 text-yellow-300">Explorar Cartas</h3>
                <p className="text-gray-200">Descubre miles de cartas poderosas con detalles completos y estadísticas.</p>
              </div>
            </Link>

            <Link
              href="/create"
              className="group relative bg-gradient-to-br from-purple-600/80 to-purple-800/80 backdrop-blur-sm rounded-xl p-8 hover:from-purple-500/90 hover:to-purple-700/90 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 border border-purple-500/30"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="text-2xl font-bold mb-3 text-pink-300">Agregar Cartas</h3>
                <p className="text-gray-200">Crea tus propias cartas legendarias con imágenes personalizadas.</p>
              </div>
            </Link>

            <Link
              href="/deck"
              className="group relative bg-gradient-to-br from-blue-600/80 to-blue-800/80 backdrop-blur-sm rounded-xl p-8 hover:from-blue-500/90 hover:to-blue-700/90 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50 border border-blue-500/30"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">⚔️</div>
                <h3 className="text-2xl font-bold mb-3 text-cyan-300">Constructor de Decks</h3>
                <p className="text-gray-200">Construye decks invencibles y domina el campo de batalla.</p>
              </div>
            </Link>
          </div>

          {/* Elemento decorativo inferior */}
          <div className="mt-16 flex justify-center space-x-4">
            <div className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce delay-100"></div>
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce delay-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
