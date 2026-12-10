import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import HighlightsGrid from "@/components/HighlightsGrid";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Road Map Ambiental, optimización de procesos industriales, evaluación de proyectos y fórmulas, y sistemas de gestión ISO 14001.",
};

export default function ServiciosPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section" style={{ paddingBottom: "40px" }}>
          <div className="container">
            <span className="mono-tag">MBL Soluciones Integrales</span>
            <h1 className="section-title" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Nuestros servicios
            </h1>
            <p className="section-subtitle" style={{ maxWidth: "700px" }}>
              Soporte integral en procesos, ingeniería, finanzas y medio ambiente para PYMEs,
              grandes empresas y particulares.
            </p>
          </div>
        </section>

        <ServicesSection />

        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="mono-tag">Áreas destacadas</span>
              <h2 className="section-title">Eficiencia, Optimización, Innovación y Mejora Continua</h2>
            </div>
            <HighlightsGrid />
          </div>
        </section>

        <section className="section section-surface">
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
