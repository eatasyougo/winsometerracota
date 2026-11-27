import type { Product } from "./types";

/**
 * Catalogue for the Winsome presentation.
 * Instagram does not list prices, so every `price` below is a sample.
 * Change them here before accepting real orders.
 */
export const products: Product[] = [
  {
    slug: "signature-lotus",
    name: "Signature Lotus Necklace",
    price: 1890,
    category: "sets",
    blurb: "Clay lotus blossoms on an antique-gold collar.",
    description:
      "The Winsome signature: a collar of hand-painted lotus blossoms in terracotta and antique gold. It sits close to the neck, against silk or a plain black blouse.",
    details: [
      "Hand-painted terracotta and antique gold",
      "Necklace",
      "Made to order in Bengaluru",
      "Lightweight enough for a long function",
    ],
    plate: "lotus",
    instagram: "https://www.instagram.com/winsome_terracotta_jewelleries/reel/DgK31mMvypK/",
  },
  {
    slug: "green-crescent-jhumkas",
    name: "Green Crescent Set",
    price: 690,
    category: "sets",
    blurb: "A green and black collar with matching crescent jhumkas.",
    description:
      "The set from the studio’s Instagram: a green-and-black collar on a green cord, with crescent jhumkas in green, black, and maroon, and a fall of gold beads. Custom colours are welcome — say what you want at checkout.",
    details: [
      "Necklace and matching hook earrings",
      "Green, black, and maroon, with gold beads",
      "Often recoloured to order",
      "Photograph from the studio’s Instagram",
    ],
    plate: "crescent",
    photo: "/products/green-crescent.jpg",
    instagram: "https://www.instagram.com/winsome_terracotta_jewelleries/p/DfWZhc2jyT5/",
  },
  {
    slug: "royal-blue-antique",
    name: "Royal Blue Antique Set",
    price: 1590,
    category: "sets",
    blurb: "Antique gold beads, royal blue, and a ruby accent.",
    description:
      "A touch of tradition and a pop of royal blue. Antique gold beads on a black cord, with blue and ruby accents, made for a saree or a festive evening.",
    details: [
      "Necklace with bead strands",
      "Antique finish",
      "Blue and ruby accents",
      "Adjustable cord",
    ],
    plate: "royal",
    photo: "/products/royal-blue.jpg",
    instagram: "https://www.instagram.com/winsome_terracotta_jewelleries/p/DfE4-aovx-1/",
  },
  {
    slug: "bold-black-leaf",
    name: "Bold Black Leaf Set",
    price: 1290,
    category: "sets",
    blurb: "Carved leaf studs with a corded black choker.",
    description:
      "Bold in black. Carved leaf studs and a corded choker, finished for someone who wants traditional handwork with a quieter line.",
    details: [
      "Choker and matching studs",
      "Carved leaf texture",
      "Black cord with knotted ends",
      "Photograph from the studio bench",
    ],
    plate: "leaf",
    photo: "/products/black-leaf.jpg",
    instagram: "https://www.instagram.com/winsome_terracotta_jewelleries/p/DfEXwRnj4RW/",
  },
  {
    slug: "temple-coin-necklace",
    name: "Temple Coin Necklace",
    price: 1490,
    category: "sets",
    blurb: "Coin and peacock motifs in antique gold tones.",
    description:
      "A light coin necklace with a peacock note, painted in antique gold. Made for temple visits, festive days, and long afternoons in a silk saree.",
    details: [
      "Necklace",
      "Antique gold palette",
      "Coin and peacock motifs",
      "Made to order",
    ],
    plate: "temple",
    hidden: true,
  },
  {
    slug: "ruby-heart-jhumkas",
    name: "Ruby Heart Jhumkas",
    price: 740,
    category: "earrings",
    blurb: "Small antique jhumkas with a ruby heart drop.",
    description:
      "A compact festive pair: antique gold bells, tiny bead fringes, and a ruby heart at the drop. Light on the ear, easy with a saree or a set from the same palette.",
    details: [
      "Jhumka earrings",
      "Ruby heart drop",
      "Antique gold finish",
      "Handmade terracotta",
    ],
    plate: "ruby",
    hidden: true,
  },
  {
    slug: "custom-deposit",
    name: "Custom design deposit",
    price: 500,
    category: "custom",
    blurb: "Starts a piece painted in your colours.",
    description:
      "A deposit to begin a made-for-you set. The balance is agreed with the studio before painting starts, and collected when the piece is ready.",
    details: [
      "₹500 to hold the design",
      "Balance collected before dispatch",
      "Tell us the occasion, colours, and whether you want a set or earrings",
    ],
    plate: "lotus",
    hidden: true,
  },
];

export function catalog() {
  return products.filter((product) => !product.hidden);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export const CARE = [
  "Handmade, so brushwork varies a little from piece to piece.",
  "Keep it dry. Avoid water, perfume, and hairspray.",
  "Store it flat in the pouch, and don’t drop it — terracotta is delicate.",
  "Wipe with a dry, soft cloth.",
];
