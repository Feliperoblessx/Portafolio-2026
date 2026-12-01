
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Monitor,
  Palette,
  Layout
} from "lucide-react";

import Navbar from "../components/Navbar";
import "./proyecto3.css";

// IMÁGENES DEL CARRUSEL
const galleryImages = [
  {
    src: "proceso-01.png",
    alt: "Captura del proyecto Paginadraugr 1",
  },
  {
    src: "proceso-02.png",
    alt: "Captura del proyecto Paginadraugr 2",
  },
  {
    src: "proceso-03.png",
    alt: "Captura del proyecto Paginadraugr 3",
  },
  {
    src: "proceso-04.png",
    alt: "Captura del proyecto Paginadraugr 4",
  },
];

function Proyecto3() {

  // CONTROL DEL CARRUSEL
  const [currentImage, setCurrentImage] = useState(0);

  // IMAGEN ANTERIOR
  const previousImage = () => {
    setCurrentImage((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  };

  // IMAGEN SIGUIENTE
  const nextImage = () => {
    setCurrentImage((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  };

  return (
    <>
      <Navbar />

      <main className="ashes-page">

        {/* =================================
            PRIMERA SECCIÓN DEL PROYECTO
        ================================= */}

        <section className="ashes-hero">

          {/* INFORMACIÓN DEL PROYECTO */}
          <motion.div
            className="ashes-intro"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >

            <div className="project-title">
              <h1>Pagina Draugr Studio</h1>
            </div>

            <p>
              El proyecto consiste en el diseño y desarrollo integral de la página web 
              de Draugr Studios, concebida como una plataforma digital para presentar 
              la identidad del estudio, sus proyectos audiovisuales y de videojuegos, 
              así como los productos y experiencias que forman parte de su universo creativo.
            </p>

          </motion.div>

          {/* PORTÁTIL */}
          <motion.div
            className="ashes-laptop"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >

            {/* IMAGEN DEL COMPUTADOR */}
            <img
              className="ashes-laptop-image"
              src={`${import.meta.env.BASE_URL}images/laptop.png`}
              alt="Portátil ASUS TUF Gaming"
            />

            {/* PANTALLA INTERACTIVA */}
            <div className="ashes-screen">

              {/* BARRA DEL NAVEGADOR */}
              <div className="ashes-browser-header">

                <div className="ashes-browser-tab">
                  <span>Feliperoblessx</span>
                </div>

                <div className="ashes-browser-address">
                  feliperoblessx.dev
                </div>

              </div>

              {/* GALERÍA */}
              <div className="ashes-gallery">

                <h2>Galería</h2>

                <div className="carousel">

                  {/* BOTÓN ANTERIOR */}
                  <button
                    className="carousel-arrow previous"
                    onClick={previousImage}
                    aria-label="Imagen anterior"
                  >
                    <ChevronLeft />
                  </button>

                  {/* IMAGEN ACTUAL */}
                  <div className="carousel-image-container">

                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentImage}
                        src={
                          `${import.meta.env.BASE_URL}images/projects/paginadraugr/gallery/` +
                          galleryImages[currentImage].src
                        }
                        alt={galleryImages[currentImage].alt}
                        className="carousel-image"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    </AnimatePresence>

                  </div>

                  {/* BOTÓN SIGUIENTE */}
                  <button
                    className="carousel-arrow next"
                    onClick={nextImage}
                    aria-label="Imagen siguiente"
                  >
                    <ChevronRight />
                  </button>

                </div>

                {/* INDICADORES */}
                <div className="carousel-indicators">

                  {galleryImages.map((image, index) => (
                    <button
                      key={image.src}
                      className={
                        `carousel-dot ${
                          currentImage === index ? "selected" : ""
                        }`
                      }
                      onClick={() => setCurrentImage(index)}
                      aria-label={`Ver imagen ${index + 1}`}
                    />
                  ))}

                </div>

              </div>

            </div>

          </motion.div>

        </section>


{/* =================================
    INFORMACIÓN DEL PROYECTO
================================= */}

<section className="ashes-details">

  {/* TARJETA PRINCIPAL */}
  <motion.article
    className="sanity-card"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6 }}
  >

    <div className="sanity-info">

      <div className="sanity-heading">
        <Monitor size={30} />
        <h2>Diseño e implementación</h2>
      </div>

      <div className="sanity-divider"></div>

      <p>
        La plataforma fue desarrollada desde cero, abarcando la planificación de su estructura, el diseño de interfaces, la implementación de sus diferentes secciones y la integración de funcionalidades interactivas. Para su construcción se utilizaron tecnologías como React, JavaScript y CSS, complementadas con herramientas y servicios externos para la gestión y publicación de contenidos.
      </p>

    </div>

    <div className="sanity-image-container">
      
    </div>

  </motion.article>


  {/* TARJETAS INFERIORES */}
  <div className="sanity-columns">

    {/* OBJETIVO DEL PROYECTO */}
    <motion.article
      className="sanity-text-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >

      <div className="sanity-heading">
        <Layout size={25} />
        <h2>Objetivo de diseño</h2>
      </div>

      <div className="sanity-divider"></div>

      <p>
        Se buscó establecer un equilibrio entre la presentación visual de sus proyectos y la funcionalidad del sitio, facilitando el acceso a la información, los contenidos multimedia y las experiencias interactivas. Asimismo, se planteó una estructura que permitiera organizar los diferentes contenidos del estudio dentro de un mismo entorno digital.
      </p>

    </motion.article>


    {/* IDENTIDAD VISUAL */}
    <motion.article
      className="sanity-text-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.15 }}
    >

      <div className="sanity-heading">
        <Palette size={25} />
        <h2>Diseño General</h2>
      </div>

      <div className="sanity-divider"></div>

      <p>
        La propuesta visual se fundamenta en una estética oscura y atmosférica, inspirada en los elementos visuales propios del género de terror psicológico. Para ello, se implementó una composición basada en contrastes, fondos oscuros, recursos gráficos personalizados y una jerarquía tipográfica que refuerza la identidad del estudio.

      </p>

    </motion.article>

  </div>

  {/* BOTÓN A BEHANCE */}
  <div className="sanity-behance">

    <a
      href="https://www.behance.net/gallery/259299121/Proyecto-3-Pagina-web-Draugr-Studio"
      target="_blank"
      rel="noopener noreferrer"
      className="behance-button"
    >
      Ver desarrollo completo en Behance
      <ArrowRight size={16} />
    </a>

  </div>

</section> 
      </main>
    </>
  );
}

export default Proyecto3;
