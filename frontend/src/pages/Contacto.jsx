import React from "react";
import Navbar from "../components/Navbar";


import { useContacto } from "../hooks/useContacto"; // Lo crearemos abajo
import { Smartphone, Mail, MapPin } from "lucide-react";

const Contacto = () => {
  const {
    formData,
    onChangeInputs,
    errores,
    enviarMensaje,
    isSubmitting,
  } = useContacto();

  return (
    <>
      <Navbar />
      <section
        id="contacto"
        style={{
          background: "linear-gradient(135deg, #1f1f1f, #3a3a3a)",
          color: "#fff",
          padding: "5rem 1rem",
        }}
      >
        <div
          style={{
            maxWidth: "1000px",
            margin: "auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3rem",
            alignItems: "center",
          }}
        >
          {/* Bloque de mensaje emocional */}
          <div>
            <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
              ¿Nos quieres hablar?
            </h2>
            <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
              Nosotras no solo vestimos ropa, tejemos memorias. Si tienes algo que
              contar, compartir o proponer, este espacio es tuyo. En{" "}
              <strong>Laurel</strong> escuchamos con respeto, con atención y con
              alma.
            </p>
            <div style={{ marginTop: "2rem" }}>
              <p>
                <strong><MapPin style={{color: "red"}} /> Barrio Laureles, Medellín</strong>
              </p>
              <p>
                <strong><Mail style={{color: "gold"}} /> contacto@laurelresiste.com</strong>
              </p>
              <p>
                <strong><Smartphone style={{color: "skyblue"}} /> +573147958826</strong>
              </p>
            </div>
          </div>

          {/* Formulario creativo en caja oscura */}
          <div className="form-container">
            <h3 className="form-title">Escríbenos directo</h3>
            <form
              onSubmit={enviarMensaje}
              className="contact-form"
              noValidate
            >
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                required
                className="input-text"
                value={formData.nombre}
                onChange={onChangeInputs}
              />
              {errores.nombre && <small style={{ color: "red" }}>{errores.nombre}</small>}

              <input
                type="email"
                name="email"
                placeholder="Tu correo"
                required
                className="input-email"
                value={formData.email}
                onChange={onChangeInputs}
              />
              {errores.email && <small style={{ color: "red" }}>{errores.email}</small>}

              <textarea
                name="mensaje"
                rows="4"
                placeholder="Cuéntanos lo que quieras..."
                required
                className="textarea-message"
                value={formData.mensaje}
                onChange={onChangeInputs}
              />
              {errores.mensaje && <small style={{ color: "red" }}>{errores.mensaje}</small>}

              <button type="submit" disabled={isSubmitting} className="submit-button">
                {isSubmitting ? "Enviando..." : "Enviar mensaje"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contacto;
