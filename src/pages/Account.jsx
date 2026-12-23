import { useState } from "react";
import { Link } from "react-router-dom";
import Panel from "../components/Panel.jsx";

const MODES = ["Login", "Sign up"];

export default function Account() {
  const [mode, setMode] = useState("Login");
  const [sent, setSent] = useState(false);
  const isLogin = mode === "Login";

  return (
    <Panel title={isLogin ? "Log in" : "Create account"}>
      <div className="auth-tabs" role="tablist" aria-label="Login or sign up">
        {MODES.map((entry) => (
          <button
            key={entry}
            type="button"
            role="tab"
            aria-selected={mode === entry}
            className={`auth-tab${mode === entry ? " on" : ""}`}
            onClick={() => setMode(entry)}
          >
            {entry}
          </button>
        ))}
      </div>

      <form
        className="auth"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        {!isLogin && <label>Username<input type="text" autoComplete="username" /></label>}
        <label>Email<input type="email" autoComplete="email" /></label>
        <label>Password<input type="password" autoComplete={isLogin ? "current-password" : "new-password"} /></label>
        {!isLogin && <label>Confirm password<input type="password" autoComplete="new-password" /></label>}
        <button className="btn" type="submit">{isLogin ? "Log in" : "Create account"}</button>
        {sent && <p className="auth-note" role="status">Demo form submitted; no account was created.</p>}
      </form>

      <p className="auth-alt">
        Need a hand? <Link to="/contact">Contact support</Link>
      </p>
      <p className="auth-legal">
        By continuing you agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>.
      </p>
    </Panel>
  );
}