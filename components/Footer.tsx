import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="wordmark footer-mark">
            <span>Winsome</span>
            <small>By Renuka · Bengaluru</small>
          </p>
          <p className="muted">
            Handmade terracotta jewellery. Painted in the studio, packed for addresses across India.
          </p>
        </div>
        <div>
          <p className="footer-label">Visit</p>
          <Link href="/shop">Shop</Link>
          <Link href="/custom">Custom colours</Link>
          <Link href="/about">The studio</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/preview">Walkthrough</Link>
        </div>
        <div>
          <p className="footer-label">Orders</p>
          <p className="muted">Dispatch in 3–5 working days.</p>
          <p className="muted">Free shipping over ₹1,499. Otherwise ₹79.</p>
          <p className="muted">UPI, cards, and netbanking through Razorpay.</p>
        </div>
        <div>
          <p className="footer-label">Instagram</p>
          <a href="https://www.instagram.com/winsome_terracotta_jewelleries/" target="_blank" rel="noreferrer">
            @winsome_terracotta_jewelleries
          </a>
          <p className="fine">Catalogue prices on this preview are samples, to be confirmed before launch.</p>
        </div>
      </div>
    </footer>
  );
}
