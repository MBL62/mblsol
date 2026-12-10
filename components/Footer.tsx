import Link from "next/link";
import { Mail, MapPin, Phone } from "@/components/Icons";
import BrandLogo from "@/components/BrandLogo";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/siteData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo compact />
            <p
              style={{
                marginTop: "16px",
                color: "#94a3b8",
                fontSize: "0.92rem",
                maxWidth: "360px",
              }}
            >
              Soporte profesional con más de 10 años de experiencia en procesos industriales,
              ingeniería, evaluación de proyectos, Six Sigma y gestión ambiental ISO 14001.
            </p>
          </div>

          <div>
            <div className="footer-heading">Navegación</div>
            <ul className="footer-links">
              <li>
                <Link href="/">Inicio</Link>
              </li>
              <li>
                <Link href="/#sobre-nosotros">Sobre nosotros</Link>
              </li>
              <li>
                <Link href="/servicios">Nuestros servicios</Link>
              </li>
              <li>
                <Link href="/#destacados">Destacados</Link>
              </li>
              <li>
                <Link href="/contacto">Contacto</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Contacto directo</div>
            <ul className="footer-links">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
                >
                  <Phone size={15} color="#14b8a6" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
                >
                  <Mail size={15} color="#14b8a6" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <MapPin size={15} color="#14b8a6" />
                {SITE_CONFIG.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {currentYear} {SITE_CONFIG.name}. Todos los derechos reservados.
          </span>
          <span>{SITE_CONFIG.domain}</span>
        </div>
      </div>
    </footer>
  );
}
