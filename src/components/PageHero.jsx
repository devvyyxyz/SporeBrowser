import { Link } from "react-router-dom";
import banner from "../assets/backgrounds/Sporebanner1.png";

export default function PageHero({ title, text, buttonLabel, buttonTo, backgroundImage, children }) {
  const bg = backgroundImage ?? `url(${banner})`;
  return (
    <section
      className="hero page-hero"
      style={{
        backgroundImage: `linear-gradient(rgba(4,24,50,.55), rgba(4,24,50,.8)), ${bg}`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
        {buttonLabel && buttonTo && (
          <Link className="btn" to={buttonTo}>{buttonLabel}</Link>
        )}
        {children}
      </div>
    </section>
  );
}
