"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  if (
    pathname === "/direct" ||
    pathname.startsWith("/direct/") ||
    pathname === "/routelocation"
  ) {
    return null;
  }

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <img
            className="site-footer__logo"
            src="https://cdn.shopify.com/s/files/1/0851/4607/5431/files/Untitled_design.png?v=1779174648"
            alt="NR Logistics"
          />
          <p>
            Redefining logistics with reliability, innovation, and transparency.
            We move your business forward with trust and precision.
          </p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <Link href="/#home">Home</Link>
          <Link href="/#about">About</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div>
          <h3>Our Services</h3>
          <span>Air Cargo</span>
          <span>Surface Cargo</span>
          <span>Freight Transport</span>
          <span>Express Delivery</span>
        </div>
        <div>
          <h3>Contact</h3>
          <a href="tel:+918822811492">+91 8822811492</a>
          <a href="tel:+913613180034">+91 3613180034</a>
          <span>Guwahati, Assam</span>
        </div>
      </div>
      <div className="site-footer__bottom">
        © {year} NR Logistics. All Rights Reserved.
      </div>
    </footer>
  );
}
