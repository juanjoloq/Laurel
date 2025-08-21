import React from "react";
import Navbar from "../components/Navbar";

const Contacto = () => {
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
              <strong>📍 Barrio Laureles, Medellín</strong>
            </p>
            <p>
              <strong>📧 contacto@laurelresiste.com</strong>
            </p>
            <p>
              <strong>📱 +573147958826</strong>
            </p>
          </div>
        </div>

        {/* Formulario creativo en caja oscura */}
        <div
          style={{
            backgroundColor: "#2b2b2b",
            padding: "2rem",
            borderRadius: "1rem",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
          }}
        >
          <h3
            style={{
              fontSize: "1.5rem",
              marginBottom: "1.5rem",
              color: "#42573d",
            }}
          >
            Escríbenos directo
          </h3>
          <form
            action="https://formspree.io/f/xwpbyyrk"
            method="POST"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <input
              type="text"
              name="nombre"
              placeholder="Tu nombre"
              required
              style={{
                padding: "0.8rem",
                border: "none",
                borderRadius: "0.5rem",
                backgroundColor: "#444",
                color: "#fff",
              }}
            />
            <input
              type="email"
              name="email"
              placeholder="Tu correo"
              required
              style={{
                padding: "0.8rem",
                border: "none",
                borderRadius: "0.5rem",
                backgroundColor: "#444",
                color: "#fff",
              }}
            />
            <textarea
              name="mensaje"
              rows="4"
              placeholder="Cuéntanos lo que quieras..."
              required
              style={{
                padding: "0.8rem",
                border: "none",
                borderRadius: "0.5rem",
                backgroundColor: "#444",
                color: "#fff",
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: "#42573d",
                color: "#1f1f1f",
                fontWeight: "bold",
                padding: "0.8rem",
                border: "none",
                borderRadius: "0.5rem",
                cursor: "pointer",
              }}
            >
              Enviar mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
    </>
  );
};

export default Contacto;
