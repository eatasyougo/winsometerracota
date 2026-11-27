"use client";

import { useState } from "react";
import { useCart } from "./cart";

export function AddToCart({ slug }: { slug: string }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <form
      className="add-row"
      onSubmit={(event) => {
        event.preventDefault();
        add(slug, qty);
        setAdded(true);
      }}
    >
      <label>
        Quantity
        <select value={qty} onChange={(event) => setQty(Number(event.target.value))}>
          {[1, 2, 3, 4, 5].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
      <button className="btn ink" type="submit">
        {added ? "Added to cart" : "Add to cart"}
      </button>
    </form>
  );
}
