import { Link } from "react-router-dom";

const COLUMNS = [
  {
    title: "Pages",
    links: [
      ["Home", "/"],
      ["Sporepedia", "/sporepedia"],
      ["Mods", "/mods"],
      ["Blog", "/blog"],
      ["Publish", "/publish"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy Policy", "/privacy"],
      ["Terms of Service", "/terms"],
      ["Contact", "/contact"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">Sporepedia</div>
          <p>Fan-made Spore creations and mods, shared with the community.</p>
        </div>
        {COLUMNS.map(({ title, links }) => (
          <div className="footer-col" key={title}>
            <h3>{title}</h3>
            <ul>
              {links.map(([label, to]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="footer-legal">
        © 2026 SporeBrowser. Fan-made site, not affiliated with EA or Maxis.
      </p>
    </footer>
  );
}