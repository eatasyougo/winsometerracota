"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "./cart";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=sets", label: "Sets" },
  { href: "/shop?category=earrings", label: "Earrings" },
  { href: "/custom", label: "Custom" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="wrap header-bar">
        <div className="header-side">
          <button
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
          <nav className={open ? "nav open" : "nav"}>
            {links.map((link) => {
              const active = link.href === "/shop" ? pathname === "/shop" : pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <Link href="/" className="wordmark" onClick={() => setOpen(false)}>
          <span>Winsome</span>
          <small>Terracotta jewellery</small>
        </Link>
        <div className="header-side end">
          <Link href="/cart" className="cart-link" onClick={() => setOpen(false)}>
            Cart
            <span>{ready ? count : 0}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
