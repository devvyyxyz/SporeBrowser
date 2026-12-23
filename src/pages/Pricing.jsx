import Panel from "../components/Panel.jsx";

const TIERS = [
  {
    name: "Tier 1",
    subtitle: "Free",
    price: "$0.00",
    features: [
      "Publish creations",
      "Publish mods",
      "Creation upload limit of 10/day",
    ],
    button: "Sign up free",
    buttonTo: "/login",
    primary: true,
  },
  {
    name: "Tier 2",
    subtitle: "Supporter",
    price: "$2.99",
    features: [
      "Everything in Tier 1",
      "Higher resolution uploads",
      "Higher screenshot limit (2,000 total, creations not counted)",
      "Bonus profile badge (Supporter)",
      "Bonus emojis (tier exclusive)",
      "Bonus stickers (tier exclusive)",
      "Bonus customisations (tier exclusive)",
    ],
    button: "Choose Tier 2",
    buttonTo: "/login",
  },
  {
    name: "Tier 3",
    subtitle: "Supporter Plus",
    price: "$5.99",
    features: [
      "Everything in Tier 2",
      "Bonus profile badge (Supporter Plus)",
      "Bonus emojis (tier exclusive)",
      "Bonus stickers (tier exclusive)",
      "Bonus customisations (tier exclusive)",
    ],
    button: "Choose Tier 3",
    buttonTo: "/login",
  },
];

export default function Pricing() {
  return (
    <>
      <Panel title="Pricing">
        <p>Pick a tier. Every tier lets you publish creations and mods.</p>
        <div className="pricing-grid">
          {TIERS.map((tier) => (
            <article key={tier.name} className="pricing-card">
              <h3>{tier.name}<small>{tier.subtitle}</small></h3>
              <span className="pricing-price">{tier.price}</span>
              <ul className="pricing-features">
                {tier.features.map((f) => (
                  <li key={f}>✔ {f}</li>
                ))}
              </ul>
              <button className={`btn ${tier.primary ? "blue" : ""}`} onClick={() => window.location.href = tier.buttonTo}>
                {tier.button}
              </button>
            </article>
          ))}
        </div>
      </Panel>
    </>
  );
}