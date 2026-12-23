import heroImage from "../assets/images/galaxy-neutral.png";
import heroBg from "../assets/backgrounds/SporePoster.png";

export default function Hero({ onPublish }) {
  return (
    <div
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(4,24,50,.45), rgba(4,24,50,.78)), url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div>
        <h1>Your creatures deserve a bigger galaxy</h1>
        <p>Share creations, grab mods and see what everyone else has hatched.</p>
        <button className="btn" onClick={onPublish}>Publish a creation</button>
      </div>
      <img className="planet" src={heroImage} alt="" />
    </div>
  )
}