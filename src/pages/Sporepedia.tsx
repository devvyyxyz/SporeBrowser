import Creations from "../components/creations/Creations.tsx";
import PageHero from "../components/PageHero.jsx";

export default function Sporepedia() {
  return (
    <>
      <PageHero
        title="Sporepedia"
        text="Explore creatures, buildings, and vehicles from the community."
        buttonLabel="Publish a creation"
        buttonTo="/publish"
      />
      <Creations sidebar title="" />
    </>
  );
}