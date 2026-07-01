import React from "react";
import "./GaleriaCortes.css"; 

function Galeria() { 
  const cortes = [
    {
      id: 1,
      titulo: "Fade Clásico",
      img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: 2,
      titulo: "Pompadour Moderno",
      img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: 3,
      titulo: "Corte de Barba & Perfilado",
      img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: 4,
      titulo: "Buzz Cut / Rapado",
      img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=500&auto=format&fit=crop&q=60"
    }
  ];

  return (
    <section className="galeria-section">
      <h2 className="galeria-titulo">Nuestros Estilos</h2>
      <div className="galeria-grid">
        {cortes.map((corte) => (
          <div key={corte.id} className="galeria-item">
            <img src={corte.img} alt={corte.titulo} className="galeria-img" />
            <div className="galeria-overlay">
              <h3>{corte.titulo}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Galeria; 