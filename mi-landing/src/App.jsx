import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import NavBarStiky from './components/navbar/nav-bar-stiky'
import Hero from './components/hero/HeroSection' 
import Servicios from './components/servicios/Servicios'
import Galeria from './components/galeria/Galeria'
import Footer from './components/footer/Footer'

function App() {
  return (
    <Router>
      <NavBarStiky />
      
      <main>
        <Routes>
          {/* Ruta principal: Muestra el Home (Hero + tus nuevas Tarjetas de Servicios) */}
          <Route path="/" element={
            <>
              <Hero />
              <Servicios />
            </>
          } />
          
          <Route path="/cortes" element={<Galeria />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;