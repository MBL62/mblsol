import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Compass,
  Factory,
  Leaf,
} from "@/components/Icons";
import { SERVICES, type ServiceItem } from "@/lib/siteData";

function renderServiceIcon(icon: ServiceItem["icon"]) {
  switch (icon) {
    case "compass":
      return <Compass size={24} />;
    case "factory":
      return <Factory size={24} />;
    case "calculator":
      return <Calculator size={24} />;
    case "leaf":
      return <Leaf size={24} />;
  }
}

export default function ServicesSection() {
  return (
    <section id="servicios" className="section section-surface">
      <div className="container">
        <div className="section-header">
          <span className="mono-tag">Nuestros servicios</span>
          <h2 className="section-title">Soluciones concretas para tu operación</h2>
          <p className="section-subtitle">
            Acompañamos a PYMEs, grandes empresas y particulares desde la evaluación técnica y
            financiera hasta la implementación ambiental y optimización de planta.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <article key={service.id} className="service-card">
              <div>
                <div className="service-top">
                  <span className="mono-tag">{service.code}</span>
                  <div className="service-icon-box">{renderServiceIcon(service.icon)}</div>
                </div>
                <h3>{service.title}</h3>
                <p className="service-summary">{service.summary}</p>
                <ul className="service-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href="/#contacto" className="service-link">
                Solicitar evaluación sobre este servicio
                <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
