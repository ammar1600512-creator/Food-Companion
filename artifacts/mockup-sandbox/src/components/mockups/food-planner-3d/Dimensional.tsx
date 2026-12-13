import { useState, type ReactNode } from "react";

const iconPaths: Record<string, ReactNode> = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z" /><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20" /></>,
  bag: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3M9 13h6" /></>,
  home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
  basket: <><path d="m3 10 2 10h14l2-10zM8 10l4-7 4 7M9 13v4m6-4v4" /></>,
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

export function Dimensional() {
  const [activeNav, setActiveNav] = useState("Home");
  const [tonight, setTonight] = useState(false);
  const navItems = [
    ["Home", "home"],
    ["Recipes", "book"],
    ["Plan", "calendar"],
    ["Groceries", "basket"],
    ["Saved", "heart"],
  ];

  return (
    <main className="dimensional-screen" aria-label="Food Planner home screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap');
        * { box-sizing: border-box; }
        .dimensional-screen {
          --cream: #f8f6ef; --paper: #fffdf7; --ink: #23372d; --green: #315b45;
          --forest: #254b39; --sage: #dce7d9; --pale: #eef2e9; --tomato: #bd6249;
          --butter: #f3e8c8; --muted: #7d8579; --line: #e5e2d8;
          width: 100%; min-height: 100svh; height: 100svh; overflow: hidden;
          position: relative; color: var(--ink); background:
            radial-gradient(ellipse at 84% 2%, rgba(229, 218, 190, .28), transparent 31%),
            var(--cream); font-family: 'DM Sans', sans-serif;
          padding: max(24px, env(safe-area-inset-top)) 21px 0;
          display: flex; flex-direction: column;
        }
        .dimensional-screen:before {
          content: ''; position: absolute; inset: 0; pointer-events: none; opacity: .16;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.12'/%3E%3C/svg%3E");
          mix-blend-mode: multiply; z-index: 5;
        }
        .topline { display:flex; align-items:center; justify-content:space-between; padding: 0 1px; margin-bottom: 18px; z-index:1; }
        .brand { color:var(--green); font-size:10px; font-weight:700; letter-spacing:1.45px; text-transform:uppercase; }
        .greeting { font: 600 21px/1.18 'Fraunces', Georgia, serif; letter-spacing:-.35px; margin-top:5px; }
        .search-button { width:42px;height:42px;border-radius:15px;border:1px solid #e8e4d9;background:linear-gradient(145deg,#fffefa,#f0ede3);box-shadow:0 3px 0 #e0dccf,0 7px 13px rgba(55,69,49,.08);display:grid;place-items:center;color:var(--green);cursor:pointer; }
        .scroll-area { overflow:auto; scrollbar-width:none; padding-bottom: 14px; flex:1; min-height:0; z-index:1; }
        .scroll-area::-webkit-scrollbar { display:none; }
        .hero-wrap { perspective:860px; transform-style:preserve-3d; position:relative; padding:5px 5px 15px; margin-bottom:17px; }
        .hero-wrap:before {
          content:''; position:absolute; z-index:0; inset:4px 10px 10px 2px; border-radius:28px;
          background:linear-gradient(145deg,#e9e3d3,#d6d4c4 52%,#c3c9b9);
          border:1px solid rgba(255,255,255,.75); transform:translateZ(-24px) rotateX(3deg) rotateY(-5deg);
          box-shadow:0 5px 0 #b3bdac,0 13px 20px rgba(37,60,42,.15);
        }
        .hero {
          height:350px; position:relative; isolation:isolate; border-radius:25px; overflow:hidden; z-index:1;
          transform:translateZ(16px) rotateX(5.5deg) rotateY(-6deg); transform-origin:center center; transform-style:preserve-3d;
          border:1px solid rgba(255,255,255,.72);
          box-shadow:0 2px 0 #d3d7ca,0 7px 0 #b9c4b2,0 13px 0 #d9dccf,0 23px 29px rgba(41,61,43,.25);
          background:#a6a786;
        }
        .hero:after { content:''; position:absolute; inset:0; z-index:0; background:linear-gradient(180deg,rgba(21,37,27,.03) 20%,rgba(19,34,26,.07) 45%,rgba(17,31,23,.78) 100%); }
        .hero-image { position:absolute; width:100%;height:100%;inset:0;object-fit:cover;object-position:center 47%; transform:scale(1.015); }
        .hero-top { position:absolute; top:15px;left:15px;right:15px;display:flex;align-items:center;justify-content:space-between;z-index:2; }
        .pick-pill { border-radius:20px;background:rgba(255,253,247,.95);padding:8px 11px;color:var(--forest);font-size:9px;font-weight:700;letter-spacing:1px;box-shadow:0 2px 0 rgba(36,52,38,.16); }
        .time-pill { display:flex;align-items:center;gap:5px;color:#fffdf7;background:rgba(28,45,34,.72);border:1px solid rgba(255,255,255,.24);backdrop-filter:blur(8px);padding:7px 10px;border-radius:20px;font-size:11px; }
        .recipe-copy { position:absolute;z-index:2;left:19px;right:19px;bottom:18px;color:#fffdf7;transform:translateZ(34px); }
        .recipe-title { font:600 29px/.98 'Fraunces', Georgia, serif;letter-spacing:-.6px;max-width:280px;margin:0; }
        .recipe-subtitle { font-size:11px;line-height:1.4;margin:8px 0 13px;color:rgba(255,253,247,.91); }
        .make-button { min-height:46px;padding:0 15px;display:inline-flex;align-items:center;gap:10px;border:0;border-radius:14px;background:linear-gradient(145deg,#f8edcf,#eadcae);color:var(--forest);font:700 11px 'DM Sans',sans-serif;box-shadow:0 4px 0 #c5b98f,0 8px 13px rgba(23,37,28,.28);cursor:pointer;transition:transform .18s ease,box-shadow .18s ease; }
        .make-button:active { transform:translateY(2px);box-shadow:0 1px 0 #c5b98f; }
        .section-head { display:flex;align-items:flex-end;justify-content:space-between;margin:4px 1px 11px; }
        .eyebrow { color:var(--tomato);font-size:8px;letter-spacing:1.3px;font-weight:700;margin:0 0 5px; }
        .section-title { font:600 19px/1.1 'Fraunces',Georgia,serif;letter-spacing:-.2px;margin:0; }
        .head-arrow { display:grid;place-items:center;width:30px;height:30px;color:var(--green); }
        .week-card { min-height:86px;border:1px solid #d8e2d3;border-top-color:#fbfff8;border-radius:19px;padding:12px 13px;display:flex;align-items:center;gap:12px;background:linear-gradient(145deg,#f5f7f0 0%,#e4ebdf 78%,#dce6d7 100%);box-shadow:0 2px 0 #e7eee2,0 6px 0 #cbd8c7,0 13px 19px rgba(43,66,48,.13);margin-bottom:21px;transform:perspective(700px) rotateX(5deg) rotateY(-2deg) translateZ(9px);transform-style:preserve-3d; }
        .calendar-tile { width:46px;height:46px;border-radius:14px;display:grid;place-items:center;color:var(--green);background:linear-gradient(145deg,#fffefa,#f2f0e7);box-shadow:0 3px 0 #d8d8ca,0 7px 12px rgba(42,58,43,.13);transform:translateZ(16px); }
        .week-copy { flex:1; }
        .week-title { font-weight:700;font-size:13px;margin:0 0 3px; }
        .week-subtitle { color:var(--muted);font-size:10px;margin:0; }
        .week-chevron { color:var(--green); }
        .craving-head { margin-bottom:10px; }
        .shortcut-row { display:grid;grid-template-columns:1fr 1fr;gap:11px; }
        .shortcut { height:124px;border:1px solid transparent;border-top-color:rgba(255,255,255,.82);border-radius:18px;padding:12px 13px;position:relative;overflow:hidden;box-shadow:0 2px 0 rgba(255,255,255,.75),0 6px 0 rgba(83,104,73,.16),0 14px 19px rgba(44,58,44,.13);cursor:pointer;text-align:left;transform:perspective(600px) rotateX(5deg) rotateY(3deg) translateZ(8px);transform-style:preserve-3d; }
        .shortcut:after { content:'';position:absolute;right:-22px;top:-28px;width:76px;height:76px;border:1px solid rgba(255,255,255,.42);border-radius:50%;box-shadow:0 0 0 8px rgba(255,255,255,.12),0 0 0 16px rgba(255,255,255,.08); }
        .shortcut.recipe { background:linear-gradient(145deg,#f7edce,#efe2b8);border-color:#eee2bd; }
        .shortcut.grocery { background:linear-gradient(145deg,#e1eadd,#d3e1d1);border-color:#d6e1d3; }
        .shortcut-icon { width:38px;height:38px;border-radius:12px;background:linear-gradient(145deg,#fffefa,#f4f0e2);display:grid;place-items:center;color:var(--tomato);box-shadow:0 3px 0 rgba(53,66,48,.14),0 7px 10px rgba(53,66,48,.12);margin-bottom:8px;transform:translateZ(15px); }
        .grocery .shortcut-icon { color:var(--green); }
        .shortcut-title { font-size:12px;font-weight:700;margin:0 0 4px;position:relative;z-index:1; }
        .shortcut-caption { font-size:9px;line-height:1.3;color:#767c70;margin:0;position:relative;z-index:1; }
        .bottom-note { display:flex;align-items:center;justify-content:center;gap:7px;color:var(--muted);font-size:9px;margin:15px 0 3px; }
        .bottom-note svg { color:var(--tomato); }
        .bottom-nav { flex-shrink:0;position:relative;z-index:6;margin:0 -21px;padding:9px 10px max(14px,env(safe-area-inset-bottom));height:78px;background:rgba(255,253,247,.96);border-top:1px solid #e8e4d9;box-shadow:0 -6px 20px rgba(68,72,54,.06);display:flex;justify-content:space-around; }
        .nav-item { width:20%;min-height:48px;border:0;background:none;color:#81877d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:500 9px 'DM Sans',sans-serif;cursor:pointer;padding:1px 0; }
        .nav-item.active { color:var(--green);font-weight:700; }
        .nav-item.active svg { filter:drop-shadow(0 2px 2px rgba(49,91,69,.16)); }
        @media (max-width:380px) {
          .dimensional-screen { padding-left:16px;padding-right:16px; }
          .hero { height:330px; }.recipe-title{font-size:26px;}
          .bottom-nav { margin-left:-16px;margin-right:-16px; }
          .shortcut { padding:11px;height:120px; }
        }
        @media (prefers-reduced-motion: reduce) {
          *,*:before,*:after { animation-duration:.01ms !important;transition-duration:.01ms !important;scroll-behavior:auto !important; }
          .make-button:active { transform:none; }
        }
      `}</style>

      <header className="topline">
        <div>
          <div className="brand">the good table</div>
          <div className="greeting">A little more delicious.</div>
        </div>
        <button className="search-button" aria-label="Find a recipe" onClick={() => setActiveNav("Recipes")}>
          <Icon name="search" size={19} />
        </button>
      </header>

      <div className="scroll-area">
        <div className="hero-wrap">
          <article className="hero" aria-label="Featured Mediterranean chickpea bowl">
            <img className="hero-image" src="/__mockup/images/mediterranean-bowl.jpg" alt="Mediterranean chickpea bowl with tomatoes, cucumber, herbs, and tahini" />
            <div className="hero-top">
              <span className="pick-pill">THIS WEEK&apos;S PICK</span>
              <span className="time-pill"><Icon name="clock" size={13} />25 min</span>
            </div>
            <div className="recipe-copy">
              <h1 className="recipe-title">Mediterranean chickpea bowl</h1>
              <p className="recipe-subtitle">Crunchy, herby, and bright with lemon tahini.</p>
              <button className="make-button" onClick={() => setTonight(!tonight)}>
                {tonight ? "Planned for tonight" : "Make it tonight"}
                <Icon name="arrow" size={15} />
              </button>
            </div>
          </article>
        </div>

        <section aria-label="Weekly meal plan">
          <div className="section-head">
            <div>
              <p className="eyebrow">YOUR WEEK, AT A GLANCE</p>
              <h2 className="section-title">A plan that feels good</h2>
            </div>
            <span className="head-arrow"><Icon name="arrow" size={18} /></span>
          </div>
          <div className="week-card">
            <div className="calendar-tile"><Icon name="calendar" size={20} /></div>
            <div className="week-copy">
              <p className="week-title">0 meals planned</p>
              <p className="week-subtitle">Your next good meal is one tap away</p>
            </div>
            <span className="week-chevron"><Icon name="arrow" size={17} /></span>
          </div>
        </section>

        <section aria-label="Recipe and grocery shortcuts">
          <div className="section-head craving-head">
            <div>
              <p className="eyebrow">GOOD FOOD, NO FUSS</p>
              <h2 className="section-title">Start with a craving</h2>
            </div>
          </div>
          <div className="shortcut-row">
            <button className="shortcut recipe" onClick={() => setActiveNav("Recipes")}>
              <span className="shortcut-icon"><Icon name="book" size={18} /></span>
              <p className="shortcut-title">Find a recipe</p>
              <p className="shortcut-caption">Eight kitchen favorites</p>
            </button>
            <button className="shortcut grocery" onClick={() => setActiveNav("Groceries")}>
              <span className="shortcut-icon"><Icon name="bag" size={18} /></span>
              <p className="shortcut-title">Shop smarter</p>
              <p className="shortcut-caption">Your list, all in one place</p>
            </button>
          </div>
          <div className="bottom-note"><Icon name="heart" size={13} />Made for real life and second helpings.</div>
        </section>
      </div>

      <nav className="bottom-nav" aria-label="Main navigation">
        {navItems.map(([label, icon]) => (
          <button key={label} className={`nav-item ${activeNav === label ? "active" : ""}`} aria-current={activeNav === label ? "page" : undefined} onClick={() => setActiveNav(label)}>
            <Icon name={icon} size={19} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </main>
  );
}
