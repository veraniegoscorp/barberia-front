import React, { useState } from "react";
import './nav-bar-stiky.css';
import { Link } from 'react-router-dom';

function NavBarStiky() {
  const [open, setOpen] = useState(false);

  // === AQUÍ FALTA ESTA FUNCIÓN, AGRÉGALA ===
  const cerrarMenu = () => {
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/" onClick={cerrarMenu}>Barbería Deluxe</Link>
      </div>

      <button className="nav-toggle" onClick={() => setOpen(!open)}>
        ☰
      </button>

      <ul className={`nav-links ${open ? "active" : ""}`}>
        <li>
          <Link to="/" onClick={cerrarMenu}>Inicio</Link>
        </li>
        <li>
          <Link to="/cortes" onClick={cerrarMenu}>Cortes de Pelo</Link>
        </li>
      </ul>
    </nav>
  );
}

export default NavBarStiky;