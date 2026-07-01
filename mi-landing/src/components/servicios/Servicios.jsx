import React from "react";
import "./Servicios.css";

function Servicios() {
  const lista = [
    { id: 1, name: "Corte", price: "$10.000" },
    { id: 2, name: "Barba", price: "$7.000" },
    { id: 3, name: "Combo", price: "$15.000" }
  ];

  return (
    <section className="container my-5">
      <h2 className="servicios-titulo">Servicios</h2>
      
      <div className="row servicios-row-fix">
        {lista.map((s) => (
          <div key={s.id} className="col-12 col-md-4 d-flex justify-content-center">
            <div className="servicio-card">
              <h3>{s.name}</h3>
              <p className="precio">{s.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Servicios;