import { useState } from "react";
import Panel from "./Panel.jsx";

export default function Publish() {
  const [file, setFile] = useState("");
  return (
    <Panel title="Publish your work">
      <p>Pick a creation PNG or a .package mod. Uploading isn't hooked up yet.</p>
      <input type="file" accept=".png,.package" aria-label="Choose a file to publish"
        onChange={(e) => setFile(e.target.files[0]?.name || "")} />
      {file && <p role="status">Selected: {file}</p>}
    </Panel>
  )
}