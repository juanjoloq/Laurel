import React from "react";
import Navbar from "../components/Navbar";


const Mujer = () => {
  return (
    <>
      {/* Encabezado con carrusel */}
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
                <img src="./Mujer_files/encabezado mujer.jpg"  className="d-block w-100" alt="Banner 1" />
              </div>
              <div className="carousel-item">
                <img src="./Mujer_files/encabezado mujer2  - copia.jpg" className="d-block w-100" alt="Banner 2" />
              </div>
              <div className="carousel-item">
                <img src="./Mujer_files/encabezado mujer3 .jpg" className="d-block w-100" alt="Banner 3" />
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Anterior</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Siguiente</span>
            </button>
          </div>
        </div>
        <Navbar />
      </section>

      {/* Título */}
      <h1 style={{ textAlign: "center" }}>Mujer - Estilo con voz propia</h1>

      {/* Productos */}
      <section id="gris">
        <div id="columna1">
          <img src="./Mujer_files/jhenifer.jpg" alt="Producto 1" />
          <p>
            Camiseta The Win Mujer - Negra
            <br /> Precio regular $130.000 COP
          </p>
          <a href="http://wa.me/573147958826" target="_blank" rel="noreferrer">
            <img src="./Mujer_files/boton-09.png" alt="Comprar" />
          </a>
        </div>
        <div id="columna2">
          <img src="./Mujer_files/mujer.jpg" alt="Producto 2" />
          <p>
            Chaqueta The Win Mujer - Negra
            <br /> Precio regular $130.000 COP
          </p>
          <a href="http://wa.me/573147958826" target="_blank" rel="noreferrer">
            <img  src="./Mujer_files/boton-09.png" alt="Comprar"  />
          </a>
        </div>
        <div id="columna3">
          <img src="./Mujer_files/jhenifer2.jpg" alt="Producto 3" />
          <p>
            Camiseta The Win Mujer - Negra
            <br /> Precio regular $130.000 COP
          </p>
          <a href="http://wa.me/573147958826" target="_blank" rel="noreferrer">
            <img src="./Mujer_files/boton-09.png" alt="Comprar"  />
          </a>
        </div>
        <div id="columna4">
          <img src="./Mujer_files/mariana jimenez.JPG" alt="Producto 4" />
          <p>
            Camiseta The Win Mujer - Blanca
            <br /> Precio regular $130.000 COP
          </p>
          <a href="http://wa.me/573147958826" target="_blank" rel="noreferrer">
            <img src="./Mujer_files/boton-09.png" alt="Comprar"  />
          </a>
        </div>
      </section>

      {/* Nosotras */}
      <section id="blanca">
        <h1 style={{ textAlign: "center" }}>Nosotras</h1>
        <div id="noticia">
          <img src="./Mujer_files/nosotras.jpg" alt="Nosotras" />
        </div>
        <div id="parrafo">
          <p>
            En Laurel consideramos que la vestimenta es una forma de lucha,
            memoria y reivindicación. Como mujeres, somos conscientes de que cada
            prenda que llevamos puesta es un mensaje, una historia y una fuerza
            que va más allá de la moda. Diseñamos con alma, con raíces firmemente
            enraizadas en Laureles, barrio que nos inspira con lo cotidiano, lo
            callejero, lo que se siente y no se olvida.
            <br />
            Nuestra voz está en cada costura. Nos vestimos con actitud, con respeto
            por el pasado y con una mirada firme hacia el futuro. La ropa es una
            extensión de lo que somos: valientes, creativas y conscientes.
            <br />
            "Vestir Laurel es vestir desde la raíz, con memoria y con poder".
          </p>
        </div>
      </section>

      {/* Comentarios */}
      <h1 style={{ textAlign: "center" }}>Comentarios</h1>
      <section id="negra">
        <div className="redes">
          <img src="./Mujer_files/yo.png" alt="Comentario 1" />
          <p>
            Increíble marca, me sentí totalmente identificado con el diseño y el
            mensaje. ¡Volveré por más prendas sin duda!
          </p>
        </div>
        <div className="redes">
          <img src="./Mujer_files/mariana.png"  alt="Comentario 2" />
          <p>
            La calidad de la prenda es excelente y el diseño refleja perfectamente
            la esencia del barrio. ¡Se nota el amor en cada detalle!
          </p>
        </div>
        <div className="redes">
          <img src="./Mujer_files/sofia-01.png" alt="Comentario 3" />
          <p>
            Me encantó la historia detrás de la marca. No es solo ropa, es
            identidad. Felicitaciones por crear algo tan auténtico.
          </p>
        </div>
      </section>
    </>
  );
};

export default Mujer;
