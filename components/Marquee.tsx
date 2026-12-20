const items = [
  "Manisha Fashion",
  "Fast Doorstep Delivery",
  "Easy Payment Option",
  "Easy Returns & Exchange",
  "Pure Cotton Kurtis",
  "Kurti Collection",
  "Free Shipping over ₹999",
];

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <span key={half} style={{ display: "contents" }}>
            {[...items, ...items].map((item, i) => (
              <span className="marquee-item" key={`${half}-${i}`}>
                {item} <span style={{ color: "var(--gold)", fontSize: 13 }}>✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
