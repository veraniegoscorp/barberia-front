import React, { useState } from "react";
import "./Footer.css";

function Footer() {
  // Estado para abrir y cerrar el acordeón de reseñas
  const [resenasAbierto, setResenasAbierto] = useState(false);

  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Información básica de la Barbería */}
        <div className="footer-info">
          <h2>Barbería Deluxe</h2>
          <p>📍 Dirección: Av. Recoleta, Santiago, Chile</p>
          <p>📞 Teléfono: +56 9 1234 5678</p>
          <p>⏰ Horarios: Lunes a Sábado: 10:00 - 20:00</p>
        </div>

        {/* === ACORDEÓN DE RESEÑAS FUNCIONAL === */}
        <div className="footer-acordeon">
          <button 
            className="acordeon-btn" 
            onClick={() => setResenasAbierto(!resenasAbierto)}
          >
            ¿Qué dicen nuestros clientes? {resenasAbierto ? "▲" : "▼"}
          </button>
          
          {/* Si el estado es verdadero, se despliega el panel */}
          {resenasAbierto && (
            <div className="acordeon-content">
              <div className="resena-card">
                <p>⭐ 5/5 - "El mejor fade de Recoleta, 100% recomendado."</p>
                <span>- Vicen G.</span>
              </div>
              <div className="resena-card">
                <p>⭐ 5/5 - "Excelente atención, muy detallistas con la barba."</p>
                <span>- Pablo V.</span>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Barbería Deluxe. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;