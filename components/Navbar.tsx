"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, X } from "@/components/Icons";
import BrandLogo from "@/components/BrandLogo";
import { buildWhatsAppUrl } from "@/lib/siteData";

const NAV_ITEMS = [
  { label: "Sobre nosotros", href: "/#sobre-nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Destacados", href: "/#destacados" },
  { label: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <BrandLogo />

        <nav className="nav-links" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light btn-sm"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
          <Link href="/#contacto" className="btn btn-primary btn-sm">
            Evaluación gratuita
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "6px" }}>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm"
              onClick={() => setOpen(false)}
            >
              <MessageCircle size={16} />
              Chatear por WhatsApp
            </a>
            <Link
              href="/#contacto"
              className="btn btn-primary btn-sm"
              onClick={() => setOpen(false)}
            >
              Evaluación gratuita
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
