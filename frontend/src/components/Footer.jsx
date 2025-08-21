// src/components/Footer.jsx
import React from "react";

function Footer() {
  return (
    <footer>
      <div className="footer-container">
        {/* Sobre la marca */}
        <div className="footer-section">
          <h2>Laurel</h2>
          <p>
            Moda con identidad cultural desde el corazón de Laureles, Medellín.
            Viste tu historia. Defiende tu barrio.
          </p>
        </div>

        {/* Enlaces */}
        <div className="footer-section">
          <h3>Enlaces</h3>
          <ul>
            <li><a href="#">Inicio</a></li>
            <li><a href="#">Tienda</a></li>
            <li><a href="#">Nosotros</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="footer-section">
          <h3>Contáctanos</h3>
          <p>📧 contacto@laurel.co</p>
          <p>📱 +573147958826</p>
          <p>📍 Medellín, Laureles</p>
        </div>

        {/* Redes sociales */}
        <div className="footer-section">
          <h3>Síguenos</h3>
          <ul>
            <li>
              <a href="#">Instagram</a>
              <img src="./Laurel_files/instagram.png" alt="Instagram" />
            </li>
            <li>
              <a href="#">Facebook</a>
              <img src="./Laurel_files/facebook-01.png" alt="Facebook" />
            </li>
            <li>
              <a href="#">YouTube</a>
              <img src="./Laurel_files/youtube-01.png" alt="YouTube" />
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom ">
        <p>
          © 2025 Laurel. Todos los derechos reservados. Diseñado desde Medellín.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
