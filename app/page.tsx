import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CalendarCheck, ShieldCheck } from "@/components/Icons";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import HighlightsGrid from "@/components/HighlightsGrid";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { ABOUT_PARAGRAPHS, buildWhatsAppUrl } from "@/lib/siteData";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="hero">
          <Image
            src="/images/hero-blueprint.jpg"
            alt="Plano técnico de ingeniería mecánica y procesos"
            fill
            priority
            className="hero-bg-image"
          />
          <div className="hero-overlay" />

          <div className="container hero-content">
            <div className="hero-badge">
              <ShieldCheck size={16} />
              <span>Consultoría en Procesos, Ingeniería, Finanzas y Medio Ambiente</span>
            </div>

            <h1>¡Bienvenidos a MBL Soluciones Integrales!</h1>

            <p className="hero-lead">
              Supera tus desafíos con nuestro apoyo personalizado. Comienza con una evaluación
              inicial gratuita.
            </p>

            <p className="hero-sub">
              Ofrecemos soporte profesional con más de 10 años de experiencia en procesos,
              ingeniería, finanzas y medio ambiente, sin importar si eres una PYME, una gran
              empresa o un particular.
            </p>

            <div className="hero-actions">
              <a href="#contacto" className="btn btn-dark">
                Solicitar evaluación gratuita
                <ArrowRight size={17} />
              </a>
              <a href="#servicios" className="btn btn-outline-dark">
                Descubre más servicios
              </a>
            </div>

            <div className="hero-metrics">
              <div className="metric-card">
                <div className="metric-value">+10 años</div>
                <div className="metric-label">Experiencia industrial y ambiental</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">ISO 14001</div>
                <div className="metric-label">Sistemas de gestión ambiental</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">Six Sigma</div>
                <div className="metric-label">Optimización de procesos y costos</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">Evaluación $0</div>
                <div className="metric-label">Diagnóstico inicial sin costo</div>
              </div>
            </div>
          </div>
        </section>

        {/* Sobre Nosotros */}
        <section id="sobre-nosotros" className="section">
          <div className="container about-grid">
            <div className="about-media">
              <Image
                src="/images/about-analytics.jpg"
                alt="Tableros de control industrial y análisis Six Sigma"
                width={960}
                height={720}
              />
              <div className="about-media-caption">
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.94rem", color: "#f8fafc" }}>
                    Enfoque basado en datos
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                    ISO 14001 · Metodología Six Sigma
                  </div>
                </div>
                <span className="mono-tag">MBL · CL</span>
              </div>
            </div>

            <div>
              <span className="mono-tag">Sobre nosotros</span>
              <h2 className="section-title">Consultoría especializada a tu servicio.</h2>

              <div className="about-paragraphs">
                {ABOUT_PARAGRAPHS.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="pill-list">
                <span className="pill">Norma ISO 14001</span>
                <span className="pill">Metodología Six Sigma</span>
                <span className="pill">Evaluación técnico-económica</span>
                <span className="pill">Acuerdos con proveedores</span>
              </div>

              <Link href="#contacto" className="btn btn-primary">
                Contáctanos
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* Nuestros Servicios */}
        <ServicesSection />

        {/* Destacados */}
        <section id="destacados" className="section">
          <div className="container">
            <div className="section-header">
              <span className="mono-tag">Servicios destacados</span>
              <h2 className="section-title">Áreas clave de impacto</h2>
              <p className="section-subtitle">
                Estrategias prácticas para reducir costos energéticos, tiempos de producción,
                mermas y cargas administrativas de forma sostenible.
              </p>
            </div>

            <div className="highlights-layout">
              <div className="highlights-visual">
                <Image
                  src="/images/destacados-arch.jpg"
                  alt="Estructura arquitectónica e industrial de líneas precisas"
                  fill
                />
              </div>

              <HighlightsGrid />
            </div>
          </div>
        </section>

        {/* Nos Avalan + Consulta Inicial */}
        <section className="section section-surface">
          <div className="container trust-banner">
            <div className="trust-card">
              <div>
                <span className="mono-tag">Respaldo y trayectoria</span>
                <h2 className="section-title" style={{ fontSize: "1.95rem" }}>
                  Nos avalan
                </h2>
                <p className="section-subtitle">
                  Experiencia comprobada trabajando bajo estándares exigentes de calidad,
                  seguridad operacional y sostenibilidad corporativa.
                </p>
              </div>

              <div className="unilever-badge">
                <Award size={26} color="#14b8a6" />
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-jakarta), sans-serif",
                      fontWeight: 800,
                      fontSize: "1.25rem",
                      letterSpacing: "0.02em",
                      color: "#f8fafc",
                    }}
                  >
                    Unilever
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                    Experiencia en procesos y estándares multinacionales
                  </div>
                </div>
              </div>
            </div>

            <div className="cta-card">
              <div>
                <span className="mono-tag">Servicios · Reserva directa</span>
                <h2 className="section-title" style={{ fontSize: "1.95rem" }}>
                  Consulta inicial gratuita
                </h2>
                <p className="section-subtitle">
                  Conversemos sobre tu proyecto, planta o emprendimiento. Evaluamos tus desafíos
                  principales y definimos posibles líneas de acción sin compromiso.
                </p>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a
                  href={buildWhatsAppUrl(
                    "Hola, quiero agendar una consulta inicial gratuita con MBL Soluciones Integrales."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <CalendarCheck size={18} />
                  Reservar ahora por WhatsApp
                </a>
                <Link href="#contacto" className="btn btn-outline-light">
                  Ir al formulario
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="section">
          <div className="container">
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
