export default function Hero() {
  return (
    <section
      className="h-screen flex flex-col justify-center items-center text-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070')",
      }}
    >
      <div className="bg-black/70 p-10 rounded-xl text-white">
        <h1 className="text-6xl font-bold text-yellow-400">
          Luxury Fine Dining
        </h1>

        <p className="mt-4 text-xl">
          Experience unforgettable flavors and premium ambiance.
        </p>

        <a href="#reservation">
          <button className="mt-6 px-6 py-3 bg-yellow-500 text-black rounded-lg hover:bg-yellow-400">
            Book a Table
          </button>
        </a>
      </div>
    </section>
  )
}