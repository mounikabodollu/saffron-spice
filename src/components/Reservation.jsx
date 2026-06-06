export default function Reservation() {
  return (
    <section className="bg-zinc-900 text-white p-10">
      <h2 className="text-4xl text-center text-yellow-400 mb-10">
        Book a Table
      </h2>

      <form className="max-w-xl mx-auto grid gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded bg-black border border-zinc-700"
        />

        <input
          type="email"
          placeholder="Email"
          className="p-3 rounded bg-black border border-zinc-700"
        />

        <input
          type="date"
          className="p-3 rounded bg-black border border-zinc-700"
        />

        <input
          type="time"
          className="p-3 rounded bg-black border border-zinc-700"
        />

        <button
          type="submit"
          className="bg-yellow-500 text-black py-3 rounded hover:bg-yellow-400"
        >
          Reserve Now
        </button>
      </form>
    </section>
  )
}