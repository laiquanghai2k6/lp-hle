"use client";
import { useEffect, useState } from "react";
import { motion, MotionConfig, AnimatePresence, useScroll, useTransform } from "framer-motion";

const NAV = [["HOME","home"],["DISCOVER","discover"],["SKINCARE","skincare"],["MAKEUP","makeup"],["BRANDS","brands"],["BEAUTY STORIES","stories"],["MY COLLECTION","collection"]];
// test
// To use real photos: set the "img" field; <Thumb /> renders it with <img>
const PRODUCTS = [
  { id:1, name:"Radiant Serum 30ml", brand:"MUSE SKIN", price:420000, rating:4.8, reviews:312, cat:"Skincare", bg:"#E8D9C8", fg:"#7A1F2B", shape:"dropper", tag:"Best seller", img:"/images/product-1.jpg" },
  { id:2, name:"Hydra Cream 50ml", brand:"MUSE SKIN", price:520000, rating:4.7, reviews:208, cat:"Skincare", bg:"#EFE2D3", fg:"#3B2418", shape:"jar", img:"/images/product-2.jpg" },
  { id:3, name:"Velvet Lip Colour", brand:"MUSE SKIN", price:195000, rating:4.9, reviews:540, cat:"Makeup", bg:"#7A1F2B", fg:"#F6EFE6", shape:"tube", tag:"New", img:"/images/product-3.jpg", pos:"0% 50%" },
  { id:4, name:"Gentle Foaming Cleanser 150ml", brand:"MUSE SKIN", price:250000, rating:4.6, reviews:176, cat:"Skincare", bg:"#D9B8A8", fg:"#3B2418", shape:"bottle", img:"/images/product-4.jpg" },
  { id:5, name:"Glow Cushion", brand:"MUSE SKIN", price:480000, rating:4.8, reviews:289, cat:"Makeup", bg:"#3B2418", fg:"#E8C4BB", shape:"compact", img:"/images/product-3.jpg", pos:"100% 60%" },
  { id:6, name:"Glow Sheet Mask", brand:"MUSE SKIN", price:180000, rating:4.7, reviews:421, cat:"Skincare", bg:"#F1D4CC", fg:"#7A1F2B", shape:"jar", img:"/images/product-6.jpg" },
];
const BRANDS = [["Laneige","Hydration and sleeping masks"],["Skin1004","Centella and skin recovery"],["Romand","Lip tints and youthful makeup"],["Clio","Base, eye and lip makeup"],["Round Lab","Gentle cleansing"],["Banila Co","Makeup removal"]];
const STORIES = [
  { t:"A 5-step routine for plump, hydrated skin", d:"From cleanser to sunscreen: what each step does and which ones you can skip.", tag:"Skincare 101", img:"/images/pink.jpg", a:"#E8C4BB", b:"#7A1F2B", big:true },
  { t:"Read an ingredient list in 3 minutes", d:"Three groups of active ingredients to know before you buy a serum.", tag:"Know-how", img:"/images/product-4.jpg", a:"#EFE2D3", b:"#3B2418" },
  { t:"Rosy brown makeup for school days", d:"One palette, four quick looks.", tag:"Makeup", img:"/images/product-3.jpg", a:"#D9B8A8", b:"#7A1F2B" },
];
const BUY_URL = "#"; // replace with the client's Shopee / Zalo / order form link
const fmt = (n) => n.toLocaleString("en-US") + " VND";

function Bottle({ shape, fg, bg }) {
  const common = { fill: fg };
  const shapes = {
    dropper: <><rect x="38" y="4" width="24" height="22" rx="8" {...common}/><rect x="45" y="26" width="10" height="14" {...common}/><rect x="22" y="40" width="56" height="100" rx="14" {...common}/><rect x="30" y="70" width="40" height="40" rx="4" fill={bg} opacity=".35"/></>,
    jar: <><rect x="14" y="44" width="72" height="22" rx="6" {...common}/><rect x="18" y="68" width="64" height="58" rx="14" {...common}/><rect x="28" y="84" width="44" height="22" rx="4" fill={bg} opacity=".35"/></>,
    tube: <><rect x="34" y="4" width="32" height="26" rx="6" {...common}/><path d="M26 34h48l-4 104H30z" {...common}/><rect x="36" y="70" width="28" height="30" rx="4" fill={bg} opacity=".3"/></>,
    compact: <><circle cx="50" cy="76" r="48" {...common}/><circle cx="50" cy="76" r="34" fill={bg} opacity=".3"/><circle cx="50" cy="76" r="6" {...common}/></>,
    bottle: <><rect x="40" y="2" width="20" height="20" rx="5" {...common}/><rect x="44" y="22" width="12" height="14" {...common}/><path d="M24 48q0-12 14-12h24q14 0 14 12v84q0 10-10 10H34q-10 0-10-10z" {...common}/><rect x="32" y="72" width="36" height="42" rx="4" fill={bg} opacity=".35"/></>,
  };
  return <svg viewBox="0 0 100 150" aria-hidden="true">{shapes[shape]}</svg>;
}

function Thumb({ p }) {
  const [bad, setBad] = useState(false);
  if (bad) return <Bottle shape={p.shape} fg={p.fg} bg={p.bg} />;
  return <img className="photo" src={p.img} alt={p.name} style={{ objectPosition: p.pos }} onError={() => setBad(true)} />;
}

function HeroArt() {
  const [bad, setBad] = useState(false);
  if (bad) return <svg viewBox="0 0 300 400" aria-hidden="true"><circle cx="150" cy="150" r="90" fill="#F6EFE6" opacity=".55"/><g transform="translate(105 120) scale(1.5)"><Bottle shape="dropper" fg="#7A1F2B" bg="#E8C4BB" /></g></svg>;
  return <img className="photo" src="/images/hero.jpg" alt="MUSE SKIN" onError={() => setBad(true)} />;
}

const Stars = ({ r, n }) => (
  <span className="stars" aria-label={`${r} out of 5 stars`}>
    {"★".repeat(Math.round(r))}{"☆".repeat(5 - Math.round(r))}<small>{r} ({n})</small>
  </span>
);

function Card({ p, liked, onLike }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }}
      transition={{ duration: .6, ease: [.2, .7, .2, 1] }} className="card">
      <div className="thumb" style={{ background: p.bg }}>
        {p.tag && <span className="tag">{p.tag}</span>}
        <motion.button whileTap={{ scale: .8 }} className="heart" onClick={() => onLike(p.id)} aria-pressed={liked} aria-label={liked ? "Remove from collection" : "Add to collection"}>
          {liked ? "♥" : "♡"}
        </motion.button>
        <Thumb p={p} />
      </div>
      <div className="meta">
        <span className="brand">{p.brand}</span>
        <h3>{p.name}</h3>
        <div className="row"><Stars r={p.rating} n={p.reviews} /><span className="price">{fmt(p.price)}</span></div>
        <div className="acts">
          <a href="#" className="btn ghost" onClick={(e) => e.preventDefault()}>View Product</a>
          <a className="btn" href={BUY_URL} target="_blank" rel="noopener noreferrer">Buy now</a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Page() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState("All");
  const [liked, setLiked] = useState([]);
  const [toast, setToast] = useState("");
  const { scrollY } = useScroll();
  const archY = useTransform(scrollY, [0, 700], [0, -70]);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 1800); return () => clearTimeout(t); }, [toast]);

  const like = (id) => setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  const shown = PRODUCTS.filter((p) => cat === "All" || p.cat === cat);
  const saved = PRODUCTS.filter((p) => liked.includes(p.id));
  const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: .8, ease: [.2, .7, .2, 1] } };
  const line = (d) => ({ initial: { y: "105%" }, animate: { y: 0 }, transition: { duration: 1.1, delay: d, ease: [.16, 1, .3, 1] } });

  return (
    <MotionConfig reducedMotion="user">
      <header className={`nav ${solid ? "solid" : ""}`}>
        <div className="wrap">
          <a href="#home" className="logo">MUSE SKIN</a>
          <nav className={`links ${open ? "open" : ""}`} aria-label="Main navigation">
            {NAV.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
          </nav>
          <div className="cart">
            <a href="#collection" style={{display:"flex",gap:8,alignItems:"center"}}><span>Collection</span><span className="badge">{liked.length}</span></a>
            <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close" : "Menu"}</button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="wrap grid">
            <div>
              <h1>
                <span><motion.span style={{ display: "block" }} {...line(.1)}>Your Skin,</motion.span></span>
                <span><motion.span style={{ display: "block" }} {...line(.25)}>Your <i>Story.</i></motion.span></span>
              </h1>
            </div>
            <div className="hero-side">
              <motion.p className="lede" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9, duration: 1 }}>
                Curated Korean-style beauty and articles that help you understand your skin.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: .8 }} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a className="btn" href="#skincare">Shop skincare</a>
                <a className="btn ghost" href="#stories">Read Beauty Stories</a>
              </motion.div>
              <motion.div className="arch" style={{ y: archY }} initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.4, delay: .4, ease: [.16, 1, .3, 1] }}>
                <HeroArt />
              </motion.div>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS].map(([b], i) => <span key={i}>{b} <em>✦</em></span>)}
          </div>
        </div>

        <section id="discover" className="discover">
          <div className="wrap grid">
            <motion.div {...reveal}>
              <h2>Discover the world of <em>beauty</em></h2>
              <p className="lede" style={{ marginTop: 20 }}>A little inspiration, a little self-care, and a whole lot of confidence.</p>
              <div className="pillars">
                {[["Choose the right products","Suggestions based on your skin type and budget, not on trends."],["Understand ingredients","Every product comes with a plain-English explanation of what it does."],["Tell your story","A personal collection to save the things you love."]].map(([t, d]) => (
                  <div className="pillar" key={t}><h3>{t}</h3><p>{d}</p></div>
                ))}
              </div>
            </motion.div>
            <motion.div className="collage" {...reveal}>
              <div className="tile"><img className="photo" src="/images/product-1.jpg" alt="Radiant Serum" /></div>
              <div className="tile"><img className="photo" src="/images/product-6.jpg" alt="Glow Sheet Mask" /></div>
            </motion.div>
          </div>
        </section>

        <section id="skincare" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="head">
              <motion.h2 {...reveal}>Featured <em>products</em></motion.h2>
              <div className="tabs" role="tablist">
                {["All", "Skincare", "Makeup"].map((c) => (
                  <button key={c} role="tab" aria-selected={cat === c} className={`tab ${cat === c ? "on" : ""}`} onClick={() => setCat(c)}>
                    {cat === c && <motion.span layoutId="tabpill" className="pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <motion.div layout className="products" id="makeup">
              <AnimatePresence mode="popLayout">
                {shown.map((p) => <Card key={p.id} p={p} liked={liked.includes(p.id)} onLike={like} />)}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <section id="brands" className="brands">
          <div className="wrap">
            <motion.h2 {...reveal}>Brands <em>we love</em></motion.h2>
            <div className="blist">
              {BRANDS.map(([b, d], i) => (
                <motion.a href="#" key={b} className="brow" onClick={(e) => e.preventDefault()} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .7, delay: i * .06 }}>
                  <strong>{b}</strong><span>{d}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section id="stories">
          <div className="wrap">
            <div className="head"><motion.h2 {...reveal}>Beauty <em>Stories</em></motion.h2><p className="lede">Short, practical beauty tips.</p></div>
            <div className="stories-grid">
              {[STORIES[0]].map((s) => <Story key={s.t} s={s} />)}
              <div className="side">{STORIES.slice(1).map((s) => <Story key={s.t} s={s} />)}</div>
            </div>
          </div>
        </section>

        <section id="collection" className="collection">
          <div className="wrap">
            <div className="head"><motion.h2 {...reveal}>My <em>Collection</em></motion.h2><p className="lede">Tap ♡ on a product to save it here.</p></div>
            {saved.length === 0 ? (
              <div className="empty"><h3 style={{ fontSize: 32 }}>Your collection is empty</h3><p>Tap ♡ on a product you like to get started.</p><a className="btn" href="#skincare">Browse products</a></div>
            ) : (
              <div className="mini"><AnimatePresence>{saved.map((p) => (
                <motion.div key={p.id} layout initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }} className="card">
                  <div className="thumb" style={{ background: p.bg }}><Thumb p={p} /></div>
                  <div className="meta"><span className="brand">{p.brand}</span><h3 style={{ fontSize: 22 }}>{p.name}</h3><span className="price">{fmt(p.price)}</span></div>
                </motion.div>))}</AnimatePresence></div>
            )}
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="big serif">MUSE SKIN</div>
          <form onSubmit={(e) => { e.preventDefault(); setToast("You're subscribed"); e.target.reset(); }}>
            <input type="email" required placeholder="Your email" aria-label="Email" />
            <button className="btn" type="submit">Get beauty news</button>
          </form>
          <small>© 2026 MUSE SKIN. Your Skin, Your Story.</small>
        </div>
      </footer>

      <AnimatePresence>
        {toast && (
          <motion.div role="status" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
            style={{ position: "fixed", bottom: 24, left: "50%", translateX: "-50%", background: "#3B2418", color: "#F6EFE6", padding: "12px 24px", borderRadius: 99, fontSize: 14, zIndex: 60 }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

function Story({ s }) {
  return (
    <motion.article className={`story ${s.big ? "big" : ""}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .8 }}>
      <div className="img"><div style={{ background: `linear-gradient(150deg, ${s.a}, ${s.b})` }}><img src={s.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", objectPosition: s.big ? "50% 20%" : "0% 50%" }} /></div></div>
      <small>{s.tag}</small>
      <h3>{s.t}</h3>
      <p>{s.d}</p>
    </motion.article>
  );
}