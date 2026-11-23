import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Mail, Globe, ArrowRight, ArrowUpRight } from "lucide-react";

import Navbar from "../components/Navbar";
import "./contact.css";

/* =================================
   DATOS DE CONTACTO
   (cámbialos aquí y se actualiza toda la página)
================================= */

const EMAIL = "feliperoblessx@gmail.com";

// TODO: reemplaza TU-USUARIO por tus perfiles reales
const SOCIALS = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/TU-USUARIO",
    icon: "linkedin",
  },
  {
    name: "Behance",
    url: "https://www.behance.net/TU-USUARIO",
    icon: "behance",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/TU-USUARIO",
    icon: "instagram",
  },
];

/* =================================
   ÍCONOS DE REDES
   (lucide-react ya no incluye logos de marcas,
   por eso van como SVG propios)
================================= */

function SocialIcon({ type }) {
  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  if (type === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="17.7" cy="6.3" r="0.6" fill="currentColor" />
      </svg>
    );
  }

  // Behance: se dibuja como texto
  return (
    <span className="behance-mark" aria-hidden="true">
      Bē
    </span>
  );
}

/* =================================
   PÁGINA
================================= */

function Contact() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    asunto: "",
    mensaje: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setSent(false);
  };

  /*
    GitHub Pages es un hosting estático: no puede recibir ni guardar
    formularios. Por eso el botón abre el correo del visitante con el
    mensaje ya escrito (mailto:). Si más adelante quieres envío directo,
    se puede cambiar esta función por un servicio como Formspree.
  */
  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = form.asunto.trim() || `Mensaje de ${form.nombre.trim()}`;
    const body =
      `Nombre: ${form.nombre.trim()}\n` +
      `Correo: ${form.correo.trim()}\n\n` +
      form.mensaje.trim();

    window.location.href =
      `mailto:${EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  return (
    <>
      <Navbar />

      <main className="contact-page">

        {/* PRESENTACIÓN + REDES */}
        <section className="contact-hero">

          <motion.div
            className="contact-intro"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1>Contáctame</h1>

            <p>
              ¿Tienes una idea, un proyecto o te gustaría colaborar
              conmigo? Hablemos y creemos algo increíble juntos.
            </p>
          </motion.div>

          <motion.ul
            className="contact-socials"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {SOCIALS.map((social) => (
              <li key={social.name}>
                <a
                  className="social-card"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon type={social.icon} />
                  <span className="social-name">
                    {social.name}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </motion.ul>

        </section>

        {/* FORMULARIO + OTRAS FORMAS DE CONTACTO */}
        <section className="contact-main">

          {/* FORMULARIO */}
          <div className="contact-panel contact-form-panel">

            <header className="panel-header">
              <Mail size={38} strokeWidth={1.5} aria-hidden="true" />
              <h2>Envíame un mensaje</h2>
            </header>

            <form className="contact-form" onSubmit={handleSubmit}>

              <input
                type="text"
                name="nombre"
                placeholder="Nombre"
                aria-label="Nombre"
                autoComplete="name"
                value={form.nombre}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="correo"
                placeholder="Correo electrónico"
                aria-label="Correo electrónico"
                autoComplete="email"
                value={form.correo}
                onChange={handleChange}
                required
              />

              <input
                className="field-full"
                type="text"
                name="asunto"
                placeholder="Asunto"
                aria-label="Asunto"
                value={form.asunto}
                onChange={handleChange}
              />

              <textarea
                className="field-full"
                name="mensaje"
                placeholder="Mensaje"
                aria-label="Mensaje"
                rows={4}
                value={form.mensaje}
                onChange={handleChange}
                required
              />

              <div className="form-actions field-full">
                <button type="submit" className="contact-submit">
                  Enviar mensaje
                  <ArrowRight size={19} aria-hidden="true" />
                </button>

                <p className="form-status" role="status" aria-live="polite">
                  {sent
                    ? "Se abrió tu aplicación de correo con el mensaje listo para enviar."
                    : ""}
                </p>
              </div>

            </form>
          </div>

          {/* OTRAS FORMAS DE CONTACTO */}
          <div className="contact-panel contact-info-panel">

            <header className="panel-header">
              <h2>Otras formas de contacto</h2>
            </header>

            <ul className="contact-info-list">

              <li className="contact-info-item">
                <span className="info-icon">
                  <Mail size={30} strokeWidth={1.4} aria-hidden="true" />
                </span>
                <div>
                  <h3>Correo electrónico</h3>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
              </li>

              <li className="contact-info-item">
                <span className="info-icon">
                  <Globe size={30} strokeWidth={1.4} aria-hidden="true" />
                </span>
                <div>
                  <h3>Portafolio</h3>
                  <Link to="/">feliperoblessx.dev</Link>
                </div>
              </li>

            </ul>
          </div>

        </section>

      </main>
    </>
  );
}

export default Contact;