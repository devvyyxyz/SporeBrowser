import Creations from "../components/creations/Creations.tsx";
import PageHero from "../components/PageHero.jsx";

export default function CreationsPage() {
  return (
    <>
      <PageHero
        title="Creations"
        text="Browse every creature, building, and vehicle published by the community."
        buttonLabel="Publish a creation"
        buttonTo="/publish"
      />
      <Creations sidebar />
    </>
  );
}