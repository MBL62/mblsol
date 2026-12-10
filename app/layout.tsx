import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/siteData";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "MBL Soluciones Integrales | Consultoría en Procesos, Ingeniería y Medio Ambiente",
    template: "%s | MBL Soluciones Integrales",
  },
  description:
    "Más de 10 años de experiencia en optimización de procesos industriales, ingeniería, finanzas, norma ISO 14001 y metodología Six Sigma en Chile. Solicita una evaluación inicial gratuita.",
  keywords: [
    "MBL Soluciones Integrales",
    "mblsol.cl",
    "consultoría procesos industriales Chile",
    "ISO 14001 Chile",
    "Six Sigma consultoría",
    "evaluación de proyectos ingeniería",
    "optimización energética",
    "plan maestro medio ambiente",
    "PYMEs Chile",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "MBL Soluciones Integrales | Consultoría Especializada",
    description:
      "Maximizando eficiencia y reduciendo costos con enfoque en procesos seguros y ambientalmente responsables. Evaluación inicial gratuita.",
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.email,
    telephone: `+${SITE_CONFIG.phoneRaw}`,
    areaServed: "CL",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Región Metropolitana",
      addressCountry: "CL",
    },
    description:
      "Consultoría profesional en procesos industriales, ingeniería, evaluación de proyectos, ISO 14001 y metodología Six Sigma.",
  };

  return (
    <html lang="es-CL">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
