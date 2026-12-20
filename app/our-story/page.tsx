import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, AtSign, CreditCard, RotateCcw, Truck } from "lucide-react";
import { site } from "@/data/site";
import Reveal from "@/components/Reveal";
import { asset } from "@/lib/base";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Manisha Fashion (@manisha_99c) curates pure cotton & festive kurtis with fast doorstep delivery, easy payment and easy returns.",
};

export default function StoryPage() {
  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow center">Our Story</span>
        <h1>Welcome to<br />Manisha Fashion</h1>
        <p>
          {site.name} ({site.instagramHandle}) brings together breathable pure-cotton and
          chikankari kurtis with fast doorstep delivery, easy payment options and easy
          returns & exchange.
        </p>
        <Reveal className="story-hero-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/images/story.webp")} alt="Manisha Fashion curated kurti collection" decoding="async" />
        </Reveal>
      </section>

      <section className="container section-pad" style={{ paddingTop: "clamp(32px,5vw,56px)" }}>
        <div className="split">
          <Reveal className="split-copy">
            <span className="eyebrow">The collection</span>
            <h2>Curated cotton.<br />Made for everyday ease.</h2>
            <p>
              Every piece in the Manisha Fashion collection is chosen for breathable fabric,
              rich chikankari needlework, and silhouettes that transition effortlessly from
              daily wear to family celebrations.
            </p>
            <p>
              From our growing {site.instagramHandle} community to your doorstep, we keep
              ordering simple with fast delivery, flexible payment methods, and a
              no-stress return and size-exchange promise.
            </p>
            <Link href="/shop/" className="btn btn-primary">
              Shop the collection <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal className="split-copy" delay={0.1}>
            <ul className="value-list" style={{ marginTop: 0 }}>
              <li>
                <span className="v-icon"><Truck size={18} /></span>
                <div>
                  <strong>Fast Doorstep Delivery</strong>
                  <p>Prompt dispatch and tracked delivery straight to your home across India.</p>
                </div>
              </li>
              <li>
                <span className="v-icon"><CreditCard size={18} /></span>
                <div>
                  <strong>Easy Payment Option</strong>
                  <p>Pay conveniently with UPI, cards, or digital wallets when confirming your order.</p>
                </div>
              </li>
              <li>
                <span className="v-icon"><RotateCcw size={18} /></span>
                <div>
                  <strong>Easy Returns & Exchange Available</strong>
                  <p>Wrong size or change of mind? Simple return & size exchange on unworn pieces.</p>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: "clamp(64px,9vw,120px)" }} aria-labelledby="craft-heading">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">How ordering works</span>
            <h2 id="craft-heading">From our page to your wardrobe</h2>
          </div>
        </Reveal>
        <div className="timeline">
          {[
            {
              yr: "01",
              title: "Pick your kurti & size",
              text: "Browse daily-wear, straight and festive chikankari silhouettes and select your fit from S to XXL.",
            },
            {
              yr: "02",
              title: "Easy payment option",
              text: "Confirm your bag in seconds with smooth, flexible payment options and instant order support.",
            },
            {
              yr: "03",
              title: "Fast doorstep delivery",
              text: "Carefully packed and delivered quickly to your doorstep — backed by easy returns & exchange.",
            },
          ].map((item, i) => (
            <Reveal key={item.yr} delay={i * 0.1}>
              <div className="timeline-item">
                <span className="yr">{item.yr}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div
            className="lookbook-banner"
            style={{ marginTop: "clamp(48px,7vw,84px)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/images/lookbook.webp")} alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div className="lookbook-inner">
              <span className="eyebrow light">Follow {site.instagramHandle}</span>
              <h2>Shop our latest kurti drops</h2>
              <p>
                Fast doorstep delivery, easy payment options, and easy returns & exchange —
                connect with {site.name} on Instagram anytime.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-cream">
                  <AtSign size={16} /> Open {site.instagramHandle}
                </a>
                <Link href="/shop/" className="btn btn-light">
                  Shop the collection
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
