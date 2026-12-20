export const site = {
  name: "Manisha Fashion",
  shortName: "Manisha",
  tagline: "Kurti Collection · Fast Doorstep Delivery",
  description:
    "Pure cotton & festive kurtis by Manisha Fashion (@manisha_99c). Fast doorstep delivery, easy payment options, and easy returns & exchange.",
  instagram: "https://www.instagram.com/manisha_99c/",
  instagramHandle: "@manisha_99c",
  whatsapp: "", // add a number in international format, digits only, e.g. "919876543210"
  services: {
    lines: [
      "Fast Doorstep Delivery across India",
      "Easy Payment Options (UPI · Cards · NetBanking)",
      "Easy Returns & Size Exchange Available",
      "Direct Instagram DM & Order Support (@manisha_99c)",
    ],
    hours: "Mon – Sun · Quick DM & order replies",
  },
  policies: {
    returns: "Easy returns & size exchange available on unworn pieces with tags intact.",
    shipping: "Fast doorstep delivery across India. Free shipping on orders above ₹999.",
  },
} as const;

export const nav = [
  { label: "Runway", href: "/#runway" },
  { label: "Shop", href: "/shop/" },
  { label: "Our Story", href: "/our-story/" },
  { label: "Services", href: "/#visit" },
] as const;
