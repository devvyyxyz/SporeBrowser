import { useState } from "react";
import logo from "../assets/logos/spore-logo.png";
import galaxy from "../assets/images/galaxy-neutral.png";

function move(e) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", (e.clientX - r.left) / r.width - 0.5);
  e.currentTarget.style.setProperty("--y", (e.clientY - r.top) / r.height - 0.5);
}

function leave(e) {
  e.currentTarget.style.setProperty("--x", 0);
  e.currentTarget.style.setProperty("--y", 0);
}

export default function SporepediaHero({ image = galaxy, featured, onSearch = () => {}, initialQuery = "", badge = "Creature of the day" }) {
  const [q, setQ] = useState(initialQuery);
  const [flipped, setFlipped] = useState(false);
  const go = () => onSearch(q.trim());

  return (
    <section className="sh" onMouseMove={move} onMouseLeave={leave}>
      <style>{css}</style>
      <div
        className="sh-sky"
        style={{ backgroundImage: `url("${image}")` }}
        aria-hidden="true"
      />

      <div className="sh-text">
        <h1>Sporepedia</h1>
        <p>Explore creatures, buildings and vehicles from the community.</p>
        <div className="sh-search" role="search">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && go()}
            placeholder="Search creations"
            aria-label="Search creations"
          />
          <button onClick={go}>⌕ Search</button>
        </div>
      </div>

      <div className="sh-deck">
        {featured ? (
          <>
            <button
              className={`sh-tc${flipped ? " flip" : ""}`}
              onClick={() => setFlipped(!flipped)}
              aria-label={`Flip card for ${featured.name}`}
            >
              <span
                className="sh-face"
                style={{ backgroundImage: `url("${image}")` }}
              >
                <span className="sh-top">
                  <b>{featured.name}</b>
                  <em>
                    <img className="sh-pip" src={logo} alt="" />
                    {featured.rarity ??
                      (featured.rating != null ? `★ ${featured.rating.toFixed(1)}` : "")}
                  </em>
                </span>
                <span className="sh-art">
                  {featured.image ? (
                    <img src={featured.image} alt={featured.name} />
                  ) : null}
                </span>
                <span className="sh-info">
                  {featured.stats && Object.keys(featured.stats).length > 0 ? (
                    <span className="sh-stats">
                      {Object.entries(featured.stats).map(([k, v]) => (
                        <span key={k}>
                          {k}
                          <i>
                            {"●".repeat(v)}
                            {"○".repeat(Math.max(0, 5 - v))}
                          </i>
                        </span>
                      ))}
                    </span>
                  ) : null}
                  <span className="sh-bio">{featured.description}</span>
                  <span className="sh-foot">
                    <span>by {featured.creator}</span>
                    <span>No. {featured.number}</span>
                  </span>
                </span>
              </span>
              <span
                className="sh-face sh-back"
                style={{ backgroundImage: `url("${image}")` }}
              >
                <img className="sh-emblem" src={logo} alt="" />
                <span className="sh-top">
                  <b>{badge}</b>
                  <em>No. {featured.number}</em>
                </span>
              </span>
            </button>
            <a href={featured.href}>View creature</a>
          </>
        ) : (
          <div
            className="sh-skeleton"
            role="status"
            aria-label="Loading featured creation"
          >
            <span className="sh-sk-art" />
            <span className="sh-sk-line" />
            <span className="sh-sk-line short" />
          </div>
        )}
      </div>
    </section>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Alegreya:ital@0;1&family=Oswald:wght@600&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap");
.sh{--x:0;--y:0;position:relative;overflow:hidden;isolation:isolate;display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between;padding:48px;min-height:420px;box-sizing:border-box;border-radius:20px;background:#05030f;color:#fff;font-family:Fredoka,"Trebuchet MS",sans-serif}
.sh *{box-sizing:border-box}
.sh::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#03041ae6,#03041a99 40%,#03041a00 70%)}
.sh-sky{position:absolute;inset:-24px;z-index:-2;background-size:cover;background-position:center;transform:translate(calc(var(--x)*-24px),calc(var(--y)*-18px));transition:transform .25s ease-out}
.sh-text{flex:1 1 300px;max-width:460px}
.sh h1{margin:0;font-size:clamp(38px,7vw,64px);font-weight:700;line-height:1.1;color:#fff}
.sh p{margin:10px 0 24px;line-height:1.5;color:#d6ecff}
.sh-search{display:flex;gap:6px;padding:7px;border-radius:50px;border:1px solid #ffffff55;background:linear-gradient(135deg,#ffffff38,#ffffff0a 45%,#ffffff1f);backdrop-filter:blur(10px) saturate(1.9) brightness(1.15);-webkit-backdrop-filter:blur(10px) saturate(1.9) brightness(1.15);box-shadow:inset 1px 2px 1px #ffffffaa,inset -1px -2px 2px #8fd8ff77,inset 0 0 18px #ffffff22,0 12px 32px #0007}
.sh-search:focus-within{border-color:#fff}
.sh-search input{flex:1;min-width:0;border:0;outline:0;background:none;padding:0 14px;font:inherit;color:#fff}
.sh-search input::placeholder{color:#ffffffcc}
.sh-search button{white-space:nowrap;cursor:pointer;font:600 15px Fredoka,sans-serif;color:#fff;padding:11px 20px;border-radius:40px;border:1px solid #ffffff66;background:linear-gradient(#ffffff4d,#ffffff14);box-shadow:inset 1px 2px 1px #ffffff99,inset -1px -2px 2px #8fd8ff66}
.sh-search button:hover{background:#ffffff4d}
.sh-deck{flex:0 1 270px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:12px;perspective:900px}
.sh-deck a{color:#bfe6ff;font-size:14px}
.sh-skeleton{width:100%;max-width:270px;aspect-ratio:5/7.4;border-radius:14px;border:7px solid #dfe8f2;padding:12px;display:flex;flex-direction:column;gap:10px;background:linear-gradient(100deg,#141a2b 20%,#28324c 40%,#141a2b 60%);background-size:200% 100%;animation:sh-shimmer 1.4s linear infinite;box-shadow:8px 18px 30px #0008}
.sh-sk-art{flex:1;border-radius:2px;background:#0b1020}
.sh-sk-line{height:10px;border-radius:3px;background:#2a3550}
.sh-sk-line.short{width:60%}
@keyframes sh-shimmer{from{background-position:200% 0}to{background-position:-100% 0}}
.sh button:focus-visible,.sh a:focus-visible{outline:3px solid #ffd04a;outline-offset:3px}
.sh-tc{display:grid;width:100%;max-width:270px;aspect-ratio:5/7.4;padding:0;border:0;background:none;cursor:pointer;font-family:inherit;color:#fff;transform-style:preserve-3d;transform:rotateY(calc(var(--x)*18deg)) rotateX(calc(var(--y)*-18deg));transition:transform .4s ease-out}
.sh-tc.flip{transform:rotateY(calc(180deg + var(--x)*18deg)) rotateX(calc(var(--y)*-18deg))}
.sh-face{position:relative;overflow:hidden;isolation:isolate;grid-area:1/1;min-height:0;display:flex;flex-direction:column;justify-content:space-between;gap:7px;padding:9px;text-align:left;border-radius:14px;border:7px solid #dfe8f2;background-size:cover;background-position:center;box-shadow:inset 0 0 0 1px #0008,1px 1px 0 #b9c6d6,2px 2px 0 #a7b5c7,3px 3px 0 #95a4b8,4px 4px 0 #8392a7,5px 5px 0 #6f7e94,8px 18px 30px #000c;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.sh-face::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");opacity:.22;mix-blend-mode:overlay}
.sh-face::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(115deg,transparent 20%,#ff4fd8 33%,#ffe45c 42%,#4dffb8 50%,#43c6ff 58%,#a66bff 67%,transparent 80%),repeating-linear-gradient(55deg,#fff0 0 5px,#fff5 6px 7px);background-size:260% 260%,auto;background-position:calc(50% + var(--x)*150%) calc(50% + var(--y)*150%),0 0;mix-blend-mode:color-dodge;opacity:.32;transition:background-position .2s}
.sh-tc:hover .sh-face::after{opacity:.5}
.sh-back{transform:rotateY(180deg)}
.sh-top,.sh-info{display:flex;border:1px solid #ffffff66;border-radius:8px;background:#06112fe0}
.sh-top{justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;font-size:14px}
.sh-top em{white-space:nowrap;font-style:normal;font-size:11px;color:#ffd86b}
.sh-art{flex:1;min-height:0;display:flex;padding:4px}
.sh-art img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 14px #cdeeff)}
.sh-info{flex-direction:column;gap:5px;padding:7px 8px;font-size:11px}
.sh-stats{display:grid;grid-template-columns:1fr 1fr;gap:2px 10px}
.sh-stats span{display:flex;justify-content:space-between}
.sh-stats i{font-style:normal;color:#7fd4ff}
.sh-bio{line-height:1.35;color:#d6ecff;border-top:1px solid #fff3;padding-top:5px}
.sh-foot{display:flex;justify-content:space-between;font-size:10px;color:#a9c8ea}
.sh-emblem{margin:auto;width:130px;height:130px;filter:drop-shadow(0 0 18px #6cd0ff)}
.sh-pip{width:13px;height:13px;vertical-align:-2px;margin-right:3px}
@media (prefers-reduced-motion:reduce){.sh-tc{transition:none}}
.sh-tc .sh-face{font-family:Alegreya,Georgia,serif;color:#111a33;border-color:#d9dee6}
.sh-tc .sh-top,.sh-tc .sh-info{border:0;border-radius:3px;color:#111a33;background:linear-gradient(100deg,#cfd5de,#fbf8ee 30%,#e6e3da 65%,#c3cad6);box-shadow:inset 0 1px 0 #fff,inset 0 -1px 0 #0006,0 0 0 1px #55607a,0 1px 3px #0008;text-shadow:0 1px 0 #fffc}
.sh-tc .sh-top b{font:600 16px/1.2 Oswald,Impact,sans-serif;letter-spacing:.3px}
.sh-tc .sh-top em{color:#7a4b00;font:italic 12px Alegreya,Georgia,serif}
.sh-tc .sh-stats{font:600 11px Oswald,Impact,sans-serif}
.sh-tc .sh-stats i{color:#123e7c}
.sh-tc .sh-bio{color:#222b45;font-style:italic;border-top:1px solid #0004}
.sh-tc .sh-foot{color:#3d465e;font-size:10px}
.sh-tc .sh-art{margin:0 1px;border-radius:2px;box-shadow:inset 0 0 0 2px #d9dee6,inset 0 0 18px #000}
.sh-tc .sh-face::after{display:none}
.sh-tc .sh-face::after{display:block;opacity:1;mix-blend-mode:screen;background:linear-gradient(115deg,transparent 22%,#ffffff55 25%,transparent 28% 34%,#ffffff33 35%,transparent 36% 58%,#bfe9ff55 61%,transparent 64% 69%,#ffffff2e 70%,transparent 71%);background-size:220% 220%;background-position:calc(50% - var(--x,0)*130%) calc(50% - var(--y,0)*130%);transition:background-position .2s}
`;