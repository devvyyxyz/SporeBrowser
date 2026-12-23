import Mods from "../components/Mods.jsx";
import PageHero from "../components/PageHero.jsx";

export default function ModsPage() {
  return (
    <>
      <PageHero
        title="Mods"
        text="Find community mods and share your own with other players."
        buttonLabel="Publish a mod"
        buttonTo="/publish"
      />
      <Mods sidebar />
    </>
  );
}