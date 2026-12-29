/* Effects shared by every invitation. FX.start({on:[...], ...}) picks the defaults; ?fx=a,b in the address overrides them. */
(function () {
  const LIST = [
    ["canh-hoa", "Cánh hoa rơi", "Pétales qui tombent", "Falling petals"],
    ["la-roi", "Lá rơi", "Feuilles qui tombent", "Falling leaves"],
    ["kim-tuyen", "Bụi kim tuyến", "Poussière d’or", "Gold dust"],
    ["dom-dom", "Đom đóm", "Lucioles", "Fireflies"],
    ["dom-sang", "Đốm sáng mờ", "Bokeh", "Soft bokeh"],
    ["tim", "Trái tim bay", "Cœurs qui montent", "Floating hearts"],
    ["bong-bong", "Bọt sâm panh", "Bulles de champagne", "Champagne bubbles"],
    ["chim-en", "Chim én bay qua", "Vol d’hirondelles", "Swallows flying by"],
    ["phao-giay", "Pháo giấy khi mở và khi nhận lời", "Confettis à l’ouverture et au oui", "Confetti on opening and on yes"],
    ["dung-dua", "Đồ treo đung đưa", "Objets qui se balancent", "Hanging things sway"],
    ["dat-xuong", "Từng món đặt xuống khi cuộn", "Objets posés au défilement", "Pieces settle as you scroll"],
    ["nghieng", "Nghiêng theo tay", "Relief au mouvement", "Tilts as you move"],
    ["lap-lanh", "Ánh kim lướt trên chữ", "Reflet doré sur le texte", "Foil gleam on lettering"],
    ["viet-tay", "Tên hiện như đang viết", "Prénoms qui s’écrivent", "Names write themselves"],
    ["gon-nuoc", "Gợn nước khi chạm", "Ondes sur l’eau", "Water ripples"],
    ["bong-la", "Bóng lá và nắng", "Ombres de feuilles", "Leaf shadows"],
    ["hat-phim", "Hạt phim cũ", "Grain de vieux film", "Old film grain"],
    ["den-chieu", "Đèn chiếu phim", "Faisceau de projecteur", "Projector beam"],
    ["den-nhay", "Đèn dây nhấp nháy", "Guirlande qui scintille", "Twinkling lights"]
  ];
  const TITLE = { vi: "Hiệu ứng", fr: "Effets", en: "Effects" }, root = document.documentElement;
  const css = document.createElement("style");
  css.textContent = `
#fxc{position:fixed;inset:0;width:100%;height:100%;max-width:none;pointer-events:none;z-index:40}
.fxl{position:fixed;inset:0;pointer-events:none;z-index:39;overflow:hidden}
@keyframes fxs{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}
.fx-dung-dua .fx-sway{animation:fxs 5.5s ease-in-out infinite;transform-origin:50% 0}
.fx-dung-dua .fx-sway:nth-child(even){animation-duration:6.7s;animation-delay:-2s}
.fx-dat-xuong .fx-drop{opacity:0;transform:translateY(-14px) scale(1.07) rotate(1.6deg)}
.fx-dat-xuong .fx-drop.fxin{opacity:1;transform:none;transition:opacity .5s var(--dl,0s),transform .9s var(--dl,0s) cubic-bezier(.2,.9,.25,1)}
@keyframes fxg{to{background-position:-160% 0}}
.fx-lap-lanh .fx-foil{background:linear-gradient(100deg,var(--f1) 38%,var(--f2) 48%,#fff 50%,var(--f2) 52%,var(--f1) 62%) 140% 0/260% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:fxg 6s ease-in-out infinite}
@keyframes fxw{from{clip-path:inset(-40% 105% -40% -10%)}to{clip-path:inset(-40% -12% -40% -10%)}}
.fx-viet-tay .fx-write{animation:fxw 2.2s var(--dl,.2s) cubic-bezier(.45,.05,.4,1) both}
.fxr{position:absolute;border:1.5px solid #fff;border-radius:50%;pointer-events:none;width:10px;height:4px;margin:-2px 0 0 -5px;animation:fxr 3.2s ease-out forwards;z-index:2}
@keyframes fxr{0%{transform:scale(1);opacity:.85}100%{transform:scale(17);opacity:0;border-width:.12px}}
@keyframes fxb{0%,100%{transform:rotate(-3deg) translate(0,0)}50%{transform:rotate(3deg) translate(14px,8px)}}
.fxbl{position:absolute;background:#1d2a14;filter:blur(8px);opacity:.13;-webkit-mask:url(anh/net-canh-la-dac.webp) center/contain no-repeat;mask:url(anh/net-canh-la-dac.webp) center/contain no-repeat;animation:fxb 9s ease-in-out infinite}
@keyframes fxh{0%{transform:translate(0,0)}20%{transform:translate(-3%,2%)}40%{transform:translate(2%,-3%)}60%{transform:translate(-2%,-2%)}80%{transform:translate(3%,3%)}100%{transform:translate(0,0)}}
.fxhp{position:absolute;inset:-6%;background:url(anh/hat.webp);opacity:.11;mix-blend-mode:overlay;animation:fxh .5s steps(1) infinite}
@keyframes fxv{0%,100%{opacity:0}8%,30%{opacity:.35}31%{opacity:0}62%{opacity:.25}70%{opacity:0}}
.fxvx{position:absolute;top:0;bottom:0;width:1px;background:#fff;animation:fxv 5s linear infinite}
@keyframes fxd{0%,100%{opacity:.5}45%{opacity:.62}50%{opacity:.42}55%{opacity:.6}}
.fxdc{position:absolute;left:50%;top:-6%;width:130%;height:100%;-webkit-mask:linear-gradient(#000 30%,#0000 92%);mask:linear-gradient(#000 30%,#0000 92%);transform:translateX(-50%);background:conic-gradient(from 158deg at 50% 0,#0000,#ffe9b84d 12deg 32deg,#0000 44deg);animation:fxd 1.3s linear infinite;mix-blend-mode:screen}
@keyframes fxn{0%,100%{opacity:1;filter:drop-shadow(0 0 5px #ffd56b)}50%{opacity:.55;filter:none}}
.fx-den-nhay .fx-bulb{animation:fxn 1.8s ease-in-out infinite}.fx-den-nhay .fx-bulb:nth-of-type(3n){animation-delay:-.6s}.fx-den-nhay .fx-bulb:nth-of-type(3n+1){animation-delay:-1.2s}
.fx-nghieng .fx-tilt{transition:translate .25s ease-out;translate:calc(var(--mx,0)*var(--dp,8px)) calc(var(--my,0)*var(--dp,8px))}
#fxb{position:fixed;z-index:61;left:max(.6rem,calc(50vw - 270px));bottom:max(.7rem,env(safe-area-inset-bottom));font:500 14px/1.3 system-ui,sans-serif;color:#222}
#fxb>button{min-height:44px;padding:0 1rem;border:1px solid #0002;border-radius:99px;background:#fff;color:#222;font:inherit;cursor:pointer;box-shadow:0 2px 10px #0003}
#fxp{position:absolute;left:0;bottom:52px;width:min(19rem,calc(100vw - 1.2rem));max-height:min(60vh,26rem);overflow:auto;background:#fff;border-radius:12px;box-shadow:0 6px 28px #0005;padding:.5rem}
#fxp label{display:flex;gap:.7rem;align-items:center;min-height:40px;padding:.2rem .5rem;cursor:pointer;border-radius:8px}#fxp label:hover{background:#f3f1ec}#fxp input{width:18px;height:18px;flex:none;accent-color:#222}
@media(prefers-reduced-motion:reduce){.fx-dat-xuong .fx-drop{opacity:1;transform:none}}`;
  document.head.append(css);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let O = {}, on = new Set(), cv, g, P = [], raf = 0, last = 0, layers = {}, timers = [];
  const R = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
  const W = () => innerWidth, H = () => innerHeight, col = () => { const w = Math.min(W(), O.full ? W() : 560); return [(W() - w) / 2, w]; };
  const COUNT = { "canh-hoa": 16, "la-roi": 12, "kim-tuyen": 46, "dom-dom": 18, "dom-sang": 12, "tim": 12, "bong-bong": 26, "chim-en": 3 };
  function born(k, first) {
    const [x0, w] = col(), p = { k, x: x0 + R(0, w), t: R(0, 9), s: 1, r: R(0, 7), a: 1 };
    if (k === "canh-hoa") Object.assign(p, { y: first ? R(-H() * .2, H()) : R(-60, -12), s: R(6, 12), vy: R(22, 44), vx: R(-8, 14), vr: R(-1, 1), c: pick(O.petal || ["#f6c9d4", "#fbe3e6", "#e79db0"]) });
    if (k === "la-roi") Object.assign(p, { y: first ? R(-H() * .2, H()) : R(-60, -12), s: R(8, 14), vy: R(24, 46), vx: R(-14, 14), vr: R(-1.2, 1.2), c: pick(O.leaf || ["#7f9a5a", "#a9b86d", "#5f7d49"]) });
    if (k === "kim-tuyen") Object.assign(p, { y: R(0, H()), s: R(.7, 2.1), vy: R(4, 13), vx: R(-5, 5), c: pick(O.dust || ["#e9c777", "#fff1c4", "#c99a45"]) });
    if (k === "dom-dom") Object.assign(p, { y: R(H() * .25, H()), s: R(1.4, 2.6), vx: 0, vy: 0 });
    if (k === "dom-sang") Object.assign(p, { y: R(0, H()), s: R(18, 52), vy: R(-7, -2), vx: R(-4, 4), c: pick(O.bokeh || ["255,226,170", "255,255,255"]) });
    if (k === "tim") Object.assign(p, { y: first ? R(0, H()) : H() + 20, s: R(6, 13), vy: R(-42, -20), vx: 0, c: pick(O.heart || ["#d9344a", "#f6a5bd", "#b80f1a"]) });
    if (k === "bong-bong") Object.assign(p, { y: first ? R(0, H()) : H() + 8, s: R(1.6, 4.6), vy: R(-64, -26), vx: 0 });
    if (k === "chim-en") Object.assign(p, { d: Math.random() < .5 ? 1 : -1, s: R(9, 15), y: R(H() * .06, H() * .4), wait: first ? R(0, 5) : R(4, 12) }), p.x = p.d > 0 ? x0 - 30 : x0 + w + 30, p.vx = p.d * R(60, 95);
    return p;
  }
  const heart = s => { g.beginPath(); g.moveTo(0, s * .9); g.bezierCurveTo(-s * 1.4, -s * .1, -s * .7, -s, 0, -s * .35); g.bezierCurveTo(s * .7, -s, s * 1.4, -s * .1, 0, s * .9); g.fill(); };
  function step(now) {
    raf = requestAnimationFrame(step); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    const d = Math.min(2, devicePixelRatio || 1); if (cv.width !== W() * d | 0 || cv.height !== H() * d | 0) { cv.width = W() * d | 0; cv.height = H() * d | 0; }
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W(), H()); const [x0, w] = col();
    g.save(); g.beginPath(); g.rect(x0, 0, w, H()); g.clip();
    for (let i = P.length; i--;) {
      const p = P[i]; p.t += dt; g.save(); g.globalAlpha = 1; let dead = false;
      if (p.k === "canh-hoa" || p.k === "la-roi") {
        p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.t * 1.1) * 18) * dt; p.r += p.vr * dt; dead = p.y > H() + 20;
        g.translate(p.x, p.y); g.rotate(p.r); g.scale(1, .45 + .55 * Math.abs(Math.sin(p.t * .9))); g.fillStyle = p.c; g.globalAlpha = .88; g.beginPath(); const s = p.s;
        if (p.k === "canh-hoa") { g.moveTo(0, s); g.bezierCurveTo(-s * 1.1, s * .2, -s * .8, -s, -s * .12, -s * .82); g.lineTo(0, -s * .62); g.lineTo(s * .12, -s * .82); g.bezierCurveTo(s * .8, -s, s * 1.1, s * .2, 0, s); g.fill(); g.globalAlpha = .25; g.fillStyle = "#8c2f4a"; g.beginPath(); g.ellipse(0, s * .55, s * .16, s * .4, 0, 0, 7); g.fill(); }
        else { g.moveTo(0, -s); g.quadraticCurveTo(s * .75, 0, 0, s); g.quadraticCurveTo(-s * .75, 0, 0, -s); g.fill(); g.strokeStyle = "#0003"; g.lineWidth = .7; g.beginPath(); g.moveTo(0, -s); g.lineTo(0, s * 1.2); g.stroke(); }
      } else if (p.k === "kim-tuyen") {
        p.y += p.vy * dt; p.x += p.vx * dt; dead = p.y > H(); const a = Math.pow(Math.abs(Math.sin(p.t * 1.3)), 3); g.globalAlpha = a; g.fillStyle = p.c; g.translate(p.x, p.y); g.rotate(.785); g.fillRect(-p.s / 2, -p.s / 2, p.s, p.s); if (p.s > 1.7) { g.globalAlpha = a * .5; g.rotate(-.785); g.fillRect(-p.s * 2.4, -.25, p.s * 4.8, .5); g.fillRect(-.25, -p.s * 2.4, .5, p.s * 4.8); }
      } else if (p.k === "dom-dom") {
        p.x += Math.sin(p.t * .7 + p.r) * 16 * dt; p.y += Math.cos(p.t * .5 + p.r) * 13 * dt; const a = .15 + .85 * Math.pow(Math.abs(Math.sin(p.t * .8)), 2), q = p.s * 7, G = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, q); G.addColorStop(0, `rgba(255,240,160,${a})`); G.addColorStop(.25, `rgba(255,215,100,${a * .4})`); G.addColorStop(1, "rgba(255,200,80,0)"); g.fillStyle = G; g.fillRect(p.x - q, p.y - q, q * 2, q * 2);
      } else if (p.k === "dom-sang") {
        p.y += p.vy * dt; p.x += p.vx * dt; dead = p.y < -p.s; g.fillStyle = `rgba(${p.c},${.07 + .1 * Math.abs(Math.sin(p.t * .5))})`; g.beginPath(); g.arc(p.x, p.y, p.s, 0, 7); g.fill();
      } else if (p.k === "tim") {
        p.y += p.vy * dt; dead = p.y < -20; g.translate(p.x + Math.sin(p.t) * 14, p.y); g.rotate(Math.sin(p.t * .9) * .25); g.globalAlpha = .75; g.fillStyle = p.c; heart(p.s);
      } else if (p.k === "bong-bong") {
        p.y += p.vy * dt; dead = p.y < -10; g.translate(p.x + Math.sin(p.t * 2) * 4, p.y); g.strokeStyle = "#d99a2e"; g.globalAlpha = .55; g.lineWidth = .8; g.beginPath(); g.arc(0, 0, p.s, 0, 7); g.stroke(); g.fillStyle = "#ffe7ad"; g.globalAlpha = .35; g.fill(); g.fillStyle = "#fff"; g.globalAlpha = .9; g.beginPath(); g.arc(-p.s * .35, -p.s * .35, p.s * .22, 0, 7); g.fill();
      } else if (p.k === "chim-en") {
        if ((p.wait -= dt) > 0) { g.restore(); continue; } p.x += p.vx * dt; p.y += Math.sin(p.t * 1.4) * 14 * dt; dead = p.x < x0 - 60 || p.x > x0 + w + 60;
        g.translate(p.x, p.y); g.scale(p.d, 1); g.rotate(Math.sin(p.t * 1.4) * .12); g.fillStyle = O.bird || "#33424f"; const s = p.s, f = Math.sin(p.t * (Math.sin(p.t * .8) > 0 ? 11 : 1.5)) * .8; g.beginPath(); g.moveTo(s * .9, 0); g.quadraticCurveTo(0, -s * .22, -s * .7, 0); g.lineTo(-s * 1.5, -s * .28); g.lineTo(-s * .95, .1 * s); g.lineTo(-s * 1.5, s * .32); g.lineTo(-s * .6, s * .12); g.quadraticCurveTo(0, s * .25, s * .9, 0); g.fill();
        for (const v of [1, .72]) { g.beginPath(); g.moveTo(s * .35, 0); g.quadraticCurveTo(-s * .1, -s * 1.1 * f * v, -s * .95, -s * 1.5 * f * v); g.quadraticCurveTo(-s * .3, -s * .5 * f * v, -s * .15, 0); g.fill(); }
      } else if (p.k === "giay") {
        p.vy += 340 * dt; p.vx *= 1 - .9 * dt; p.vy *= 1 - .7 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; dead = p.y > H() + 20 || p.t > 7; g.translate(p.x, p.y); g.rotate(p.r); g.scale(1, Math.cos(p.t * p.f)); g.fillStyle = p.c; if (p.h) heart(p.s * .8); else g.fillRect(-p.s / 2, -p.s * .32, p.s, p.s * .64);
      }
      g.restore(); if (dead) { if (p.k === "giay" || !on.has(p.k)) P.splice(i, 1); else P[i] = born(p.k); }
    }
    g.restore(); if (!P.length) { cancelAnimationFrame(raf); raf = 0; g.clearRect(0, 0, W(), H()); }
  }
  const run = () => { if (!raf && P.length) { last = performance.now(); raf = requestAnimationFrame(step); } };
  function burst() {
    if (!on.has("phao-giay") || calm) return; const [x0, w] = col(), c = O.confetti || ["#c23b52", "#f0c36a", "#f7d9de", "#7d9a6a"];
    for (let i = 0; i < 90; i++) { const L = i % 2; P.push({ k: "giay", x: L ? x0 : x0 + w, y: H() * .72, vx: (L ? 1 : -1) * R(90, 430), vy: R(-640, -260), r: R(0, 7), vr: R(-7, 7), f: R(3, 8), s: R(6, 11), t: 0, c: pick(c), h: O.hearts }); } run();
  }
  function ripple(el, x, y) { const r = document.createElement("span"); r.className = "fxr"; r.style.left = x + "px"; r.style.top = y + "px"; el.append(r); setTimeout(() => r.remove(), 3300); }
  let io;
  function mark() {
    const q = (s, c) => s && document.querySelectorAll(s).forEach(e => e.classList.add(c));
    q(O.sway, "fx-sway"); q(O.foil, "fx-foil"); q(O.write, "fx-write"); q(O.tilt, "fx-tilt"); q(O.bulb, "fx-bulb"); q(O.drop, "fx-drop");
    document.querySelectorAll(".fx-write").forEach((e, i) => e.style.setProperty("--dl", (O.writeDelay || .2) + i * .9 + "s"));
    document.querySelectorAll(".fx-tilt").forEach((e, i) => e.style.setProperty("--dp", [6, 12, 9, 15][i % 4] + "px"));
    io && io.disconnect(); io = new IntersectionObserver(es => { let i = 0; es.forEach(e => { if (e.isIntersecting) { e.target.style.setProperty("--dl", i++ * .09 + "s"); e.target.classList.add("fxin"); io.unobserve(e.target); } }); }, { threshold: .12 });
    document.querySelectorAll(".fx-drop").forEach(e => io.observe(e));
    document.querySelectorAll(O.water || "#none").forEach(e => { e.addEventListener("pointerdown", ev => { if (on.has("gon-nuoc")) { const r = e.getBoundingClientRect(); for (const k of [0, 260, 520]) setTimeout(() => ripple(e, ev.clientX - r.left, ev.clientY - r.top), k); } }); });
  }
  function layer(k, html) { if (on.has(k) && !layers[k]) { const [x, w] = col(), d = layers[k] = document.createElement("div"); d.className = "fxl"; d.setAttribute("aria-hidden", "true"); d.style.left = x + "px"; d.style.right = x + "px"; d.innerHTML = html; document.body.append(d); } else if (!on.has(k) && layers[k]) { layers[k].remove(); delete layers[k]; } }
  function apply() {
    LIST.forEach(([k]) => root.classList.toggle("fx-" + k, on.has(k) && !calm));
    if (calm) return;
    for (const k in COUNT) { const n = P.filter(p => p.k === k).length; if (on.has(k)) for (let i = n; i < COUNT[k]; i++) P.push(born(k, true)); else P = P.filter(p => p.k !== k); }
    layer("bong-la", '<i class="fxbl" style="right:-24%;top:-8%;width:80%;height:46%;rotate:28deg"></i><i class="fxbl" style="left:-30%;bottom:2%;width:84%;height:44%;rotate:-150deg;animation-delay:-4s"></i>');
    layer("hat-phim", '<i class="fxhp"></i><i class="fxvx" style="left:22%"></i><i class="fxvx" style="left:71%;animation-delay:-2.1s"></i>');
    layer("den-chieu", '<i class="fxdc"></i>'); run();
  }
  function panel() {
    const l = (window.Invite && Invite.lang) || "vi", n = { vi: 1, fr: 2, en: 3 }[l], b = document.getElementById("fxb"), open = b.querySelector("#fxp") && !b.querySelector("#fxp").hidden;
    b.innerHTML = `<div id="fxp" ${open ? "" : "hidden"}>${LIST.filter(e => fits(e[0])).map(e => `<label><input type="checkbox" value="${e[0]}" ${on.has(e[0]) ? "checked" : ""}>${e[n]}</label>`).join("")}</div><button type="button" aria-expanded="${!!open}">${TITLE[l]}</button>`;
    b.querySelector("button").onclick = e => { const p = b.querySelector("#fxp"); p.hidden = !p.hidden; e.target.setAttribute("aria-expanded", !p.hidden); };
    b.querySelectorAll("input").forEach(i => i.onchange = () => {
      i.checked ? on.add(i.value) : on.delete(i.value); try { const u = new URL(location.href); u.searchParams.set("fx", [...on].join(",")); history.replaceState(null, "", u); } catch (e) { }
      apply(); if (i.checked && i.value === "phao-giay") burst();
    });
  }
  /* Only offer effects that have something to act on in this design */
  const NEED = { "dung-dua": "sway", "dat-xuong": "drop", "nghieng": "tilt", "lap-lanh": "foil", "viet-tay": "write", "gon-nuoc": "water", "den-nhay": "bulb" };
  const fits = k => !NEED[k] || O[NEED[k]];
  window.FX = {
    burst, get on() { return [...on]; }, LIST,
    start(o) {
      O = o; const q = new URLSearchParams(location.search).get("fx"); on = new Set((q == null ? o.on : q.split(",")).filter(k => LIST.some(e => e[0] === k) && fits(k)));
      cv = document.createElement("canvas"); cv.id = "fxc"; cv.setAttribute("aria-hidden", "true"); document.body.append(cv); g = cv.getContext("2d");
      mark(); apply(); document.addEventListener("thiep", () => { mark(); if (document.getElementById("fxb")) panel(); });
      document.addEventListener("thiep-yes", burst); if (o.open) document.addEventListener("click", e => { if (e.target.closest(o.open)) setTimeout(burst, 700); });
      if (window.Invite && Invite.C.demo && !new URLSearchParams(location.search).has("sach")) { const b = document.createElement("div"); b.id = "fxb"; document.body.append(b); panel(); }
      addEventListener("pointermove", e => { if (on.has("nghieng")) { root.style.setProperty("--mx", (e.clientX / W() - .5) * 2); root.style.setProperty("--my", (e.clientY / H() - .5) * 2); } }, { passive: true });
      addEventListener("scroll", () => { if (on.has("nghieng")) root.style.setProperty("--my", Math.sin(scrollY / 260)); }, { passive: true });
      if (!calm) setInterval(() => { if (on.has("gon-nuoc") && !document.hidden) document.querySelectorAll(O.water).forEach(e => { const r = e.getBoundingClientRect(); if (r.bottom > 0 && r.top < H()) ripple(e, r.width * R(.2, .8), r.height * R(.55, .92)); }); }, 2600);
      /* Calm down while a guest is filling in the reply */
      const dim = v => { cv.style.transition = "opacity .4s"; cv.style.opacity = v; for (const k in layers) layers[k].style.opacity = v; };
      document.addEventListener("focusin", e => { if (e.target.matches("form input:not([type=checkbox]),form textarea,form select")) dim(.12); });
      document.addEventListener("focusout", () => dim(""));
      addEventListener("resize", () => { for (const k in layers) { layers[k].remove(); delete layers[k]; } apply(); });
    }
  };
})();
