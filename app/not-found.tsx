import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page">
      <div className="wrap empty">
        <h1>That page isn’t in the studio</h1>
        <Link className="btn ink" href="/shop">
          Browse the shop
        </Link>
      </div>
    </section>
  );
}
