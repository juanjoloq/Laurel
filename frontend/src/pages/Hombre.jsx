import React, { useState } from "react";
import Navbar from "../components/Navbar";

const productos = [
  {
    id: 1,
    categoria: "hombre",
    nombre: "Chaqueta The Win Hombre - Negra",
    precio: "130.000 COP",
    img: "./Hombre_files/santi2.jpg",
  },
  {
    id: 2,
    categoria: "hombre",
    nombre: "Camisa The Win Hombre - Negra",
    precio: "130.000 COP",
    img: "./Hombre_files/Luis.jpg",
  },
  {
    id: 3,
    categoria: "hombre",
    nombre: "Chaqueta The Win Hombre - Negra",
    precio: "130.000 COP",
    img: "./Hombre_files/yo.jpg",
  },
  {
    id: 4,
    categoria: "hombre",
    nombre: "Camisa The Win Hombre - Negra",
    precio: "130.000 COP",
    img: "./Hombre_files/luis2.jpg",
  },
];

const Hombre = () => {
  const [busqueda, setBusqueda] = useState("");

  // Filtrar productos según lo que el usuario escribe
  const productosFiltrados = productos.filter((prod) =>
    prod.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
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
                <img
                  src="./Hombre_files/encabezado hombre.jpg"
                  className="d-block w-100"
                  alt="Banner 1"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="./Hombre_files/hombre.jpg"
                  className="d-block w-100"
                  alt="Banner 2"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="./Hombre_files/encabezado2.jpg"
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
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
        <Navbar />
      </section>

      {/* Título */}
      <h1 className="text-center">Hombre – Estilo que deja huella</h1>

      {/* Input de búsqueda */}
      <div className="d-flex justify-content-center my-4">
        <input
          type="text"
          placeholder="Buscar producto por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{ padding: "10px", width: "300px", fontSize: "16px" }}
        />
      </div>

      {/* Mostrar productos filtrados */}
      <section id="gris" className="d-flex flex-wrap justify-content-center p-4">
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((producto) => (
            <div key={producto.id} className="columnas text-center m-3">
              <img
                className="columnas-imagen img-fluid"
                src={producto.img}
                alt={producto.nombre}
              />
              <p>
                {producto.nombre}
                <br />
                Precio regular ${producto.precio}
              </p>
              <a href="http://wa.me/573147958826" target="_blank" rel="noreferrer">
                <img
                  src="./Hombre_files/boton-09.png"
                  alt="Comprar"
                  className="img-fluid"
                />
              </a>
            </div>
          ))
        ) : (
          <p>No se encontraron productos que coincidan con la búsqueda.</p>
        )}
      </section>

      {/* Nosotros */}
      <h1 id="blancah1">Nosotros</h1>
      <section id="blanca">
        <div id="noticia">
          <img src="./Hombre_files/Nosotross.jpg" alt="Nosotros" />
        </div>
        <div id="parrafo">
          <p>
            Como hombres conscientes, sabemos que cada prenda que usamos habla
            por nosotros, lleva una historia y una fuerza que no se rinde.
            Diseñamos con carácter, desde la calle que habitamos y respetamos:
            Laureles. Este barrio nos inspira a crear con propósito, desde lo
            que se vive, lo que se recuerda y lo que no se deja borrar. Cada
            costura lleva intención. Nos vestimos con memoria, con respeto por
            quienes nos antecedieron y con la decisión firme de marcar el
            presente. Sabemos que lo que llevamos puesto es más que moda: es
            identidad, es rebeldía, es causa. "Vestir Laurel es vestir con raíz,
            con historia y con convicción."
          </p>
        </div>
      </section>

      {/* Comentarios */}
      <h1 id="negrah1">Comentarios</h1>
      <section id="negra">
        <div className="redes">
          <img src="./Hombre_files/yo.png" alt="Comentario 1" />
          <p>
            Increíble marca, me sentí totalmente identificado con el diseño y el
            mensaje. ¡Volveré por más prendas sin duda!
          </p>
        </div>
        <div className="redes">
          <img src="./Hombre_files/mariana.png" alt="Comentario 2" />
          <p>
            La calidad de la prenda es excelente y el diseño refleja
            perfectamente la esencia del barrio. ¡Se nota el amor en cada
            detalle!
          </p>
        </div>
        <div className="redes">
          <img src="./Hombre_files/sofia-01.png" alt="Comentario 3" />
          <p>
            Me encantó la historia detrás de la marca. No es solo ropa, es
            identidad. Felicitaciones por crear algo tan auténtico.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Hombre;
