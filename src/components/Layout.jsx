import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import Panel from "./Panel.jsx";
import Footer from "./Footer.jsx";
import Hero from "./Hero.jsx";
import bg from "../assets/backgrounds/glyphic-bg-dark.png";

import "../styles/global.css";
import "../styles/layout.css";
import "../styles/components.css";
import "../styles/mods.css";
import "../styles/creations.css";
import "../styles/blog.css";
import "../styles/footer.css";
import "../styles/pages.css";

const TABS = [
  { to: "/", label: "Home", end: true },
  { to: "/sporepedia", label: "Sporepedia" },
  { to: "/mods", label: "Mods" },
  { to: "/blog", label: "Blog" },
  { to: "/publish", label: "Publish" },
];

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const isLoginPage = location.pathname === "/login";
  const isSporepedia = location.pathname === "/sporepedia";

  return (
    <div className="site" style={{ backgroundImage: `url(${bg})`, backgroundRepeat: "repeat", backgroundSize: "307px 307px", backgroundPosition: "center", backgroundColor: "#0b1a2b" }}>
      <div className="wrap">
        <header>
          <div className="logo">Sporepedia</div>
          <nav aria-label="Main">
            {TABS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => `neo-header ${isActive ? "active" : ""}`}
              >
                {label}
              </NavLink>
            ))}
            {!isLoginPage && <Link className="btn sm" to="/login">Log in</Link>}
          </nav>
        </header>

        {isHome && <Hero onPublish={() => navigate("/publish")} />}

        <div className={`cols${isSporepedia ? " cols--no-sidebar" : ""}`}>
          <main>
            <Outlet />
          </main>
          {!isSporepedia && (
          <aside>
            {!isLoginPage && (
              <Panel title="Member login">
                <p>Log in to publish, save creations, and join the community.</p>
                <Link className="btn" to="/login">Log in / Sign up</Link>
              </Panel>
            )}
            <Panel title="Site stats">
              <div className="simple-stats">
                <div className="simple-stat">
                  <span>Creations</span>
                  <b>1,204</b>
                </div>
                <div className="simple-stat">
                  <span>Mods</span>
                  <b>86</b>
                </div>
                <div className="simple-stat">
                  <span>Online</span>
                  <b>17</b>
                </div>
                <div className="simple-stat">
                  <span>Members</span>
                  <b>4,821</b>
                </div>
              </div>
            </Panel>
            <Panel title="Recent activity">
              <ul className="activity-feed">
                <li className="activity-item">
                  <span className="activity-user">MossKing</span>
                  <span className="activity-action">published</span>
                  <span className="activity-target">Gloopasaur</span>
                  <span className="activity-time">2m ago</span>
                </li>
                <li className="activity-item">
                  <span className="activity-user">tinfoil_tom</span>
                  <span className="activity-action">uploaded</span>
                  <span className="activity-target">Sky Barge</span>
                  <span className="activity-time">14m ago</span>
                </li>
                <li className="activity-item">
                  <span className="activity-user">Nettle</span>
                  <span className="activity-action">rated</span>
                  <span className="activity-target">Bubble Hall</span>
                  <span className="activity-time">41m ago</span>
                </li>
                <li className="activity-item">
                  <span className="activity-user">vex</span>
                  <span className="activity-action">published</span>
                  <span className="activity-target">Snapjaw</span>
                  <span className="activity-time">1h 12m ago</span>
                </li>
                <li className="activity-item">
                  <span className="activity-user">Pip</span>
                  <span className="activity-action">commented on</span>
                  <span className="activity-target">Spire of Yum</span>
                  <span className="activity-time">3h ago</span>
                </li>
              </ul>
            </Panel>
            <Panel title="Top creators">
              <ul className="creator-list">
                <li><span className="rank">#1</span><span className="creator-name">vex</span><span className="creator-count">412 uploads</span></li>
                <li><span className="rank">#2</span><span className="creator-name">MossKing</span><span className="creator-count">312 uploads</span></li>
                <li><span className="rank">#3</span><span className="creator-name">comet</span><span className="creator-count">280 uploads</span></li>
                <li><span className="rank">#4</span><span className="creator-name">tinfoil_tom</span><span className="creator-count">248 uploads</span></li>
                <li><span className="rank">#5</span><span className="creator-name">Nettle</span><span className="creator-count">186 uploads</span></li>
              </ul>
            </Panel>
            <Panel title="Quick links">
              <div className="quick-links">
                <a href="/publish" className="quick-link">Publish a creation</a>
                <a href="/mods" className="quick-link">Browse mods</a>
                <a href="/pricing" className="quick-link">Pricing</a>
                <a href="/help" className="quick-link">Help</a>
                <a href="/contact" className="quick-link">Contact us</a>
              </div>
            </Panel>
            <Panel title="Trending this week">
              <ul className="trending-list">
                <li className="trending-item">
                  <span className="trending-rank">1</span>
                  <span className="trending-name">Snapjaw</span>
                  <span className="trending-dl">402 downloads</span>
                </li>
                <li className="trending-item">
                  <span className="trending-rank">2</span>
                  <span className="trending-name">Extra Paint Pack</span>
                  <span className="trending-dl">1,290 downloads</span>
                </li>
                <li className="trending-item">
                  <span className="trending-rank">3</span>
                  <span className="trending-name">Bug Squasher</span>
                  <span className="trending-dl">1,560 downloads</span>
                </li>
              </ul>
            </Panel>
            <Panel title="Tags cloud">
              <div className="tags-cloud">
                {["Creature","Building","Vehicle","Mod","Open Source","Parts","QoL","Share safe","Gameplay","Textures","Sounds","UI","Bugfix","Other"].map((tag) => (
                  <span key={tag} className="tag-chip">{tag}</span>
                ))}
              </div>
            </Panel>
            <Panel title="News & announcements">
              <ul className="news-list">
                <li className="news-item">
                  <span className="news-date">Dec 20</span>
                  <span className="news-text">Upload limit raised to 10/day for free accounts.</span>
                </li>
                <li className="news-item">
                  <span className="news-date">Dec 18</span>
                  <span className="news-text">New mod categories added for Space stage.</span>
                </li>
                <li className="news-item">
                  <span className="news-date">Dec 15</span>
                  <span className="news-text">Scheduled maintenance on Dec 22, 02:00 UTC.</span>
                </li>
                <li className="news-item">
                  <span className="news-date">Dec 10</span>
                  <span className="news-text">Winter contest starts! Submit your creatures.</span>
                </li>
              </ul>
            </Panel>
            <Panel title="Support us">
              <p className="support-text">Keep Sporepedia Online running. All tiers help fund hosting and development.</p>
              <div className="support-tiers">
                <div className="support-tier"><span>Supporter</span><b>$2.99/mo</b></div>
                <div className="support-tier"><span>Supporter Plus</span><b>$5.99/mo</b></div>
              </div>
              <a href="/pricing" className="btn" style={{width:"100%",justifyContent:"center"}}>Choose a tier</a>
            </Panel>
            <Panel title="Site status">
              <div className="site-status">
                <div className="status-row"><span>Server</span><span className="status-on">Online</span></div>
                <div className="status-row"><span>Database</span><span className="status-on">Online</span></div>
                <div className="status-row"><span>Uploads</span><span className="status-on">Online</span></div>
                <div className="status-row"><span>Uptime</span><span className="status-val">99.9%</span></div>
                <div className="status-row"><span>Last updated</span><span className="status-val">Dec 23, 2026</span></div>
              </div>
            </Panel>
            <Panel title="Quick search">
              <input type="search" placeholder="Search the site..." aria-label="Search the site" />
              <p className="quick-search-hint">Search creations, mods, and members.</p>
            </Panel>
          </aside>
          )}
        </div>
        <Footer />
      </div>
    </div>
  );
}
