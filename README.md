# Winsome

A shop for [Winsome by Renuka](https://www.instagram.com/winsome_terracotta_jewelleries/), handmade terracotta jewellery from Bengaluru.

Customers can browse necklace sets and jhumkas, request a custom colour, and pay. Orders and contact notes show up on the studio desk.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

The client walkthrough, with buyer and seller screens, is at http://localhost:3000/preview.

The same walkthrough is published on GitHub Pages, so it stays up when this computer is off:

https://eatasyougo.github.io/winsometerracota/preview/

That copy is the shop you can browse, plus the click-through screens. Paying, saving a note, and opening the studio desk need the server on this computer. The walkthrough already shows those screens.

The studio desk is at http://localhost:3000/studio. The local password is in `.env.local` (`winsome-studio` unless you change it).

## Payments

Checkout uses [Razorpay](https://razorpay.com/), which covers UPI, cards, and netbanking for an Indian studio.

Until keys are added, the Pay button records a **sample order**. It does not charge a card or UPI account. The confirmation page says so.

To take real payments:

1. Create a Razorpay account and copy the test key id and secret.
2. Put them in `.env.local`:

```
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...
ADMIN_PASSWORD=a-private-password
```

3. Restart `npm run dev`.
4. Pay with Razorpay’s test cards or test UPI. Switch to live keys only when the catalogue and policies are final.

Prices are checked on the server. The browser cannot set its own price.

## Before showing this as a live shop

Instagram does not list prices, so the numbers in `lib/products.ts` are samples. Drawings stand in for pieces that only exist as reels. The Bold Black Leaf set uses the studio’s own photograph.

- Replace each `price` in `lib/products.ts`.
- Replace drawings with photographs (set `photo` to a file in `public/products`).
- Add a phone number and email on the contact page if Renuka wants them public.
- Read the shipping and damage lines on the About page and change anything that should differ.
- Remove `robots: { index: false }` in `app/layout.tsx` when the site should be found on Google.
- Set a strong `ADMIN_PASSWORD`.

## What is in the shop

- Signature Lotus Necklace
- Green Crescent Jhumkas
- Royal Blue Antique Set
- Bold Black Leaf Set
- Temple Coin Necklace
- Ruby Heart Jhumkas
- Custom design deposit of ₹500

Shipping is ₹79, and free from ₹1,499. Orders are stored in `data/store.json` on this machine.
