// src/pages/Home.jsx
import React from "react";
import "../estilos.css";
import Navbar from "../components/Navbar";


function Laurel() {
  return (
    <div>
      {/* 🖼️ Carrusel */}
      <section id="encabezado">
        <div id="banner">
          <div
            id="carouselExampleIndicators"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>

            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src="./Laurel_files/encabezado.jpg"
                  className="d-block w-100"
                  alt="Banner 1"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="./Laurel_files/encabezado2.jpg"
                  className="d-block w-100"
                  alt="Banner 2"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="./Laurel_files/encabezado33 - copia.jpg"
                  className="d-block w-100"
                  alt="Banner 3"
                />
              </div>
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>

            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>

        <Navbar />
      </section>

      {/* 🛍️ Productos */}
      <section
        id="gris"
        className="d-flex flex-wrap justify-content-center p-4"
      >
        <div id="columnas" className="text-center m-3">
          <img id="columnas-imagen" src="./Laurel_files/columna1.jpg" alt="Producto 1" />
          <p>
            Over The Win Mujer - Amarillo/Negro
            <br />
            Precio regular $130.000 COP
          </p>
          <a href="http://wa.me/573147958826" target="_blank" rel="noreferrer">
            <img
              src="./Laurel_files/boton-09.png"
              alt="Comprar"
            />
          </a>
        </div>

        <div id="columnas" className="text-center m-3">
          <img id="columnas-imagen" src="./Laurel_files/santi.jpg" alt="Producto 2" />
          <p>
            Chaqueta The Win Hombre - Negra
            <br />
            Precio regular $130.000 COP
          </p>
          <a href="http://wa.me/573147958826" target="_blank" rel="noreferrer">
            <img
              src="./Laurel_files/boton-09.png"
              alt="Comprar"
              className="img-fluid"
            />
          </a>
        </div>

        <div id="columnas" className="text-center m-3">
          <img id="columnas-imagen" src="./Laurel_files/neve.jpg" alt="Producto 3" />
          <p>
            Oversized The Win Hombre - Negra
            <br />
            Precio regular $130.000 COP
          </p>
          <a href="http://wa.me/573147958826" target="_blank" rel="noreferrer">
            <img
              src="./Laurel_files/boton-09.png"
              alt="Comprar"
              className="img-fluid"
            />
          </a>
        </div>

        <div id="columnas" className="text-center m-3">
          <img id="columnas-imagen" src="./Laurel_files/jheni.jpg" alt="Producto 4" />
          <p>
            Oversized The Win Mujer - Negra
            <br />
            Precio regular $130.000 COP
          </p>
          <a href="http://wa.me/573147958826" target="_blank" rel="noreferrer">
            <img
              src="./Laurel_files/boton-09.png"
              alt="Comprar"
              className="img-fluid"
            />
          </a>
        </div>
      </section>

      {/* 👀 Visión */}
      <h1 id="blancah1" className="text-center">Visión</h1>
      <section id="blanca">
        <div className="text-center my-4">
          <img src="./Laurel_files/Nosto.jpg" alt="Local y Nosotros" />
        </div>

        <div id="parrafo" className="p-3">
          <p>
            En Laurel somos conscientes de que la ropa es capaz de hablar. No
            solo se trata de lo que uno se pone, sino de lo que uno es. Por eso,
            cada prenda surge de un proceso consciente donde se entrelaza el
            diseño con lo que se recuerda, el barrio y la voz de los que luchan
            para no ser olvidados. Encuentro la inspiración en Laureles, uno de
            los barrios más característicos de Medellín, transformando calles,
            árboles, ladrillos y relatos en prendas con alma. Nos mueve la
            necesidad de crear una vestimenta que se conecte con la raíz, lo
            cotidiano, el orgullo de pertenecer a una historia viva. Vestir
            LAUREL es vestir tu manera de ser. Es reconocer de qué lugar
            provienes, y proyectarlo enérgicamente, que se note la actitud, que
            se sienta el respeto.
          </p>
        </div>
      </section>

      {/* 💬 Comentarios */}
      <h1 id="negrah1">Comentarios</h1>
      <section
        id="negra"
      >
        <div className="redes text-center m-3">
          <img src="./Laurel_files/yo.png" alt="Comentario 1" />
          <p>
            Increíble marca, me sentí totalmente identificado con el diseño y el
            mensaje. ¡Volveré por más prendas sin duda!
          </p>
        </div>

        <div className="redes text-center m-3">
          <img src="./Laurel_files/mariana.png" alt="Comentario 2" />
          <p>
            La calidad de la prenda es excelente y el diseño refleja
            perfectamente la esencia del barrio. ¡Se nota el amor en cada
            detalle!
          </p>
        </div>

        <div className="redes text-center m-3">
          <img src="./Laurel_files/sofia-01.png" alt="Comentario 3" />
          <p>
            Me encantó la historia detrás de la marca. No es solo ropa, es
            identidad. Felicitaciones por crear algo tan auténtico.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Laurel;
