"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiPhone, FiPhoneCall, FiX } from "react-icons/fi";

const navItems = [
  { label: "Home", href: "/#" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/services" },
  { label: "Why Us", href: "/#whysection" },
  { label: "Contact", href: "/#contact" },
  { label: "Gallery", href: "/gallery" },
  { label: "Track", href: "/track" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Link
        className="site-header__logo"
        href="/"
        aria-label="NR Logistics home"
        onClick={() => setOpen(false)}
      >
        <video autoPlay muted loop playsInline preload="auto">
          <source
            src="https://cdn.shopify.com/videos/c/o/v/81f4852927e649af8d38f9e1ab44626d.mp4"
            type="video/mp4"
          />
        </video>
      </Link>

      <nav className="site-header__nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="site-header__actions">
        <div className="phone-link">
          <FiPhoneCall />

          <a href="tel:+918822811492">+91 8822811492</a>

          <span>/</span>

          <a href="tel:+913613180034">3613180034</a>
        </div>
        <Link
          className="book-link"
          href="/direct"
          onClick={() => setOpen(false)}
        >
          Book
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link className="book-link" href="/bookshipments">
            Book
          </Link>
        </nav>
      )}
    </header>
  );
}
