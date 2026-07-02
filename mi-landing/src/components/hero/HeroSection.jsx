import React, { useState } from "react";
import "./HeroSection.css"; 
import heroTitleImg from "../../assets/images/hero_title.png";

function Hero() {
  const [modal, setModal] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ nombre: "", fechaHora: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const manejarReserva = (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.fechaHora) return setError("Campos obligatorios.");
    if (new Date(form.fechaHora) < new Date()) return setError("No puedes agendar en el pasado.");

    alert(`¡Cita agendada para ${form.nombre} el ${form.fechaHora.replace("T", " a las ")}!`);
    setModal(false);
    setForm({ nombre: "", fechaHora: "" });
    setError("");
  };

  return (

    <section className="hero-container vh-100 w-100 d-flex flex-column align-items-center justify-content-center text-center text-white">
      <div className="col-md-8 px-3 d-flex flex-column align-items-center">

        <img src={heroTitleImg} alt="Barbería" className="img-fluid mb-4" style={{ maxWidth: "480px" }} />
        

        <p className="text-uppercase fs-4 fw-light mb-4 text-light" style={{ letterSpacing: "4px" }}>
          Cortes clásicos, estilo moderno.
        </p>


        <button className="btn btn-dorado fw-bold text-uppercase px-4 py-2" onClick={() => setModal(true)}>
          Reserva tu turno
        </button>
      </div>


      {modal && (
        <div className="modal-overlay">

          <div className="bg-dark border border-warning p-4 rounded-3 text-center" style={{ maxWidth: "400px", width: "90%" }}>
            <h2 className="text-warning mb-3 fs-3 fw-bold text-uppercase">Agendar Cita</h2>
            
            <form onSubmit={manejarReserva}>

              <input type="text" name="nombre" placeholder="Tu Nombre" className="form-control bg-dark text-white border-secondary mb-3 py-2" value={form.nombre} onChange={handleChange} />
              <input type="datetime-local" name="fechaHora" className="form-control bg-dark text-white border-secondary mb-3 py-2" value={form.fechaHora} onChange={handleChange} />
            

              {error && <span className="text-danger d-block text-start small mb-3">{error}</span>}
              

              <div className="d-flex justify-content-center gap-2 mt-4">
                <button type="submit" className="btn btn-dorado fw-bold text-uppercase flex-grow-1" style={{ maxWidth: "140px" }}>Confirmar</button>
                <button type="button" className="btn btn-outline-light fw-bold text-uppercase flex-grow-1" style={{ maxWidth: "140px" }} onClick={() => setModal(false)}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Hero;