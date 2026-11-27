"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "./cart";

const occasions = ["Wedding or function", "Festival", "Everyday", "A gift"];
const pieces = ["Necklace set", "Earrings", "Set and earrings"];

export function CustomForm() {
  const { add } = useCart();
  const router = useRouter();
  const [occasion, setOccasion] = useState(occasions[0]);
  const [piece, setPiece] = useState(pieces[0]);
  const [colours, setColours] = useState("");
  const [story, setStory] = useState("");

  return (
    <form
      className="stack narrow"
      onSubmit={(event) => {
        event.preventDefault();
        const note = [
          "Custom design",
          `Occasion: ${occasion}`,
          `Piece: ${piece}`,
          colours ? `Colours: ${colours}` : "",
          story ? `Notes: ${story}` : "",
        ]
          .filter(Boolean)
          .join(". ");
        sessionStorage.setItem("winsome-note", note);
        add("custom-deposit", 1);
        router.push("/checkout");
      }}
    >
      <label>
        Occasion
        <select value={occasion} onChange={(event) => setOccasion(event.target.value)}>
          {occasions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label>
        What should we make
        <select value={piece} onChange={(event) => setPiece(event.target.value)}>
          {pieces.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label>
        Colours
        <input
          value={colours}
          onChange={(event) => setColours(event.target.value)}
          placeholder="Emerald and gold, royal blue, black…"
        />
      </label>
      <label>
        Anything else
        <textarea
          rows={4}
          value={story}
          onChange={(event) => setStory(event.target.value)}
          placeholder="A saree colour, a motif, a date you need it by"
        />
      </label>
      <button className="btn ink" type="submit">
        Continue with ₹500 deposit
      </button>
      <p className="fine">
        The deposit starts the conversation. Renuka confirms the design and the balance before any
        painting begins.
      </p>
    </form>
  );
}
