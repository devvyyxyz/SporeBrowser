import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import Panel from "./Panel.jsx";
import Footer from "./Footer.jsx";
import Hero from "./Hero.jsx";
import bg from "../assets/backgrounds/glyphic-bg-dark.png";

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

  return (
    <div className="site" style={{ backgroundImage: `url(${bg})`, backgroundRepeat: "repeat", backgroundSize: "307px 307px", backgroundPosition: "center", backgroundColor: "#0b1a2b" }}>
      <style>{CSS}</style>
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

        <div className="cols">
          <main>
            <Outlet />
          </main>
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
        </div>
        <Footer />
      </div>
    </div>
  );
}

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400;700&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Fredoka:wght@400;500;600;700&display=swap");
*{box-sizing:border-box;margin:0;padding:0}
html,body{margin:0;background-color:#0b1a2b}
html{scrollbar-gutter:stable;overflow-y:scroll}
.site{--font:"Comfortaa","Trebuchet MS",sans-serif;min-height:100vh;font:12px/1.5 var(--font);color:#123}
.site *{box-sizing:border-box}
.wrap{max-width:960px;margin:0 auto;padding:12px;min-height:100vh;min-height:100dvh;display:flex;flex-direction:column}
header{position:relative;overflow:hidden;isolation:isolate;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:8px 12px;border-radius:12px;margin-bottom:10px;background-color:#1270c4;background-image:linear-gradient(#7fd0ff,#2a8ee0 49%,#1270c4 50%,#2286d8);color:#fff;text-shadow:0 1px 1px #024;border:0;transition:none}
header::before{content:"";position:absolute;z-index:-1;left:7%;right:7%;top:2px;height:46%;border-radius:inherit;background:linear-gradient(rgba(255,255,255,.7),rgba(255,255,255,.05));pointer-events:none}
header::after{content:"";display:none}
.logo{font:bold 30px var(--font);color:#fff;text-shadow:0 0 8px #3cf,0 2px 0 #036}
nav{display:flex;flex-wrap:wrap;gap:8px}
button{font:bold 12px var(--font);cursor:pointer}
button:focus-visible,input:focus-visible{outline:3px solid #f0a800}
.btn{position:relative;overflow:hidden;isolation:isolate;display:inline-flex;align-items:center;gap:8px;padding:10px 28px;border-radius:999px;cursor:pointer;font:700 17px "Fredoka","Nunito",sans-serif;text-decoration:none;color:#3a2a00;background:linear-gradient(#ffe678,#f7b81c 55%,#e9a000);border:2px solid #fffbd0;box-shadow:0 0 0 1px #f2b705,0 0 14px 3px rgba(255,214,70,.75),0 4px 0 #b87a00,0 7px 10px rgba(0,30,80,.35),inset 0 2px 1px rgba(255,255,255,.95),inset 0 -5px 7px rgba(160,90,0,.35);transition:transform .12s,box-shadow .12s}
.btn::before{content:"";position:absolute;z-index:-1;left:7%;right:7%;top:2px;height:46%;border-radius:999px;background:linear-gradient(rgba(255,255,255,.7),rgba(255,255,255,.05))}
.btn::after{content:"";position:absolute;z-index:1;top:0;left:-60%;width:35%;height:100%;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent);transform:skewX(-20deg);transition:left .6s}
.btn:hover{transform:translateY(-2px);box-shadow:0 0 0 1px #f2b705,0 0 22px 6px rgba(255,214,70,.9),0 6px 0 #b87a00,0 10px 14px rgba(0,30,80,.35),inset 0 2px 1px #fff,inset 0 -5px 7px rgba(160,90,0,.35)}
.btn:hover::after{left:130%}
.btn:active{transform:translateY(3px);box-shadow:0 0 0 1px #f2b705,0 0 10px 2px rgba(255,214,70,.7),0 1px 0 #b87a00,inset 0 2px 5px rgba(160,90,0,.4)}
.btn.blue{color:#fff;background:linear-gradient(#4a94f0,#1f55b8 55%,#14409a);border-color:#d6ebff;box-shadow:0 0 0 1px #3b86e8,0 0 14px 3px rgba(110,185,255,.8),0 4px 0 #0b2a66,0 7px 10px rgba(0,30,80,.35),inset 0 2px 1px rgba(255,255,255,.8),inset 0 -5px 7px rgba(0,20,90,.4)}
.btn.blue:hover{box-shadow:0 0 0 1px #3b86e8,0 0 22px 6px rgba(110,185,255,.95),0 6px 0 #0b2a66,0 10px 14px rgba(0,30,80,.35),inset 0 2px 1px #fff,inset 0 -5px 7px rgba(0,20,90,.4)}
.btn.blue::before{background:linear-gradient(rgba(255,255,255,.4),rgba(255,255,255,.03))}
.btn.sm{padding:6px 14px;font-size:16px}
@media (prefers-reduced-motion:reduce){.btn,.btn::after{transition:none}}
.hero{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:24px;color:#fff;
  border:2px solid #6cf;border-radius:14px;background:linear-gradient(135deg,#0d5aa7,#06214d);box-shadow:inset 0 0 40px #3cf6;margin-bottom:14px}
.hero .btn{margin-top:24px}
h1{font:bold 28px/1.2 var(--font);margin:0;max-width:420px}
.planet{width:200px;height:200px;flex:none;border-radius:12px;object-fit:cover;animation:spin 5s linear infinite}
@keyframes spin{to{transform:rotate(-360deg)}}
@media (prefers-reduced-motion:reduce){.planet{animation:none}}
.cols{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:12px;margin-top:12px;margin-bottom:12px}
.panel{border:2px solid #5ab4f0;border-radius:12px;overflow:hidden;background:#eef8ff;margin-bottom:12px}
.neo-header{position:relative;overflow:hidden;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;padding:10px 28px;font:700 17px "Fredoka","Nunito",sans-serif;color:#fff;text-shadow:0 1px 1px #024;background-color:#1b74c0;background-image:linear-gradient(#7fd0ff,#2a8ee0 49%,#1270c4 50%,#2286d8);border:1px solid #dff3ff;border-radius:12px;box-shadow:0 4px 0 #0b2a66,0 7px 10px rgba(0,30,80,.35),inset 0 2px 1px rgba(255,255,255,.8),inset 0 -5px 7px rgba(0,20,90,.4);transition:none;cursor:pointer}
.neo-header::before{content:"";position:absolute;z-index:-1;left:7%;right:7%;top:2px;height:46%;border-radius:inherit;background:linear-gradient(rgba(255,255,255,.7),rgba(255,255,255,.05));pointer-events:none}
.neo-header::after{content:"";display:none}
.neo-header.active{background-color:#1b74c0;background-image:linear-gradient(#9fdcff,#3aa0e8 50%,#1b74c0)}
.panel h2{margin:0;width:100%;text-align:center;cursor:default;border-radius:0;box-shadow:none}
.panel h2::before{border-radius:999px}
.body{padding:12px}
.body > .btn{width:100%;justify-content:center}
.stats-counter{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px;padding:6px 8px;background-color:#000;background-image:linear-gradient(#333,#000);border:2px solid #5b7f99;box-shadow:inset 1px 1px 0 #000,inset -1px -1px 0 #444,2px 2px 0 #0b2a66}
.stats-counter-label{font:800 10px Tahoma,Verdana,sans-serif;color:#9fd8ff;text-transform:uppercase;letter-spacing:.5px}
.stats-counter-digits{font:bold 18px "Courier New",monospace;color:#5cff5c;letter-spacing:2px;text-shadow:0 0 6px #2aff2a}
.stats-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.stat{padding:6px 7px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;border-radius:0;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66}
.stat span{display:block;font:800 10px Tahoma,Verdana,sans-serif;color:#33506b;text-transform:uppercase;letter-spacing:.3px}
.stat b{display:block;font:bold 19px/1.1 Tahoma,Verdana,sans-serif;color:#123}
.stat small{display:inline-block;margin-top:2px;padding:1px 4px;background-color:#fff3b0;background-image:linear-gradient(#fff3b0,#ffe680);border:1px solid #c9a227;font:800 9px Tahoma,Verdana,sans-serif;color:#4a3a00}
.stats-chart{margin-top:10px;padding:6px;background-color:#e6eef7;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4}
.stats-chart-head{display:flex;justify-content:space-between;margin-bottom:6px;font:800 10px Tahoma,Verdana,sans-serif;color:#33506b;text-transform:uppercase}
.stat-row{display:grid;grid-template-columns:72px 1fr 32px;align-items:center;gap:6px;margin-bottom:5px;font:700 11px Tahoma,Verdana,sans-serif;color:#123}
.stat-row>span{font-weight:700}
.stat-track{height:12px;border:2px solid #334e63;background:#c9d8e4;box-shadow:inset 1px 1px 0 #fff}
.stat-track i{display:block;height:100%;background-image:linear-gradient(#6fd0ff,#2f78d0);border-right:2px solid #334e63}
.stat-row>b{text-align:right;font:800 11px Tahoma,Verdana,sans-serif}
.stats-footer{display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:8px;border-top:2px solid #6f8fa8;font:800 10px Tahoma,Verdana,sans-serif;color:#33506b;text-transform:uppercase}
.stats-footer b{font:bold 14px Tahoma,Verdana,sans-serif;color:#123}
.simple-stats{display:flex;gap:8px;margin:0 0 10px}
.simple-stat{flex:1;padding:7px 8px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;border-radius:0;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66}
.simple-stat span{display:block;font:800 10px Tahoma,Verdana,sans-serif;color:#33506b;text-transform:uppercase;letter-spacing:.3px}
.simple-stat b{display:block;font:bold 18px Tahoma,Verdana,sans-serif;color:#123}
.activity-feed{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.activity-item{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;border-radius:0;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66;font:700 11px Tahoma,Verdana,sans-serif;color:#123}
.activity-user{font-weight:800}
.activity-action{color:#33506b}
.activity-target{font-weight:800;color:#1f55b8}
.activity-time{font:800 10px Tahoma,Verdana,sans-serif;color:#6b829c}
.creator-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.creator-list li{display:flex;align-items:center;gap:6px;padding:4px 6px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;border-radius:0;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66;font:700 11px Tahoma,Verdana,sans-serif;color:#123}
.rank{font-weight:800;color:#33506b;min-width:24px}
.creator-name{font-weight:800;color:#1f55b8;flex:1}
.creator-count{font:800 10px Tahoma,Verdana,sans-serif;color:#5a76ad}
.quick-links{display:flex;flex-direction:column;gap:6px}
.quick-link{display:block;padding:6px 8px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;border-radius:0;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66;text-decoration:none;font:700 12px Tahoma,Verdana,sans-serif;color:#123}
.quick-link:hover{text-decoration:none;background-color:#e6f1fb}
.trending-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.trending-item{display:flex;align-items:center;gap:6px;padding:6px 8px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;border-radius:0;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66;font:700 11px Tahoma,Verdana,sans-serif;color:#123}
.trending-rank{font-weight:800;color:#33506b;min-width:16px}
.trending-name{font-weight:800;color:#1f55b8;flex:1}
.trending-dl{font:800 10px Tahoma,Verdana,sans-serif;color:#5a76ad}
.tags-cloud{display:flex;flex-wrap:wrap;gap:4px}
.tag-chip{display:inline-block;padding:3px 8px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;border-radius:0;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4;font:700 10px Tahoma,Verdana,sans-serif;color:#123;cursor:pointer}
.tag-chip:hover{background-color:#e6f1fb}
.news-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.news-item{display:flex;flex-direction:column;gap:2px;padding:6px 8px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;border-radius:0;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66}
.news-date{font:800 10px Tahoma,Verdana,sans-serif;color:#33506b;text-transform:uppercase}
.news-text{font:700 11px Tahoma,Verdana,sans-serif;color:#123}
.support-text{margin:0 0 8px;font:12px Tahoma,Verdana,sans-serif;color:#123}
.support-tiers{display:flex;flex-direction:column;gap:4px;margin-bottom:8px}
.support-tier{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;border-radius:0;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66;font:700 11px Tahoma,Verdana,sans-serif;color:#123}
.support-tier span{font-weight:800}
.support-tier b{font:bold 12px Tahoma,Verdana,sans-serif;color:#1f55b8}
.site-status{display:flex;flex-direction:column;gap:4px}
.status-row{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);border:2px solid #6f8fa8;border-radius:0;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66;font:700 11px Tahoma,Verdana,sans-serif;color:#123}
.status-on{font-weight:800;color:#2a7a3f}
.status-val{font-weight:800;color:#1f55b8}
.quick-search-hint{margin:6px 0 0;font:10px Tahoma,Verdana,sans-serif;color:#5a76ad}
.creations-layout{display:grid;grid-template-columns:200px minmax(0,1fr);gap:12px;align-items:start}
.creations-sidebar{background:#eef8ff;border:2px solid #5ab4f0;border-radius:12px;padding:12px}
.creations-sidebar-head{font:700 16px "Fredoka","Nunito",sans-serif;color:#123;margin:0 0 8px}
.creations-sidebar h3{margin:12px 0 6px;font:700 13px "Fredoka","Nunito",sans-serif;color:#123}
.creations-sidebar h3:first-of-type{margin-top:0}
.creations-search input{width:100%}
.cat{display:block;width:100%;margin:0 0 4px;padding:6px 8px;border:1px solid #9cd;border-radius:8px;background:#fff;color:#13306b;font:700 12px "Nunito",sans-serif;text-align:left;cursor:pointer}
.cat.on{background:linear-gradient(#ffe678,#f7b81c 55%,#e9a000);color:#3a2a00;border-color:#fffbd0}
.sort-row{display:grid;gap:4px}
.sort-row label{font:800 10px Tahoma,Verdana,sans-serif;color:#33506b;text-transform:uppercase;letter-spacing:.4px}
.check-row{display:flex;align-items:center;gap:6px;margin:6px 0;font:700 12px "Nunito",sans-serif;color:#13306b}
.check-row input{width:auto;margin:0;accent-color:#1f55b8}
.clear-filters{width:100%;margin-top:10px;padding:7px;border:1px solid #9cd;border-radius:8px;background:#fff;color:#0b58d6;font:800 12px "Nunito",sans-serif;cursor:pointer}
.clear-filters:disabled{opacity:.5;cursor:default}
.creations-content{min-width:0}
.creations-tool{display:flex;flex-direction:column;align-items:center;margin:0 0 8px;min-width:0;text-align:center;gap:4px}
.creations-tool h2{margin:0;font:700 18px "Fredoka","Nunito",sans-serif;color:#123}
.creations-compact{margin-top:8px}
.empty{margin:12px 0;padding:18px;text-align:center;font-weight:700;color:#456;background:#eef8ff;border:2px dashed #5ab4f0;border-radius:12px}
.pricing-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;margin-bottom:8px}
.pricing-card{border:2px solid #6f8fa8;border-radius:12px;background-color:#fff;background-image:linear-gradient(#fff,#e6eef7);padding:14px 12px;text-align:center;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66;position:relative}
.pricing-card h3{margin:0 0 4px;font:700 20px "Fredoka","Nunito",sans-serif;color:#123}
.pricing-card small{display:block;font:800 11px Tahoma,Verdana,sans-serif;color:#33506b;text-transform:uppercase;letter-spacing:.4px;margin-bottom:8px}
.pricing-price{display:block;font:bold 34px/1 Tahoma,Verdana,sans-serif;color:#123;margin-bottom:10px}
.pricing-features{list-style:none;margin:0;padding:0;text-align:left;font:13px Tahoma,Verdana,sans-serif;color:#123}
.pricing-features li{position:relative;padding:0 0 6px 22px;margin-bottom:4px}
.pricing-card .btn{margin-top:10px}
.latest-panel{border:none;background:transparent;box-shadow:none;padding:0;margin-bottom:12px}
.latest-panel .body{padding:0}
.latest-title{margin:0 0 8px;font:800 20px/1.2 "Fredoka","Nunito",sans-serif;color:#fff;text-align:center;text-transform:uppercase;letter-spacing:.5px;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.latest-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.latest-grid .card{height:100%;display:flex;flex-direction:column}
.latest-grid .thumb{height:150px;object-fit:cover;border-radius:8px;width:100%;display:block}
.mods-layout{display:grid;grid-template-columns:200px minmax(0,1fr);gap:12px;align-items:start}
.mods-sidebar{background:#eef8ff;border:2px solid #5ab4f0;border-radius:12px;padding:12px}
.mods-sidebar-head{font:700 16px "Fredoka","Nunito",sans-serif;color:#123;margin:0 0 8px}
.mods-sidebar h3{margin:12px 0 6px;font:700 13px "Fredoka","Nunito",sans-serif;color:#123}
.mods-sidebar h3:first-of-type{margin-top:0}
.mods-search input{width:100%}
.mods-content{min-width:0}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
.card{background:#fff;border:1px solid #9cd;border-radius:8px;padding:5px;text-align:center}
.card b,.card small{display:block}
.thumb{aspect-ratio:1;width:100%;height:auto;object-fit:cover;border-radius:5px;display:block}
.scroll{overflow-x:auto}
table{width:100%;border-collapse:collapse}
th,td{padding:6px;text-align:left;border-bottom:1px solid #bde}
tbody tr:nth-child(odd){background:#fff}
input:not([type='checkbox']):not([type=radio]),select,textarea{display:block;width:100%;padding:9px 12px;font:600 15px "Nunito",sans-serif;color:#13306b;background:#fff;border:2px solid #5ea4dc;border-radius:8px}
textarea{resize:vertical;min-height:100px}
label{display:block;margin-bottom:12px;font-weight:700}
label input{margin-top:4px}
input[type="checkbox"],input[type="radio"]{appearance:none;width:12px;height:12px;border:2px solid #334e63;background:#fff;vertical-align:middle;cursor:pointer;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4}
input[type="checkbox"]:checked{background:#1f55b8;border-color:#1f55b8;box-shadow:inset 1px 1px 0 #0b2a66,inset -1px -1px 0 #0b2a66;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpolyline points='2 6 5 9 9 3' fill='none' stroke='%23fff' stroke-width='2.4'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:center;background-size:70%}
input[type="radio"]:checked{background:#1f55b8;border-color:#1f55b8;box-shadow:inset 1px 1px 0 #0b2a66,inset -1px -1px 0 #0b2a66;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Ccircle cx='6' cy='6' r='3' fill='%23fff'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:center;background-size:55%}
.auth-tabs{display:flex;gap:6px;margin-bottom:12px}
.auth-tab{flex:1;padding:8px 12px;border:1px solid #dff3ff;border-radius:999px;background:linear-gradient(#4a94f0,#1f55b8);color:#fff;font:700 14px "Fredoka","Nunito",sans-serif;cursor:pointer}
.auth-tab.on{background:linear-gradient(#ffe678,#f7b81c 55%,#e9a000);color:#3a2a00;border-color:#fffbd0}
.auth form label{margin-bottom:10px}
.auth form .btn{width:100%;justify-content:center;margin-top:4px}
.auth-note{min-height:1.4em;margin:10px 0 0;font-size:12px;color:#a33}
.auth-alt{margin:10px 0 0;font-size:12px}
.auth-alt a{color:#0b58d6;font-weight:800}
.auth-legal{margin:10px 0 0;font-size:11px;color:#456}
.auth-legal a{color:#0b58d6;font-weight:700}
.site-footer{position:relative;overflow:hidden;isolation:isolate;margin-top:auto;padding:18px 20px 14px;border-radius:12px;background-color:#1b74c0;background-image:linear-gradient(#7fd0ff,#2a8ee0 49%,#1270c4 50%,#2286d8);color:#fff;text-shadow:0 1px 1px #024;border:1px solid #dff3ff;box-shadow:0 4px 0 #0b2a66,0 7px 10px rgba(0,30,80,.35)}
.site-footer::before{content:"";position:absolute;z-index:-1;left:7%;right:7%;top:2px;height:46%;border-radius:inherit;background:linear-gradient(rgba(255,255,255,.7),rgba(255,255,255,.05));pointer-events:none}
.footer-grid{display:grid;grid-template-columns:1.4fr repeat(2,1fr);gap:20px;position:relative}
.footer-logo{font:bold 24px var(--font);color:#fff;text-shadow:0 0 8px #3cf,0 2px 0 #036}
.footer-brand p{margin-top:6px;max-width:34ch;font-size:13px}
.footer-col h3{margin:0 0 8px;font:700 15px "Fredoka","Nunito",sans-serif}
.footer-col ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.footer-col a{color:#eaf6ff;text-decoration:none;font-weight:700}
.footer-col a:hover{text-decoration:underline}
.footer-legal{position:relative;margin:16px 0 0;padding-top:12px;border-top:1px solid rgba(255,255,255,.35);text-align:center;font-size:12px}
@media(max-width:700px){.footer-grid{grid-template-columns:1fr 1fr}.footer-brand{grid-column:1/-1}}
@media(max-width:480px){.footer-grid{grid-template-columns:1fr}}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.mods-summary{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin:0 0 8px;font:700 12px Tahoma,Verdana,sans-serif;color:#33506b}
.mods-summary .btn{margin-left:auto}
.mods-updating{display:inline-flex;align-items:center;gap:4px;color:#0b58d6}
.mods-spinner{animation:spin 1s linear infinite}
.mods-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin:0 0 8px}
.mods-toolbar-right{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.mods-search{display:flex;align-items:center;gap:6px}
.mods-search-field{position:relative;display:flex;align-items:center;gap:6px;width:100%}
.mods-search-field svg{flex:none;color:#33506b}
.mods-search-field input{flex:1;width:auto;padding-left:34px}
.mods-search-inline{width:min(100%,320px)}
.mods-search-inline input{width:100%}
.mods-check{display:flex;align-items:center;gap:6px;margin:0;font:700 12px "Nunito",sans-serif;color:#13306b}
.mods-sort-inline{min-width:150px}
.mods-sort-inline select{width:auto}
.mods-refresh{margin-left:4px}
.mods-list{display:flex;flex-direction:column;gap:8px}
.mod-card{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:start;padding:12px;background:#fff;border:1px solid #bde;border-radius:8px}
.mod-card:hover{border-color:#5ab4f0}
.mod-card-body{min-width:0}
.mod-card-title{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font:700 19px/1.25 "Fredoka","Nunito",sans-serif;color:#123}
.mod-card-title a{color:inherit;text-decoration:none}
.mod-card-title a:hover{text-decoration:underline}
.mod-badge{display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border:1px solid #d9a300;background:#fff3b0;color:#4a3a00;font:800 10px Tahoma,Verdana,sans-serif;text-transform:uppercase;letter-spacing:.3px;border-radius:999px}
.mod-desc{margin:4px 0 6px;font-size:13px;line-height:1.4;color:#33506b}
.mod-meta{display:flex;flex-wrap:wrap;gap:4px 8px;margin:0;font-size:12px;color:#456}
.mod-meta a{color:#0b58d6}
.mod-card-actions{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;min-width:170px}
.mod-card-actions .btn{font-size:15px;padding:7px 14px}
.mods-loading,.mods-error,.mods-empty{display:flex;align-items:center;gap:12px;padding:18px;background:#eef8ff;border:2px dashed #5ab4f0;border-radius:12px}
.mods-loading p,.mods-error h3,.mods-empty p{margin:0}
.mods-error h3{margin:0 0 4px;font:700 18px "Fredoka","Nunito",sans-serif;color:#123}
.mods-error p{margin:0 0 8px;color:#33506b}
.mods-error .btn{flex:none}
.mods-error svg{flex:none;color:#b7791f}
.mods-empty{flex-direction:column;text-align:center}
.mods-banner{margin:0 0 8px;padding:8px 10px;background:#fff3b0;border:1px solid #d9a300;color:#4a3a00;font:700 12px "Nunito",sans-serif;border-radius:8px}
.mods-sidebar-note{margin-top:12px;padding-top:10px;border-top:1px solid #bde;font-size:12px;line-height:1.4;color:#33506b}
.mods-sidebar-note code{font-size:11px}
.publish-intro{font-size:14px;line-height:1.5;margin:0 0 12px}
.publish-intro a,.publish-sharing a{color:#0b58d6}
.publish-grid{margin-bottom:12px}
.publish-sample{margin:0 0 12px;padding:12px;background:#fff;border:1px solid #bde;border-radius:8px}
.publish-sample h3{margin:0 0 8px;font:700 18px "Fredoka","Nunito",sans-serif;color:#123}
.publish-sample pre{margin:0;padding:12px;overflow:auto;background:#123;color:#eaf6ff;border-radius:6px;font:12px/1.45 Consolas,Menlo,monospace}
.publish-sharing{margin:0 0 4px;padding:12px;background:#fff;border:1px solid #bde;border-radius:8px}
.publish-sharing h3{margin:0 0 6px;font:700 18px "Fredoka","Nunito",sans-serif;color:#123}
.publish-sharing p{margin:0 0 6px;font-size:13px;line-height:1.45;color:#123}
.publish-links{list-style:none;margin:0 0 6px;padding:0;display:grid;gap:6px;font-size:13px}
.publish-links code{font-size:12px}
.modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(4,20,40,.65)}
.modal{width:100%;max-width:520px;padding:18px;background:#eef8ff;border:2px solid #5ab4f0;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.modal h3{margin:0 0 8px;font:700 22px "Fredoka","Nunito",sans-serif;color:#123}
.modal-text{margin:0 0 10px;font-size:14px;line-height:1.45;color:#123}
.modal-text a{color:#0b58d6}
.modal-text code{font-size:12px}
.modal-warnings{margin:0 0 4px;padding-left:20px;font-size:13px;line-height:1.45;color:#4a3a00}
.modal-warnings li{margin:4px 0}
.modal-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:12px}
@media(max-width:700px){.cols{grid-template-columns:1fr}.planet{display:none}}
@media(max-width:700px){.mod-card{grid-template-columns:1fr}.mod-card-actions{justify-content:flex-start}.mods-search-inline{width:100%}.mods-toolbar-right{width:100%}.mods-summary .btn{margin-left:0}}
.blog-layout{display:grid;grid-template-columns:200px minmax(0,1fr);gap:12px;align-items:start}
.blog-sidebar{background:#eef8ff;border:2px solid #5ab4f0;border-radius:12px;padding:12px}
.blog-sidebar-head{font:700 16px "Fredoka","Nunito",sans-serif;color:#123;margin:0 0 8px}
.blog-sidebar h3{margin:12px 0 6px;font:700 13px "Fredoka","Nunito",sans-serif;color:#123}
.blog-sidebar h3:first-of-type{margin-top:0}
.blog-search input{width:100%}
.blog-cat{display:block;width:100%;margin:0 0 4px;padding:6px 8px;border:1px solid #9cd;border-radius:8px;background:#fff;color:#13306b;font:700 12px "Nunito",sans-serif;text-align:left;cursor:pointer}
.blog-cat.on{background:linear-gradient(#ffe678,#f7b81c 55%,#e9a000);color:#3a2a00;border-color:#fffbd0}
.blog-sort-row{display:grid;gap:4px}
.blog-sort-row label{font:800 10px Tahoma,Verdana,sans-serif;color:#33506b;text-transform:uppercase;letter-spacing:.4px}
.blog-clear{width:100%;margin-top:10px;padding:7px;border:1px solid #9cd;border-radius:8px;background:#fff;color:#0b58d6;font:800 12px "Nunito",sans-serif;cursor:pointer}
.blog-clear:disabled{opacity:.5;cursor:default}
.blog-content{min-width:0}
.blog-tool{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px;margin:0 0 8px}
.blog-tool h2{margin:0;font:700 18px "Fredoka","Nunito",sans-serif;color:#123}
.blog-tool span{font:800 11px Tahoma,Verdana,sans-serif;color:#33506b;text-transform:uppercase;letter-spacing:.4px}
.blog-featured{border:2px solid #6f8fa8;border-radius:12px;background:#fff;background-image:linear-gradient(#fff,#e6eef7);padding:14px;margin-bottom:10px;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66}
.blog-featured h3{margin:6px 0;font:700 24px/1.2 "Fredoka","Nunito",sans-serif;color:#123}
.blog-featured p{margin:0 0 8px;font-size:14px;line-height:1.45;color:#33506b}
.blog-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}
.blog-card{display:flex;flex-direction:column;gap:6px;padding:12px;background:#fff;border:1px solid #9cd;border-radius:8px;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66}
.blog-card h3{margin:0;font:700 18px/1.25 "Fredoka","Nunito",sans-serif;color:#123}
.blog-card p{margin:0;font-size:13px;line-height:1.45;color:#33506b}
.blog-tag{align-self:flex-start;padding:2px 8px;border:1px solid #9cd;border-radius:999px;background:#e6f4ff;color:#0b58d6;font:800 10px Tahoma,Verdana,sans-serif;text-transform:uppercase;letter-spacing:.4px}
.blog-meta{display:flex;flex-wrap:wrap;gap:4px 8px;margin-top:auto;padding-top:6px;font:700 11px Tahoma,Verdana,sans-serif;color:#456}
.blog-note{margin:10px 0 0;text-align:center;font-size:12px;line-height:1.4;color:#33506b}
.blog-featured-skeleton{display:flex;flex-direction:column;gap:10px}
.blog-skeleton-card{display:flex;flex-direction:column;gap:10px;padding:12px;background:#fff;border:1px solid #9cd;border-radius:8px;box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #a9b8c4,1px 1px 0 #0b2a66}
.blog-skeleton-line{display:block;height:12px;border-radius:4px;background:linear-gradient(90deg,#e6eef7,#f7fbff,#e6eef7);background-size:200% 100%;animation:blog-shine 1.4s ease-in-out infinite}
.blog-skeleton-tag{width:80px;height:18px;border-radius:999px}
.blog-skeleton-title{height:18px;width:85%}
.blog-skeleton-title-lg{height:28px;width:70%}
.blog-skeleton-text{width:100%}
.blog-skeleton-text.short{width:72%}
.blog-skeleton-meta{display:flex;gap:8px;margin-top:auto}
.blog-skeleton-pill{width:70px;height:12px;border-radius:999px}
.blog-skeleton-pill.short{width:50px}
@keyframes blog-shine{0%{background-position:200% 0}100%{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.blog-skeleton-line{animation:none}}
@media(max-width:700px){.blog-layout{grid-template-columns:1fr}}
`;