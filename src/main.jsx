import React from 'react';
import { createRoot } from 'react-dom/client';
import { Scale, Phone, Mail, Instagram, MapPin, Clock, Shield, Briefcase, FileText, Users } from 'lucide-react';
import './styles.css';

function App() {
  const servicios = [
    { titulo: 'Derecho Penal', icono: Scale, texto: 'Defensa técnica y estrategia jurídica en causas penales.' },
    { titulo: 'Excarcelaciones', icono: Shield, texto: 'Presentaciones urgentes y asistencia inmediata.' },
    { titulo: 'Indagatorias', icono: FileText, texto: 'Acompañamiento, preparación y defensa en audiencias.' },
    { titulo: 'Allanamientos', icono: Briefcase, texto: 'Intervención inmediata ante medidas judiciales.' },
    { titulo: 'Violencia de Género', icono: Users, texto: 'Asesoramiento y actuación profesional en causas vinculadas.' },
    { titulo: 'Sucesiones', icono: FileText, texto: 'Tramitación y asesoramiento legal sucesorio.' },
    { titulo: 'Asesoramiento Legal', icono: Scale, texto: 'Consultas jurídicas personalizadas y confidenciales.' },
  ];

  return (
    <div className="site">
      <div className="topbar">
        <div className="container topbar-inner">
          <span><MapPin size={15} /> CABA · Federal · Provincia</span>
          <span><Phone size={15} /> +54 9 11 5059-1684</span>
          <span><Mail size={15} /> estudio.mollo.asoc@gmail.com</span>
          <a href="https://www.instagram.com/consultoriojuridico.jm" target="_blank" rel="noreferrer"><Instagram size={15} /> @consultoriojuridico.jm</a>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <a href="#inicio" className="brand">
            <img src="/logo-estudio.jpg" alt="Mollo & Asociados" />
            <div>
              <strong>Consultorio Jurídico<br />Mollo & Asociados</strong>
              <span>Defensa Penal Estratégica</span>
            </div>
          </a>

          <nav className="nav">
            <a href="#inicio">Inicio</a>
            <a href="#estudio">El Estudio</a>
            <a href="#servicios">Áreas de Práctica</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <a className="btn btn-dark" href="https://wa.me/5491150591684" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Derecho Penal · Atención urgente 24 hs</p>
              <h1>Defensa penal estratégica, seria y personalizada.</h1>
              <p className="hero-text">
                Consultorio Jurídico Mollo & Asociados brinda asesoramiento legal y defensa técnica en CABA, fuero Federal y Provincia de Buenos Aires.
              </p>
              <div className="actions">
                <a className="btn btn-gold" href="https://wa.me/5491150591684" target="_blank" rel="noreferrer">Consultar por WhatsApp</a>
                <a className="btn btn-outline" href="#servicios">Ver áreas de práctica</a>
              </div>
              <div className="trust-row">
                <span><Clock size={18} /> Urgencias 24 hs</span>
                <span><Shield size={18} /> Confidencialidad</span>
                <span><Scale size={18} /> Estrategia jurídica</span>
              </div>
            </div>

            <div className="hero-image-card">
              <img src="/juan-jose-mollo.jpeg" alt="Juan Jose Mollo Freytas" />
              <div className="lawyer-card">
                <strong>Juan Jose Mollo Freytas</strong>
                <span>Abogado · Derecho Penal</span>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="section services-section">
          <div className="container">
            <div className="section-title centered">
              <p>Áreas de práctica</p>
              <h2>Asistencia jurídica clara y directa</h2>
            </div>
            <div className="services-grid">
              {servicios.map(({ titulo, texto, icono: Icon }) => (
                <article className="service-card" key={titulo}>
                  <Icon size={30} />
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="estudio" className="section about-section">
          <div className="container about-grid">
            <div>
              <div className="section-title">
                <p>El Estudio</p>
                <h2>Autoridad, seriedad y respuesta inmediata.</h2>
              </div>
              <p>
                Consultorio Jurídico Mollo & Asociados ofrece defensa penal estratégica, atención personalizada y asesoramiento legal con disponibilidad según la necesidad del cliente.
              </p>
              <p>
                El estudio actúa en CABA, fuero Federal y Provincia de Buenos Aires, priorizando la confidencialidad, la claridad y la intervención oportuna.
              </p>
            </div>

            <div className="credentials">
              <h3>Matrículas</h3>
              <p>T° 76 F° 467 C.P.A.C.F.</p>
              <p>T° XXXIV F° 73 C.A.S.I.</p>
              <p>T° 601 F° 410 Cámara Federal de Apelaciones de La Plata</p>
              <hr />
              <p><strong>Dirección:</strong> Pueyrredón 480 Piso 14 Oficina 91</p>
              <p><strong>Atención:</strong> urgencias 24 horas y disponibilidad según el cliente.</p>
            </div>
          </div>
        </section>

        <section id="contacto" className="contact-section">
          <div className="container contact-grid">
            <div>
              <h2>¿Necesitás asesoramiento legal penal?</h2>
              <p>Contactá al estudio por WhatsApp para recibir orientación inmediata y confidencial.</p>
            </div>
            <a className="btn btn-gold" href="https://wa.me/5491150591684" target="_blank" rel="noreferrer">Escribir por WhatsApp</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="footer-brand">
              <img src="/logo-estudio.jpg" alt="Logo" />
              <strong>Mollo & Asociados</strong>
            </div>
            <p>Defensa penal estratégica en CABA, fuero Federal y Provincia.</p>
          </div>
          <div>
            <h4>Contacto</h4>
            <p>WhatsApp: +54 9 11 5059-1684</p>
            <p>estudio.mollo.asoc@gmail.com</p>
            <p>@consultoriojuridico.jm</p>
          </div>
          <div>
            <h4>Dirección</h4>
            <p>Pueyrredón 480</p>
            <p>Piso 14 Oficina 91</p>
          </div>
        </div>
        <div className="container copyright">© Consultorio Jurídico Mollo & Asociados. Todos los derechos reservados.</div>
      </footer>

      <a className="floating-whatsapp" href="https://wa.me/5491150591684" target="_blank" rel="noreferrer">WhatsApp</a>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
