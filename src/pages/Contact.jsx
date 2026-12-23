import { useState } from "react";
import Panel from "../components/Panel.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <Panel title="Contact us">
      <p>Questions, bug reports, or feedback? Send us a message.</p>
      <form onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}>
        <label>Name<input type="text" /></label>
        <label>Email<input type="email" /></label>
        <label>Message<textarea rows="5" /></label>
        <button className="btn" type="submit">Send message</button>
        {sent && <p role="status">This demo form is not connected yet.</p>}
      </form>
    </Panel>
  );
}