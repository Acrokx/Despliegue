import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-5xl font-bold mb-8">Yu-Gi-Oh! Card Manager</h1>
        <p className="text-xl mb-12 max-w-2xl mx-auto">
          Gestiona tus cartas favoritas de Yu-Gi-Oh!, construye decks poderosos y explora la vasta base de datos de cartas.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Link
            href="/cards"
            className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-2">Explorar Cartas</h2>
            <p>Descubre miles de cartas de Yu-Gi-Oh! con detalles completos.</p>
          </Link>
          <Link
            href="/create"
            className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-2">Agregar Cartas</h2>
            <p>Diseña tus propias cartas personalizadas con validación completa.</p>
          </Link>
          <Link
            href="/deck"
            className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
          >
            <h2 className="text-2xl font-semibold mb-2">Constructor de Decks</h2>
            <p>Construye y gestiona tus decks para dominar el duelo.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
