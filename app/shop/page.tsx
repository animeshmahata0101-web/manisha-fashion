import type { Metadata } from "next";
import ShopBrowser from "@/components/ShopBrowser";

export const metadata: Metadata = {
  title: "Shop Kurtis",
  description: "Shop pure-cotton & festive kurtis by Manisha Fashion (@manisha_99c) — fast doorstep delivery, easy payment and easy returns.",
};

export default function ShopPage() {
  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow center">The Collection</span>
        <h1>Every kurti,<br />on the rail.</h1>
        <p>
          Curated kurtis from Manisha Fashion ({`@manisha_99c`}), ready to wear. Pick your
          silhouette, choose your size, and order with fast doorstep delivery.
        </p>
      </section>
      <ShopBrowser />
    </>
  );
}
