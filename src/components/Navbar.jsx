export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-5 bg-black text-white sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-yellow-500">
        Saffron Spice
      </h1>

      <ul className="flex gap-6">
        <li>
          <a href="#home">Home</a>
        </li>

        <li>
          <a href="#menu">Menu</a>
        </li>

        <li>
          <a href="#reservation">Book Table</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  )
}