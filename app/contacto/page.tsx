import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contáctanos por correo o WhatsApp para coordinar tu evaluación inicial gratuita con MBL Soluciones Integrales.",
};

export default function ContactoPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section">
          <div className="container">
            <div style={{ marginBottom: "40px" }}>
              <span className="mono-tag">MBL Soluciones Integrales</span>
              <h1 className="section-title" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                Contacto
              </h1>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
