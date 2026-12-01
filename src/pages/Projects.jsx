import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import Navbar from "../components/Navbar";
import "./projects.css";

const projects = [
  {
    title: "Mecánicas Ashes of Mind",
    description:
      "Ashes of Mind es un proyecto de terror psicológico que presenta la historia de un protagonista atrapado dentro de un espacio fragmentado, representado como un hospital psiquiátrico abandonado. En este entorno, la realidad se distorsiona constantemente, reflejando recuerdos incompletos, emociones reprimidas y conflictos internos, mientras una entidad desconocida acecha en la oscuridad.",
    image: "images/ashes-of-mind.png",
    imageAlt: "Escena de Ashes of Mind",
    path: "/proyecto1",
  },
  {
    title: "Tidy Up!",
    description:
      "Tidy Up! es un juego de realidad virtual para celulares Android que utiliza un visor Google Cardboard. El jugador conoce al pequeño Timy, un pingüino que necesita ayuda para ordenar su cuarto. Para ayudarlo debe explorar la habitación, encontrar los juguetes desordenados y guardarlos en el cajón.",
    image: "images/tidy-up.png",
    imageAlt: "Logo de Tidy Up!",
    path: "/proyecto2",
  },
  {
    title: "Página Draugr Studios",
    description:
      "Diseño, creación y programación de la pagina web enfocada a los productos de la empresa Draugr Studios.",
    image: "images/pagina-ashes.png",
    imageAlt: "Logo de Tidy Up!",
    path: "/proyecto3",
  },
  {
    title: "Edición de video ExpoMultimedia",
    description:
      "Edicion de audio y video para el evento ExpoMultimedia 2025",
    image: "images/pagina-ashes.png",
    imageAlt: "Logo de Tidy Up!",
    path: "/proyecto4",
  },
  
];

function Projects() {
  return (
    <>
      <Navbar />

      <main className="projects-page">
        <section className="projects-hero">
          <motion.div
            className="projects-intro"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1>Mis proyectos</h1>
            <p>
              ¡Conoce los proyectos que he
              <br />
              desarrollado o en los que he participado!
            </p>
          </motion.div>
          <div className="projects-shape" />
        </section>

        <section className="projects-gallery">
          <h2 className="gallery-title">Proyectos 2026</h2>

          <div className="projects-list">
            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.path}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="project-info">
                  <h2>{project.title}</h2>
                  <div className="project-divider" />
                  <p>{project.description}</p>
                  <Link to={project.path} className="project-button">
                    Explorar Proyecto
                    <ArrowRight size={18} />
                  </Link>
                </div>

                <div className="project-image-container">
                  <img
                    src={`${import.meta.env.BASE_URL}${project.image}`}
                    alt={project.imageAlt}
                    className="project-image"
                    loading="lazy"
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default Projects;
