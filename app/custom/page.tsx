import type { Metadata } from "next";
import { CustomForm } from "@/components/CustomForm";

export const metadata: Metadata = { title: "Custom" };

export default function CustomPage() {
  return (
    <section className="page">
      <div className="wrap split">
        <div>
          <p className="eyebrow">Made for you</p>
          <h1>Bring a colour, leave with a set.</h1>
          <p className="lede">
            Winsome already makes pieces to a customer’s colours — an emerald crescent, a royal blue
            cord, a black leaf. Tell the studio the occasion and pay a design deposit. The balance
            is agreed before painting starts.
          </p>
        </div>
        <CustomForm />
      </div>
    </section>
  );
}
