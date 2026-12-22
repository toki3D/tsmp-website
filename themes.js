// Tokyo Core color themes (70 / 20 / 10)
// d = background 70%, s = cards and bars 20%, a = accent 10%, t = text, m = muted text, on = text on the accent
window.TSMP_THEMES = [
  { key: "lime",     name: "Night lime",          d: "#080b10", s: "#121a2b", a: "#9de64e", t: "#f1f5f9", m: "#8b97a8", on: "#0a1205", why: "What the site uses now. Clean, techy, Minecraft-grass green." },
  { key: "gold",     name: "Logo gold",           d: "#0a0b14", s: "#161a2e", a: "#f5b335", t: "#f5f3ee", m: "#9a9fb5", on: "#1d1200", why: "The gold TOKYOCORE letters from your logo. Premium and warm." },
  { key: "sakura",   name: "Sakura night",        d: "#0d0a10", s: "#1c1522", a: "#ff8fb7", t: "#fbf3f7", m: "#a596a8", on: "#2a0716", why: "The cherry blossoms from the logo. Soft and friendly." },
  { key: "wave",     name: "Wave blue",           d: "#060d18", s: "#0f1e35", a: "#5aa8ff", t: "#eef4fb", m: "#8ea3bf", on: "#04142b", why: "The blue cloud waves from the logo. Calm and trustworthy." },
  { key: "torii",    name: "Torii red",           d: "#0c0a0a", s: "#1b1616", a: "#ff4b3e", t: "#f7f1ef", m: "#a39794", on: "#ffffff", why: "Bold red. Strong and exciting, great for PvP and events." },
  { key: "straw",    name: "Straw hat",           d: "#0f0c09", s: "#1e1914", a: "#e0a15e", t: "#f6efe6", m: "#a99c8c", on: "#1f1203", why: "Straw and wood tones. Earthy and cozy, very survival." },
  { key: "emerald",  name: "Emerald",             d: "#08100c", s: "#112019", a: "#3ddc84", t: "#eef7f1", m: "#8fa89a", on: "#03170b", why: "Minecraft emerald. Fresh and rich." },
  { key: "amethyst", name: "Amethyst End",        d: "#0b0914", s: "#181430", a: "#b48cff", t: "#f3f0fb", m: "#9c95b8", on: "#160a33", why: "Purple of the End. Magical and mysterious." },
  { key: "lava",     name: "Nether lava",         d: "#100807", s: "#221311", a: "#ff7a1a", t: "#fbf1ec", m: "#ad968f", on: "#2a0f00", why: "Netherrack and lava. Hot and energetic." },
  { key: "diamond",  name: "Diamond",             d: "#060f12", s: "#0e1f25", a: "#4fe3dc", t: "#eefaf9", m: "#8fb0b2", on: "#032321", why: "Diamond cyan. Cool and a bit luxurious." },
  { key: "charcoal", name: "Charcoal + yellow",   d: "#1e2024", s: "#2b2d31", a: "#ffc93c", t: "#f2f3f5", m: "#a3a7ae", on: "#1e1600", why: "From the reel: gray stays calm, one yellow pops. Very app-like." },
  { key: "oak",      name: "Oak wood + sky",      d: "#1a120d", s: "#2a1d15", a: "#8ec9f5", t: "#f2e8da", m: "#b3a08c", on: "#062033", why: "From the reel: brown and cream with a baby-blue surprise." },
  { key: "moss",     name: "Moss + tomato",       d: "#0e1410", s: "#1a271f", a: "#e8412c", t: "#f3f5ef", m: "#9cab9f", on: "#ffffff", why: "From the reel: soft forest greens with one tomato red." },
  { key: "mint",     name: "Midnight mint",       d: "#0c0a17", s: "#19162e", a: "#7cf5c4", t: "#f1effa", m: "#9a96b5", on: "#04221a", why: "Deep purple night with a fresh mint glow. Dreamy and unique." },
  { key: "peach",    name: "Peach sunset",        d: "#120b10", s: "#23161e", a: "#ff9e7a", t: "#fbefea", m: "#ab9590", on: "#2b0d02", why: "Warm sunset peach. Friendly, cozy evenings." },
  { key: "frost",    name: "Frost",               d: "#0a0f17", s: "#152030", a: "#a5d8ff", t: "#eef5fc", m: "#8fa3bb", on: "#0a1a2b", why: "Icy pale blue. Perfect for a winter season." },
  { key: "neon",     name: "Neon magenta",        d: "#0a0712", s: "#170f26", a: "#ff3fd2", t: "#f8eefc", m: "#a493b2", on: "#2a0322", why: "Loud cyberpunk pink. Feels like a night arcade." },
  { key: "noir",     name: "Black + champagne + wine", d: "#0b0b0b", s: "#181615", a: "#9f2338", sc: "#d6bc8e", t: "#f3ede3", m: "#a8a092", on: "#fff6ef", why: "Tokio’s pick. 70% black, 20% champagne for text accents, codes, links and borders, 10% wine for buttons, tabs and tags." },
  { key: "lux",      name: "Black + champagne",   d: "#0b0b0b", s: "#1f1c18", a: "#d6bc8e", t: "#f3ede3", m: "#a8a092", on: "#1a1408", why: "Earlier pick. 70% black, 20% warm charcoal cards, 10% champagne for buttons and highlights. Looks like a luxury brand." },
  { key: "lux-wine", day: "lux-wine-day", name: "Black + wine + champagne", d: "#0a0708", s: "#221c17", a: "#722639", sc: "#d6bc8e", t: "#f3ede3", m: "#a8a092", on: "#fff6ef", why: "70% black, 20% warm champagne-brown cards with champagne lines, 10% wine for buttons, tabs and tags. Rich and classy." },
  { key: "lux-wine-day", night: "lux-wine", name: "Day: Cream + wine + champagne", d: "#f4ede3", s: "#fffaf2", a: "#722639", sc: "#94703c", t: "#231a1b", m: "#6f6359", on: "#fff6ef", why: "Light mode of Black + wine + champagne: warm cream paper, wine buttons, golden-brown lines." },
  { key: "lux-emerald", name: "Black + emerald + champagne", d: "#070a08", s: "#0f2e22", a: "#d6bc8e", t: "#f3ede3", m: "#a8a092", on: "#1a1408", why: "Black, dark emerald cards, champagne buttons. Feels like money." },
  { key: "lux-navy", name: "Black + navy + champagne", d: "#06080d", s: "#13213d", a: "#d6bc8e", t: "#f3ede3", m: "#a8a092", on: "#1a1408", why: "Black, navy cards, champagne buttons. Calm and official." },
  { key: "lux-plum", name: "Black + plum + champagne", d: "#09070b", s: "#2b1838", a: "#d6bc8e", t: "#f3ede3", m: "#a8a092", on: "#1a1408", why: "Black, plum-purple cards, champagne buttons. Royal and mysterious." },
  { key: "lux-rose", name: "Black + sakura + champagne", d: "#0a0709", s: "#3a1828", a: "#d6bc8e", t: "#f3ede3", m: "#a8a092", on: "#1a1408", why: "Black, deep sakura-rose cards, champagne buttons. Matches the logo blossoms." },
  { key: "lux-teal", name: "Black + teal + champagne", d: "#060a0b", s: "#0e2c30", a: "#d6bc8e", t: "#f3ede3", m: "#a8a092", on: "#1a1408", why: "Black, deep teal cards, champagne buttons. Like the logo waves." },
  { key: "royal",    name: "Royal indigo",        d: "#070a1a", s: "#10163a", a: "#6d83ff", t: "#eef0ff", m: "#8e94c0", on: "#ffffff", why: "Deep royal blue. Strong and official." },
  { key: "coral",    name: "Coral reef",          d: "#071013", s: "#10232a", a: "#ff6f61", t: "#f2f7f7", m: "#8fa6a8", on: "#2b0603", why: "Deep sea teal with coral. Ocean and beach vibes." },
  { key: "mono",     name: "Bedrock mono",        d: "#0b0b0c", s: "#19191b", a: "#ffffff", t: "#f2f2f2", m: "#9a9a9e", on: "#0b0b0c", why: "Only black, gray and white. Super clean and serious." },
  { key: "rose",     name: "Rose gold",           d: "#120d0e", s: "#231a1c", a: "#f0a6a0", t: "#f8eeed", m: "#ab9896", on: "#2b0d0b", why: "Soft rose gold. Elegant and gentle." },
  { key: "snow",     name: "Day: Snow shrine",    d: "#f5f1ea", s: "#ffffff", a: "#e0412b", t: "#1c1917", m: "#6b625a", on: "#ffffff", why: "Light mode: snowy paper and shrine red. Stands out from other servers." },
  { key: "paper",    name: "Day: Sakura paper",   d: "#fbf5f7", s: "#ffffff", a: "#d6336c", t: "#26151c", m: "#7a6670", on: "#ffffff", why: "Light mode: pink-white with deep sakura." },
  { key: "sage",     name: "Day: Sage + tomato",  d: "#f4f5ef", s: "#ffffff", a: "#e8412c", t: "#1f2a22", m: "#66705f", on: "#ffffff", why: "Light mode version of the reel's sage, off-white and tomato." },
  { key: "sky",      name: "Day: Clear sky",      d: "#eef4fb", s: "#ffffff", a: "#2563eb", t: "#0f172a", m: "#5b6b80", on: "#ffffff", why: "Light mode: bright sky blue. Clean and simple." },
  { key: "royal-day", name: "Day: Royal indigo",  d: "#f3f4fb", s: "#ffffff", a: "#4255e8", t: "#12163a", m: "#5d6390", on: "#ffffff", why: "Light version of Royal indigo: soft lavender-white with a strong royal blue." },
  { key: "coral-day", name: "Day: Coral reef",    d: "#eef6f5", s: "#ffffff", a: "#dc4b3b", t: "#0c2a2e", m: "#557174", on: "#ffffff", why: "Light version of Coral reef: sea-foam white, deep teal text and coral buttons." },
];

window.applyTsmpTheme = function (key) {
  const t = TSMP_THEMES.find(x => x.key === key) || TSMP_THEMES[0];
  const r = document.documentElement.style;
  const v = {
    "--bg": `color-mix(in srgb, ${t.d}, ${t.a} 4%)`, "--card": `color-mix(in srgb, ${t.s}, ${t.a} 4%)`, "--accent": t.a, "--sec": t.sc || t.a, "--text": t.t, "--muted": `color-mix(in srgb, ${t.t} 62%, transparent)`, "--on": t.on,
    "--panel": `color-mix(in srgb, ${t.s} 55%, ${t.d})`,
    "--card2": `color-mix(in srgb, ${t.s}, ${t.t} 6%)`,
    "--line": (t.sc ? `color-mix(in srgb, ${t.s}, ${t.sc} 16%)` : `color-mix(in srgb, ${t.s}, ${t.t} 9%)`),
    "--line2": (t.sc ? `color-mix(in srgb, ${t.s}, ${t.sc} 30%)` : `color-mix(in srgb, ${t.s}, ${t.t} 17%)`),
    "--soft": `color-mix(in srgb, ${t.t} 87%, transparent)`,
  };
  for (const k in v) r.setProperty(k, v[k]);
  document.documentElement.dataset.theme = t.key;
  const h = t.d.replace("#", ""), lum = (0.299 * parseInt(h.slice(0, 2), 16) + 0.587 * parseInt(h.slice(2, 4), 16) + 0.114 * parseInt(h.slice(4, 6), 16)) / 255;
  document.documentElement.dataset.tone = lum > 0.6 ? "light" : "dark";
  try { localStorage.setItem("tsmp-theme-v2", t.key); } catch (e) {}
  return t;
};

// light / dark switch: swaps a theme for its day or night partner
window.applyTsmpMode = function (m, save) {
  const cur = TSMP_THEMES.find(x => x.key === document.documentElement.dataset.theme) || TSMP_THEMES[0];
  if (m === "light" && cur.day) applyTsmpTheme(cur.day);
  if (m === "dark" && cur.night) applyTsmpTheme(cur.night);
  if (save) try { localStorage.setItem("tsmp-mode", m); } catch (e) {}
};

window.applyTsmpNav = function (n) {
  if (!["island", "hotbar", "clean", "twotier"].includes(n)) n = "island";
  document.documentElement.dataset.nav = n;
  try { localStorage.setItem("tsmp-nav", n); } catch (e) {}
};

window.applyTsmpHead = function (h) {
  if (!["rubik", "pixel", "grotesk"].includes(h)) h = "rubik";
  document.documentElement.dataset.head = h;
  try { localStorage.setItem("tsmp-head", h); } catch (e) {}
};

window.applyTsmpBg = function (b) {
  if (!["sky", "world", "dusk", "blocks"].includes(b)) b = "dusk";
  document.documentElement.dataset.bg = b;
  try { localStorage.setItem("tsmp-bg", b); } catch (e) {}
};

window.applyTsmpEdge = function (e) {
  if (!["skyline", "glow", "steps"].includes(e)) e = "glow";
  document.documentElement.dataset.edge = e;
  try { localStorage.setItem("tsmp-edge", e); } catch (err) {}
};

window.applyTsmpSup = function (s) {
  if (!["cards", "hub", "rows", "pixel", "color", "chat", "terminal", "flip", "tickets", "orb", "scenes"].includes(s)) s = "orb";
  document.documentElement.dataset.sup = s;
  try { localStorage.setItem("tsmp-sup", s); } catch (err) {}
};

window.applyTsmpVote = function (v) {
  if (!["cards", "hotbar", "stamp", "quest", "chat", "signs"].includes(v)) v = "stamp";
  document.documentElement.dataset.vote = v;
  try { localStorage.setItem("tsmp-vote", v); } catch (err) {}
};

window.applyTsmpFaq = function (q) {
  if (!["plain", "search", "split", "chat", "book", "grid"].includes(q)) q = "split";
  document.documentElement.dataset.faq = q;
  try { localStorage.setItem("tsmp-faq", q); } catch (err) {}
};

(function () {
  let fq = new URLSearchParams(location.search).get("faq");
  if (!fq) try { fq = localStorage.getItem("tsmp-faq"); } catch (e) {}
  if (document.currentScript && !document.currentScript.dataset.noApply) applyTsmpFaq(fq);
  let sp = new URLSearchParams(location.search).get("sup");
  if (!sp) try { sp = localStorage.getItem("tsmp-sup"); } catch (e) {}
  if (document.currentScript && !document.currentScript.dataset.noApply) applyTsmpSup(sp);
  let vt = new URLSearchParams(location.search).get("vote");
  if (!vt) try { vt = localStorage.getItem("tsmp-vote"); } catch (e) {}
  if (document.currentScript && !document.currentScript.dataset.noApply) applyTsmpVote(vt);
  let bg = new URLSearchParams(location.search).get("bg");
  if (!bg) try { bg = localStorage.getItem("tsmp-bg"); } catch (e) {}
  if (document.currentScript && !document.currentScript.dataset.noApply) applyTsmpBg(bg);
  let ed = new URLSearchParams(location.search).get("edge");
  if (!ed) try { ed = localStorage.getItem("tsmp-edge"); } catch (e) {}
  if (document.currentScript && !document.currentScript.dataset.noApply) applyTsmpEdge(ed);
  let hd = new URLSearchParams(location.search).get("head");
  if (!hd) try { hd = localStorage.getItem("tsmp-head"); } catch (e) {}
  if (document.currentScript && !document.currentScript.dataset.noApply) applyTsmpHead(hd);
  let n = new URLSearchParams(location.search).get("nav");
  if (!n) try { n = localStorage.getItem("tsmp-nav"); } catch (e) {}
  if (document.currentScript && !document.currentScript.dataset.noApply) applyTsmpNav(n);
  let k = new URLSearchParams(location.search).get("theme");
  if (!k) try { k = localStorage.getItem("tsmp-theme-v2"); } catch (e) {}
  if (document.currentScript && !document.currentScript.dataset.noApply) {
    applyTsmpTheme(k || "lux-wine");
    let md = null; try { md = localStorage.getItem("tsmp-mode"); } catch (e) {}
    if (md) applyTsmpMode(md);
  }
})();
