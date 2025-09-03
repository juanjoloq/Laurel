// src/components/Footer.jsx
import React from "react";
import { Instagram, Facebook, Youtube, Mail, Smartphone, MapPin} from 'lucide-react';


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
          <p><Mail /> contacto@laurel.co</p>
          <p><Smartphone /> +573147958826</p>
          <p><MapPin /> Medellín, Laureles</p>
        </div>

        {/* Redes sociales */}
        <div className="footer-section">
          <h3>Síguenos</h3>
          <ul>
            <li>
            <a href="https://www.instagram.com">
              <Instagram /> Instagram 
            </a>
          </li>
          <li>
            <a href="https://www.facebook.com">
              <Facebook /> Facebook 
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com">
              <Youtube /> YouTube 
            </a>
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
