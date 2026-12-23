import Mods from "../components/mods/Mods.tsx";
import PageHero from "../components/PageHero.jsx";

export default function ModsPage() {
  return (
    <>
      <PageHero
        title="Mods"
        text="Browse community mods pulled automatically from GitHub. Every listing reads the mod's ModInfo.xml and latest release."
        buttonLabel="How to publish"
        buttonTo="/publish"
      />
      <Mods sidebar />
    </>
  );
}