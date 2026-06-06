import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Footer from './components/Footer'
import Reservation from './components/Reservation'

function App() {
  return (
    <div>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="menu">
        <Menu />
      </section>

      <section id="reservation">
        <Reservation />
      </section>

      <section id="contact">
        <Footer />
      </section>
    </div>
  )
}

export default App