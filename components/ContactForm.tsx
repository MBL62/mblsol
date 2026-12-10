"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, Send } from "@/components/Icons";
import {
  SERVICES,
  SITE_CONFIG,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from "@/lib/siteData";

interface ContactFormProps {
  defaultService?: string;
}

export default function ContactForm({ defaultService = "" }: ContactFormProps) {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [servicio, setServicio] = useState(defaultService || "Evaluación inicial gratuita");
  const [mensaje, setMensaje] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const buildInquiryText = () => {
    const fullName = [nombre.trim(), apellido.trim()].filter(Boolean).join(" ") || "Cliente";
    return [
      `Hola MBL Soluciones Integrales, soy ${fullName}.`,
      email.trim() ? `Mi correo: ${email.trim()}` : null,
      `Servicio de interés: ${servicio}`,
      mensaje.trim() ? `Detalle: ${mensaje.trim()}` : "Quisiera coordinar una evaluación inicial gratuita.",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmitWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) {
      setFeedback("Por favor ingresa al menos tu nombre para preparar el mensaje.");
      return;
    }
    const url = buildWhatsAppUrl(buildInquiryText());
    window.open(url, "_blank", "noopener,noreferrer");
    setFeedback("Se abrió WhatsApp con tu consulta lista para enviar.");
  };

  const handleSendEmail = () => {
    if (!nombre.trim() || !email.trim()) {
      setFeedback("Ingresa tu nombre y correo electrónico para abrir tu cliente de correo.");
      return;
    }
    const subject = `Consulta MBL Soluciones — ${servicio}`;
    const mailto = buildMailtoUrl(subject, buildInquiryText());
    window.location.href = mailto;
    setFeedback(`Abriendo tu aplicación de correo hacia ${SITE_CONFIG.email}.`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="contact-grid">
      <div>
        <span className="mono-tag">Hablemos</span>
        <h2 className="section-title">Comienza con tu evaluación inicial gratuita</h2>
        <p className="section-subtitle">
          Siéntete libre de escribirnos sin costo a nuestro correo o a través de WhatsApp.
          Respondemos de forma directa para PYMEs, grandes empresas y particulares.
        </p>

        <div className="contact-info-list">
          <div className="contact-info-card">
            <div className="contact-info-left">
              <div className="service-icon-box">
                <Phone size={20} />
              </div>
              <div>
                <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>Teléfono / WhatsApp</div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontWeight: 700, color: "#f8fafc" }}
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm"
            >
              Chatear
            </a>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-left">
              <div className="service-icon-box">
                <Mail size={20} />
              </div>
              <div>
                <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>Correo electrónico</div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  style={{ fontWeight: 700, color: "#f8fafc" }}
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn btn-outline-light btn-sm"
              aria-label="Copiar correo electrónico"
            >
              {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
              {copiedEmail ? "Copiado" : "Copiar"}
            </button>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-left">
              <div className="service-icon-box">
                <MapPin size={20} />
              </div>
              <div>
                <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>Ubicación</div>
                <div style={{ fontWeight: 700, color: "#f8fafc" }}>{SITE_CONFIG.location}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <form className="contact-form-card" onSubmit={handleSubmitWhatsApp}>
        <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "6px" }}>
          Envíanos tu consulta
        </h3>
        <p style={{ fontSize: "0.9rem", color: "#94a3b8", marginBottom: "22px" }}>
          Completa tus datos y elige enviar directamente por WhatsApp o por correo electrónico.
        </p>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contact-nombre">Nombre *</label>
            <input
              id="contact-nombre"
              type="text"
              className="form-control"
              placeholder="Tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact-apellido">Apellido</label>
            <input
              id="contact-apellido"
              type="text"
              className="form-control"
              placeholder="Tu apellido"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contact-email">Email *</label>
            <input
              id="contact-email"
              type="email"
              className="form-control"
              placeholder="nombre@empresa.cl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact-servicio">Servicio de interés</label>
            <select
              id="contact-servicio"
              className="form-control"
              value={servicio}
              onChange={(e) => setServicio(e.target.value)}
            >
              <option value="Evaluación inicial gratuita">Evaluación inicial gratuita</option>
              {SERVICES.map((item) => (
                <option key={item.id} value={item.title}>
                  {item.title}
                </option>
              ))}
              <option value="Otro requerimiento">Otro requerimiento</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-mensaje">Mensaje</label>
          <textarea
            id="contact-mensaje"
            rows={4}
            className="form-control"
            placeholder="Cuéntanos brevemente tu desafío operativo, proyecto o requerimiento ambiental..."
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            <MessageCircle size={18} />
            Enviar por WhatsApp
          </button>
          <button type="button" onClick={handleSendEmail} className="btn btn-outline-light">
            <Send size={17} />
            Enviar por Correo
          </button>
        </div>

        {feedback && <div className="form-feedback">{feedback}</div>}
      </form>
    </div>
  );
}
