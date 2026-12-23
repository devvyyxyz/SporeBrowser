import { useNavigate } from "react-router-dom";
import Mods from "../components/Mods.jsx";
import LatestCreations from "../components/LatestCreations.jsx";

export default function Home() {
  return (
    <>
      <LatestCreations />
      <Mods />
    </>
  );
}