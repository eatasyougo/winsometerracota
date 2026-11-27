import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="page">
      <div className="wrap split">
        <div>
          <p className="eyebrow">Contact</p>
          <h1>Write to the studio.</h1>
          <p className="lede">
            Winsome is in Bengaluru. For a ready piece, the shop is faster. For a question, leave a
            note here — it is saved for Renuka to read.
          </p>
          <p>
            <a href="https://www.instagram.com/winsome_terracotta_jewelleries/" target="_blank" rel="noreferrer">
              @winsome_terracotta_jewelleries
            </a>
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
