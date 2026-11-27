"use client";

import { useEffect, useState } from "react";
import { publicPath } from "@/lib/publicPath";

type Audience = "buyer" | "seller";

type Frame = {
  audience: Audience;
  label: string;
  title: string;
  body: string;
  src: string;
  alt: string;
};

const frames: Frame[] = [
  {
    audience: "buyer",
    label: "Front door",
    title: "A buyer arrives",
    body: "The shop opens with the studio name, Bengaluru, and two ways in: choose a piece, or ask for a set in her own colours.",
    src: "/walkthrough/01-home.png",
    alt: "Winsome homepage with the headline Jewellery with the warmth of clay and the Signature Lotus necklace",
  },
  {
    audience: "buyer",
    label: "Collection",
    title: "She browses the sets",
    body: "Necklace sets and earrings, with filters. These catalogue prices are samples for the presentation. The leaf photograph is from the studio; the other pictures are drawings until final photos are added.",
    src: "/walkthrough/02-shop.png",
    alt: "Shop grid showing the Signature Lotus Necklace at ₹1,890, Green Crescent Jhumkas at ₹690, and the Royal Blue Antique Set at ₹1,590",
  },
  {
    audience: "buyer",
    label: "A piece",
    title: "She opens the leaf set",
    body: "The Bold Black Leaf Set uses the studio’s own photograph: corded choker and carved studs. She can set a quantity and add it to the cart.",
    src: "/walkthrough/03-piece.png",
    alt: "Product page for the Bold Black Leaf Set at ₹1,290 with an add to cart button",
  },
  {
    audience: "buyer",
    label: "Cart",
    title: "Two pieces, shipping included",
    body: "The leaf set and the green jhumkas come to ₹1,980. That is over ₹1,499, so shipping is free. Under that, shipping is ₹79.",
    src: "/walkthrough/04-cart.png",
    alt: "Cart with the Bold Black Leaf Set and Green Crescent Jhumkas, free shipping, total ₹1,980",
  },
  {
    audience: "buyer",
    label: "Checkout",
    title: "She gives an address",
    body: "Name, WhatsApp, email, and a Bengaluru address. The note asks for the leaf set to be packed as a wedding gift. Pay will open UPI, cards, and netbanking once Razorpay is connected.",
    src: "/walkthrough/05-checkout.png",
    alt: "Checkout for Asha Menon in Bengaluru, due now ₹1,980",
  },
  {
    audience: "buyer",
    label: "Paid",
    title: "The studio has the order",
    body: "She gets order WM-03F98DCC. This run was a sample payment, so the page says no UPI account or card was charged. With live Razorpay keys, this is a real receipt.",
    src: "/walkthrough/06-confirmation.png",
    alt: "Order confirmation thanking the buyer, total ₹1,980, shipping free",
  },
  {
    audience: "buyer",
    label: "Custom",
    title: "Or she asks for a colour",
    body: "A wedding set and earrings in maroon and antique gold, with a lotus motif, needed by 20 December. Continuing takes a ₹500 design deposit. The balance is agreed before any painting starts.",
    src: "/walkthrough/07-custom.png",
    alt: "Custom order form set to a wedding set and earrings in maroon and antique gold",
  },
  {
    audience: "seller",
    label: "Locked",
    title: "Renuka opens the desk",
    body: "Customers do not see this page. It asks for the studio password before any order or address is shown.",
    src: "/walkthrough/08-desk-lock.png",
    alt: "Studio desk asking for a password before orders can be opened",
  },
  {
    audience: "seller",
    label: "Orders",
    title: "The same order is waiting",
    body: "Asha’s paid order is here with the pieces, the Lalbagh Road address, and the gift note. It is marked sample paid, because Razorpay is not connected yet. Under it, Lakshmi has asked for the lotus necklace in maroon and gold.",
    src: "/walkthrough/09-desk.png",
    alt: "Studio desk showing Asha Menon’s sample paid order for ₹1,980 and Lakshmi Rao’s enquiry",
  },
];

export function Walkthrough() {
  const [audience, setAudience] = useState<Audience>("buyer");
  const [index, setIndex] = useState(0);
  const visible = frames.filter((frame) => frame.audience === audience);
  const frame = visible[index];

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight") setIndex((current) => Math.min(visible.length - 1, current + 1));
      if (event.key === "ArrowLeft") setIndex((current) => Math.max(0, current - 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible.length]);

  function choose(next: Audience) {
    setAudience(next);
    setIndex(0);
  }

  return (
    <div className="tour">
      <header className="tour-top">
        <div>
          <p className="eyebrow">For Renuka · Winsome</p>
          <h1>The shop, from both sides.</h1>
          <p className="lede">
            A buyer chooses a set and pays. The same order then appears on the studio desk. These
            screens were taken from the working shop. Prices are samples, and the payment shown did
            not charge a card.
          </p>
        </div>
        <div className="tour-switch" role="tablist" aria-label="Whose view">
          <button
            type="button"
            role="tab"
            aria-selected={audience === "buyer"}
            onClick={() => choose("buyer")}
          >
            Buyer
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={audience === "seller"}
            onClick={() => choose("seller")}
          >
            Seller
          </button>
        </div>
      </header>

      <div className="tour-layout">
        <ol className="tour-steps">
          {visible.map((item, itemIndex) => (
            <li key={item.src}>
              <button
                type="button"
                className={itemIndex === index ? "is-current" : ""}
                aria-current={itemIndex === index ? "step" : undefined}
                onClick={() => setIndex(itemIndex)}
              >
                <span>{String(itemIndex + 1).padStart(2, "0")}</span>
                {item.label}
              </button>
            </li>
          ))}
        </ol>

        <figure className="tour-stage">
          <img src={publicPath(frame.src)} alt={frame.alt} />
          <figcaption>
            <div>
              <p className="eyebrow">
                {audience === "buyer" ? "Buyer" : "Seller"} · {index + 1} of {visible.length}
              </p>
              <h2>{frame.title}</h2>
              <p>{frame.body}</p>
            </div>
            <div className="tour-nav">
              <button type="button" onClick={() => setIndex((current) => current - 1)} disabled={index === 0}>
                Previous
              </button>
              <button
                type="button"
                onClick={() => setIndex((current) => current + 1)}
                disabled={index === visible.length - 1}
              >
                Next
              </button>
            </div>
          </figcaption>
        </figure>
      </div>
      <p className="tour-foot">
        <a href={publicPath("/")}>Open the live shop</a>
        <span>Arrow keys move between screens.</span>
      </p>
    </div>
  );
}
