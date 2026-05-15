export default function Home() {
  return (
    <main className="min-h-screen p-10 bg-gradient-to-b from-blue-50 to-white">
      <h1 className="text-5xl font-bold mb-2">🌍 Travel Tracker</h1>

      <p className="text-gray-600 mb-10 text-lg">
        Plan trips, track places, and see your world stats.
      </p>

      {/* Stats cards */}
      <div className="grid grid-cols-2 gap-4 max-w-2xl mb-10">
        <div className="bg-white shadow rounded-2xl p-5">
          <p className="text-gray-500">Places</p>
          <p className="text-3xl font-bold">104</p>
        </div>

        <div className="bg-white shadow rounded-2xl p-5">
          <p className="text-gray-500">Countries</p>
          <p className="text-3xl font-bold">34</p>
        </div>

        <div className="bg-white shadow rounded-2xl p-5">
          <p className="text-gray-500">Continents</p>
          <p className="text-3xl font-bold">5</p>
        </div>

        <div className="bg-white shadow rounded-2xl p-5">
          <p className="text-gray-500">% World</p>
          <p className="text-3xl font-bold">17%</p>
        </div>
      </div>

      {/* Trips section */}
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold mb-4">✈️ Trips</h2>

        <div className="bg-white shadow rounded-xl p-4 mb-3">
          Tokyo Adventure 🇯🇵
        </div>

        <div className="bg-white shadow rounded-xl p-4 mb-3">
          Europe Summer Trip 🇫🇷🇮🇹🇪🇸
        </div>

        <button className="mt-4 bg-black text-white px-5 py-2 rounded-xl">
          + New Trip
        </button>
      </div>
    </main>
  )
}
