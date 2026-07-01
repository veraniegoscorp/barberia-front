import React, { useState } from "react";
import "./HeroSection.css"; 
import heroTitleImg from "../../assets/images/hero_title.png";

function Hero() {
  // Estado para abrir/cerrar el Modal
  const [modalAbierto, setModalAbierto] = useState(false);
  
  // Estados para los campos del formulario
  const [nombre, setNombre] = useState("");
  const [fechaHora, setFechaHora] = useState("");
  const [error, setError] = useState("");

  // Función para validar el formulario completo
  const manejarReserva = (e) => {
    e.preventDefault();
    
    // 1. Validación: Campos vacíos
    if (nombre.trim() === "" || fechaHora === "") {
      setError("Todos los campos son obligatorios para agendar.");
      return;
    }

    // 2. Validación: Que no elijan una fecha pasada
    const fechaSeleccionada = new Date(fechaHora);
    const ahora = new Date();
    if (fechaSeleccionada < ahora) {
      setError("No puedes agendar una cita en el pasado.");
      return;
    }

    // Si todo está correcto, procesamos la reserva
    setError("");
    
    // Formateamos la fecha para mostrarla bonita en el aviso
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    const fechaFormateada = fechaSeleccionada.toLocaleDateString('es-CL', opciones);

    alert(`¡Cita agendada con éxito para ${nombre}!\n📅 ${fechaFormateada}`);
    
    // Limpiamos todo y cerramos el modal
    setModalAbierto(false); 
    setNombre(""); 
    setFechaHora("");
  };

  return (
    <section className="hero-container">
      <div className="hero-content">
        <img src={heroTitleImg} alt="Barbería Deluxe" className="hero-title-img" />
        <p>Cortes clásicos, estilo moderno.</p>
        <button onClick={() => setModalAbierto(true)}>Reserva tu turno</button>
      </div>

      {/* --- MODAL INTERACTIVO CON HORARIOS --- */}
      {modalAbierto && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Agendar Cita</h2>
            <p>Selecciona tu horario disponible:</p>
            
            <form onSubmit={manejarReserva}>
              {/* Input de Nombre */}
              <input 
                type="text" 
                placeholder="Tu Nombre" 
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />

              {/* Input de Fecha y Hora (Horario obligatorio) */}
              <input 
                type="datetime-local" 
                value={fechaHora}
                onChange={(e) => setFechaHora(e.target.value)}
              />
              
              {/* Mensaje de Validación de Errores */}
              {error && <span className="error-msg">{error}</span>}

              <div className="modal-actions">
                <button type="submit" className="btn-confirmar">Confirmar Cita</button>
                <button type="button" className="btn-cancelar" onClick={() => setModalAbierto(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Hero;