import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProyectoClubs } from './components/ProyectoClubs'
import { ProductosRelevantes } from './components/ProductosRelevantes'
import { Contacto } from './components/Contacto'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <Hero />
      <ProyectoClubs />
      <ProductosRelevantes />
      <Contacto />
      <Footer />
    </div>
  )
}

export default App
