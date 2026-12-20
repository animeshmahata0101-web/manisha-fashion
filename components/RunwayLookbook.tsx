"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus, Check } from "lucide-react";
import { getProduct, products, type Product } from "@/data/products";
import { useCart } from "@/lib/store";
import { inr } from "@/lib/whatsapp";
import Reveal from "./Reveal";

type RunwayDef = {
  slug: string;
  secondLabel: string;
  secondImgIndex?: number;
  detailZoom?: boolean;
};

const RUNWAY_DEFS: RunwayDef[] = [
  { slug: "meera-straight-cotton-kurti", secondLabel: "Back Drape", secondImgIndex: 1 },
  { slug: "tara-straight-kurti", secondLabel: "Yoke Embroidery", secondImgIndex: 3 },
  { slug: "kajal-embroidered-kurti", secondLabel: "Back Motif", secondImgIndex: 1 },
  { slug: "ira-mul-cotton-kurti", secondLabel: "Back View", secondImgIndex: 1 },
  { slug: "devika-chanderi-kurti", secondLabel: "Back Drape", secondImgIndex: 1 },
  { slug: "sky-chikankari-kurti", secondLabel: "Yoke Detail", secondImgIndex: 1 },
];

type RunwayItem = {
  product: Product;
  secondLabel: string;
  secondImg: string;
  detailZoom: boolean;
};

type RailCardItem = {
  key: string;
  lookIndex: number;
  title: string;
  img: string;
  detailZoom: boolean;
  product: Product;
};

const KX_D = [1.18, 0.64, 0.40, 0.26, 0.17, 0.11, 0.06];
const KX_M = [1.12, 0.56, 0.36, 0.23, 0.15, 0.09, 0.05];
const KH = [0.90, 0.86, 0.66, 0.52, 0.40, 0.30, 0.22];
const KB = [0, 0, 1.2, 3, 6, 10, 15];
const KO = [0, 1, 1, 1, 0.88, 0.5, 0];

const wrap = (x: number, n: number) => ((x % n) + n) % n;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const mix = (arr: number[], k: number) => {
  const a = Math.floor(k);
  const b = Math.min(6, a + 1);
  const t = k - a;
  return arr[a] + (arr[b] - arr[a]) * t;
};

export default function RunwayLookbook() {
  const add = useCart((s) => s.add);
  const cartItems = useCart((s) => s.items);

  const items = useMemo<RunwayItem[]>(() => {
    return RUNWAY_DEFS.map((def) => {
      const p = getProduct(def.slug) ?? products[0];
      const gallery = p.gallery ?? [p.image];
      const secondImg =
        def.secondImgIndex !== undefined && gallery[def.secondImgIndex]
          ? gallery[def.secondImgIndex]
          : p.image;
      return {
        product: p,
        secondLabel: def.secondLabel,
        secondImg,
        detailZoom: Boolean(def.detailZoom),
      };
    });
  }, []);

  const cards = useMemo<RailCardItem[]>(() => {
    const out: RailCardItem[] = [];
    items.forEach((item, lookIndex) => {
      out.push({
        key: `${item.product.slug}-front`,
        lookIndex,
        title: item.product.name,
        img: item.product.image,
        detailZoom: false,
        product: item.product,
      });
      out.push({
        key: `${item.product.slug}-second`,
        lookIndex,
        title: `${item.product.name} — ${item.secondLabel}`,
        img: item.secondImg,
        detailZoom: item.detailZoom,
        product: item.product,
      });
    });
    return out;
  }, [items]);

  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const rollRef = useRef<HTMLSpanElement>(null);
  const modelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const stateRef = useRef({
    W: 0,
    H: 0,
    cs: 0,
    side: false,
    dirty: true,
    p: 0,
    target: 0,
    last: 0,
  });

  const dragRef = useRef({ down: false, sx: 0, st: 0, moved: 0 });
  const [activeLook, setActiveLook] = useState(0);
  const [flashLook, setFlashLook] = useState<number | null>(null);

  const N = items.length;
  const PER = 2;

  const goToLook = (look: number) => {
    const st = stateRef.current;
    const cur = wrap(Math.round(st.target), N);
    let d = wrap(look - cur, N);
    if (d > N / 2) d -= N;
    st.target = Math.round(st.target) + d;
    setActiveLook(wrap(look, N));
  };

  const stepLook = (delta: number) => {
    const st = stateRef.current;
    st.target = Math.round(st.target) + delta;
    setActiveLook(wrap(Math.round(st.target), N));
  };

  useEffect(() => {
    const stage = stageRef.current;
    const rail = railRef.current;
    if (!stage || !rail) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = stateRef.current;

    const size = () => {
      st.W = stage.clientWidth;
      st.H = stage.clientHeight;
      st.side = window.innerWidth <= 820;
      st.cs = st.side ? 168 : Math.max(150, rail.clientHeight / 3);
      cardRefs.current.forEach((c) => {
        if (!c) return;
        c.style.height = st.side ? "100%" : `${st.cs}px`;
        c.style.width = st.side ? `${st.cs}px` : "100%";
      });
      st.dirty = true;
    };

    const paint = () => {
      const KX = st.side ? KX_M : KX_D;
      modelRefs.current.forEach((el, i) => {
        if (!el) return;
        let d = wrap(i - st.p, N);
        if (d > N - 1) d -= N;
        const k = clamp(d + 1, 0, 6);
        const h = mix(KH, k) * st.H;
        const w = h * 0.44;
        const x = mix(KX, k) * st.W - w / 2;
        const y = st.H * 0.94 - h;
        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
        const bl = mix(KB, k);
        el.style.filter = bl < 0.2 ? "none" : `blur(${bl.toFixed(1)}px)`;
        el.style.opacity = mix(KO, k).toFixed(3);
        el.style.zIndex = String(100 - Math.round(d * 10));
      });

      const all = st.cs * cards.length;
      cardRefs.current.forEach((c, i) => {
        if (!c) return;
        let v = wrap(i * st.cs - st.p * PER * st.cs, all);
        if (v > all - st.cs) v -= all;
        c.style.transform = st.side
          ? `translate3d(${v.toFixed(1)}px,0,0)`
          : `translate3d(0,${v.toFixed(1)}px,0)`;
        c.style.zIndex = String(10 - Math.round(wrap(i - st.p * PER, cards.length)));
      });

      const roll = rollRef.current;
      const first = roll?.firstElementChild as HTMLElement | null;
      if (roll && first) {
        roll.style.transform = `translate3d(0,${(-wrap(st.p, N) * first.offsetHeight).toFixed(1)}px,0)`;
      }
    };

    let raf = 0;
    const loop = (now: number) => {
      const dt = Math.min(50, now - st.last) || 16;
      st.last = now;
      const was = st.p;
      st.p = calm ? st.target : st.p + (st.target - st.p) * (1 - Math.exp(-dt * 0.0072));
      if (Math.abs(st.target - st.p) < 0.0004) st.p = st.target;
      if (st.p !== was || st.dirty) {
        st.dirty = false;
        paint();
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("resize", size);
    size();
    paint();
    raf = requestAnimationFrame(loop);
    const t = window.setTimeout(() => {
      size();
      paint();
    }, 450);

    return () => {
      window.removeEventListener("resize", size);
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [N, cards.length]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button,a")) return;
    const dr = dragRef.current;
    dr.down = true;
    dr.sx = e.clientX;
    dr.st = stateRef.current.target;
    dr.moved = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore pointer capture failure
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const dr = dragRef.current;
    if (!dr.down) return;
    const dx = e.clientX - dr.sx;
    dr.moved = Math.max(dr.moved, Math.abs(dx));
    const pull = Math.max(150, stateRef.current.W * 0.22);
    stateRef.current.target = dr.st + dx / pull;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const dr = dragRef.current;
    if (!dr.down) return;
    dr.down = false;
    const st = stateRef.current;
    if (dr.moved < 6) {
      const hit = document
        .elementsFromPoint(e.clientX, e.clientY)
        .find((el) => el.classList.contains("rw-m")) as HTMLElement | undefined;
      if (hit && hit.dataset.i !== undefined) {
        const d = Math.round(wrap(Number(hit.dataset.i) - st.target, N));
        if (d > 0 && d < N) {
          st.target = Math.round(st.target) + d;
        }
      }
    } else {
      st.target = Math.round(st.target);
    }
    setActiveLook(wrap(Math.round(st.target), N));
  };

  const onStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepLook(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepLook(-1);
    }
  };

  const handleShopLook = () => {
    const look = wrap(Math.round(stateRef.current.target), N);
    setFlashLook(look);
    window.setTimeout(() => setFlashLook(null), 1200);
  };

  const currentProduct = items[activeLook]?.product ?? items[0].product;

  return (
    <section
      className="container"
      id="runway"
      style={{ paddingBottom: "clamp(48px,8vw,110px)" }}
      aria-labelledby="runway-heading"
    >
      <Reveal className="section-head">
        <div>
          <span className="eyebrow">Runway edit</span>
          <h2 id="runway-heading">Walk the runway.</h2>
          <p>
            Drag, swipe, or tap a model to bring the next look forward — its front &amp;
            detail cards sync live on the rail.
          </p>
        </div>
        <div className="row-nav">
          <button
            type="button"
            className="arrow-btn"
            onClick={() => stepLook(-1)}
            aria-label="Previous runway look"
          >
            <ChevronLeft size={19} />
          </button>
          <button
            type="button"
            className="arrow-btn"
            onClick={() => stepLook(1)}
            aria-label="Next runway look"
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </Reveal>

      <div id="rw" aria-label="Interactive runway lookbook">
        <div
          className="rw-stage"
          ref={stageRef}
          tabIndex={0}
          aria-label="Runway stage. Drag, swipe, or use arrow keys to change look."
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onStageKeyDown}
        >
          <div className="rw-line">
            {items.map((item, i) => (
              <div
                key={item.product.slug}
                className="rw-m"
                data-i={i}
                ref={(el) => {
                  modelRefs.current[i] = el;
                }}
              >
                <div className="ph">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    draggable={false}
                    decoding="async"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rw-intro">
            <h3>The Runway Edit</h3>
            <p>Six chikankari &amp; pure cotton looks lined up front to back.</p>
          </div>

          <div className="rw-tag">
            <div className="rw-look" aria-live="polite">
              <span>Look</span>
              <span className="rw-win">
                <span className="rw-roll" ref={rollRef}>
                  {Array.from({ length: N + 1 }).map((_, idx) => (
                    <b key={idx}>{1 + (idx % N)}</b>
                  ))}
                </span>
              </span>
            </div>
            <div className="rw-tag-actions">
              <button type="button" className="rw-shop" onClick={handleShopLook}>
                Shop Look · {inr(currentProduct.price)}
              </button>
              <Link href={`/shop/${currentProduct.slug}/`} className="rw-shop">
                View piece
              </Link>
            </div>
          </div>

          <div className="rw-draghint">Drag to walk</div>
        </div>

        <aside className="rw-rail" ref={railRef} aria-label="Pieces on the runway rail">
          {cards.map((card, i) => {
            const size = card.product.sizes.includes("M") ? "M" : card.product.sizes[0];
            const inCart = cartItems.some(
              (c) => c.slug === card.product.slug && c.size === size
            );
            const isFlashing = flashLook === card.lookIndex && i % 2 === 0;
            return (
              <div
                key={card.key}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`rw-card${i % 2 ? " alt" : ""}${isFlashing ? " flash" : ""}`}
                tabIndex={0}
                role="button"
                aria-label={`${card.title}, ${inr(card.product.price)}. Activate to bring this look forward.`}
                onClick={() => goToLook(card.lookIndex)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    goToLook(card.lookIndex);
                  }
                }}
              >
                <span className={`rw-shot${card.detailZoom ? " detail" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.img} alt={card.title} loading="lazy" decoding="async" />
                </span>
                <span className="rw-meta">
                  <h4>{card.title}</h4>
                  <span>{inr(card.product.price)}</span>
                  <button
                    type="button"
                    className={`rw-add${inCart ? " added" : ""}`}
                    aria-label={`Add ${card.product.name} (Size ${size}) to cart`}
                    onClick={(e) => {
                      e.stopPropagation();
                      add({
                        slug: card.product.slug,
                        name: card.product.name,
                        price: card.product.price,
                        size,
                        qty: 1,
                        image: card.product.image,
                        color: card.product.color.name,
                      });
                    }}
                  >
                    {inCart ? <Check size={14} /> : <Plus size={14} />}
                  </button>
                </span>
              </div>
            );
          })}
        </aside>
      </div>
    </section>
  );
}
