/* Shared engine: language, guest name, sections, countdown, RSVP. Each style adds its own opening and CSS. */
(function () {
  const T = {
    vi: { dress: "Trang phục", until: "Cùng đếm ngược", when: "Ngày cưới", to: "Gửi", dear: "Trân trọng kính mời", guest: "bạn và gia đình", invite: "đến chung vui trong ngày cưới của chúng mình.", soon: "Chúng mình sắp cưới! Ngày và nơi tổ chức sẽ được báo sớm.",
      dateTbc: "Ngày cưới sẽ báo sau", placeTbc: "Địa điểm sẽ báo sau", timeTbc: "Giờ báo sau", story: "Chuyện của chúng mình", photo: "Ảnh của hai bạn", day: "Trong ngày cưới",
      draft: "Thứ tự dự kiến, giờ giấc sẽ được cập nhật.", count: "Còn", days: "ngày", hours: "giờ", mins: "phút", secs: "giây", countTbc: "Đồng hồ đếm ngược sẽ chạy khi đã chốt ngày.", past: "Cảm ơn bạn đã đến chung vui!",
      place: "Đường đến", showMap: "Xem bản đồ", openMap: "Mở Google Maps", cal: "Lưu vào lịch", travelTbc: "Bản đồ, đường đi và chỗ nghỉ sẽ có ở đây khi đã chốt địa điểm.",
      rsvp: "Bạn đến chứ?", by: "Xin trả lời trước", name: "Tên của bạn", yes: "Mình sẽ đến", no: "Tiếc quá, mình không đến được", num: "Số người đến", diet: "Món cần kiêng", msg: "Lời nhắn cho hai bạn", send: "Gửi trả lời", sending: "Đang gửi…",
      okYes: "Hẹn gặp bạn ở đám cưới!", okNo: "Cảm ơn bạn đã báo. Hẹn dịp khác nhé!", preview: "Bản xem thử: câu trả lời này chưa được gửi đi đâu.", fail: "Chưa gửi được. Kiểm tra mạng rồi bấm gửi lại.", again: "Sửa câu trả lời", need: "Bạn điền tên giúp chúng mình nhé.", pick: "Bạn chọn đến hoặc không đến nhé.",
      parentsOf: "Ông bà", demo: "Thiệp mẫu của chez nous. Tên và địa điểm đều là minh hoạ.", all: "Xem các mẫu khác", lang: "Ngôn ngữ" },
    fr: { dress: "Tenue", until: "Le compte à rebours", when: "La date", to: "Pour", dear: "Avec joie, nous invitons", guest: "vous et vos proches", invite: "à célébrer notre mariage.", soon: "Nous allons nous marier ! La date et le lieu suivront bientôt.",
      dateTbc: "Date à confirmer", placeTbc: "Lieu à confirmer", timeTbc: "Heure à venir", story: "Notre histoire", photo: "Votre photo", day: "Le jour J",
      draft: "Ordre provisoire, les horaires seront ajoutés.", count: "Plus que", days: "jours", hours: "heures", mins: "minutes", secs: "secondes", countTbc: "Le compte à rebours démarrera dès que la date sera fixée.", past: "Merci d’avoir fêté ce jour avec nous !",
      place: "Venir", showMap: "Afficher la carte", openMap: "Ouvrir Google Maps", cal: "Ajouter au calendrier", travelTbc: "La carte, les trajets et les hébergements seront ici dès que le lieu sera choisi.",
      rsvp: "Serez-vous des nôtres ?", by: "Réponse souhaitée avant le", name: "Votre nom", yes: "Oui, avec plaisir", no: "Hélas, je ne pourrai pas", num: "Nombre de personnes", diet: "Régime ou allergies", msg: "Un mot pour les mariés", send: "Envoyer ma réponse", sending: "Envoi…",
      okYes: "À très vite au mariage !", okNo: "Merci de nous avoir prévenus. Vous nous manquerez !", preview: "Aperçu : cette réponse n’a encore été envoyée nulle part.", fail: "L’envoi a échoué. Vérifiez votre connexion et réessayez.", again: "Modifier ma réponse", need: "Indiquez votre nom.", pick: "Choisissez une réponse.",
      parentsOf: "", demo: "Invitation modèle de chez nous. Les noms et le lieu sont fictifs.", all: "Voir les autres styles", lang: "Langue" },
    en: { dress: "Dress code", until: "Counting down", when: "Save the date", to: "To", dear: "With joy, we invite", guest: "you and your family", invite: "to celebrate our wedding.", soon: "We are getting married! The date and place will follow soon.",
      dateTbc: "Date to be confirmed", placeTbc: "Venue to be confirmed", timeTbc: "Time to come", story: "Our story", photo: "Your photo", day: "The day",
      draft: "Draft order, times to be added.", count: "Only", days: "days", hours: "hours", mins: "minutes", secs: "seconds", countTbc: "The countdown starts once the date is set.", past: "Thank you for celebrating with us!",
      place: "Getting there", showMap: "Show the map", openMap: "Open Google Maps", cal: "Add to calendar", travelTbc: "The map, directions and places to stay will appear here once the venue is chosen.",
      rsvp: "Will you be there?", by: "Please reply by", name: "Your name", yes: "Yes, I’ll be there", no: "Sadly, I can’t come", num: "How many of you", diet: "Dietary needs", msg: "A note for the couple", send: "Send my reply", sending: "Sending…",
      okYes: "See you at the wedding!", okNo: "Thank you for telling us. We’ll miss you!", preview: "Preview: this reply has not been sent anywhere yet.", fail: "Your reply didn’t go through. Check your connection and send it again.", again: "Change my reply", need: "Please add your name.", pick: "Please choose an answer.",
      parentsOf: "", demo: "A sample invitation by chez nous. Names and venue are invented.", all: "See the other styles", lang: "Language" }
  };
  const LOC = { vi: "vi-VN", fr: "fr-FR", en: "en-GB" };
  const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1));
  const id = window.COUPLES[q.get("c")] ? q.get("c") : "demo";
  const C = window.COUPLES[id];
  /* "Try it with your names" on the catalogue page passes names after the #, which never reaches a server. */
  for (const k of ["a", "b"]) if (C.demo && (h.get(k) || "").trim()) C[k] = h.get(k).trim().slice(0, 28);
  const nav = (navigator.language || "en").slice(0, 2);
  let lang = T[q.get("l")] ? q.get("l") : (T[nav] ? nav : "en");
  const guest = (h.get("to") || "").slice(0, 80);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const x = o => esc(o && o[lang]);
  const date = C.date ? new Date(C.date) : null;
  const fmt = (d, o) => new Intl.DateTimeFormat(LOC[lang], Object.assign({ timeZone: "Asia/Ho_Chi_Minh" }, o)).format(d);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const I = window.Invite = {
    C, T, id, guest, date, esc, get lang() { return lang; }, get t() { return T[lang]; },
    longDate: () => date ? cap(fmt(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })) : T[lang].dateTbc,
    placeName: () => C.place ? C.place.name[lang] : T[lang].placeTbc,
    fit, reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    start
  };
  /* Shrinks a line of text until it fits its box, so long names never spill over. */
  function fit() { document.querySelectorAll("[data-fit]").forEach(e => { if (e.dataset.fs == null) e.dataset.fs = e.style.fontSize; e.style.fontSize = e.dataset.fs; e.style.whiteSpace = "nowrap"; const w = e.clientWidth, n = e.scrollWidth; if (n > w + 1) e.style.fontSize = parseFloat(getComputedStyle(e).fontSize) * w / n * .97 + "px"; }); }
  addEventListener("resize", fit); document.fonts.ready.then(fit); document.fonts.addEventListener("loadingdone", fit);
  let opt, saved = {}, photos = [];
  function start(o) {
    opt = o || {}; photos = opt.photos || [];
    const bar = document.createElement("nav"); bar.className = "lang";
    document.body.prepend(bar);
    render();
    setInterval(tick, 1000);
  }
  function setLang(l) {
    keep(); lang = l;
    const u = new URL(location.href); u.searchParams.set("l", l); history.replaceState(null, "", u);
    render(); document.querySelector('.lang [aria-pressed="true"]').focus();
  }
  function render() {
    const t = T[lang]; document.documentElement.lang = lang;
    document.title = C.a + " & " + C.b;
    const bar = document.querySelector("nav.lang"); bar.setAttribute("aria-label", t.lang);
    bar.innerHTML = ["vi", "fr", "en"].map(l => `<button type="button" lang="${l}" aria-label="${{ vi: "Tiếng Việt", fr: "Français", en: "English" }[l]}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join("");
    [...bar.children].forEach(b => b.onclick = () => setLang(b.lang));
    document.getElementById("main").innerHTML = (opt.order || ["invite","story","day","place","dress","count","rsvp","foot"]).map(k => SEC[k](t)).join("");
    wire(t); tick(); opt.onRender && opt.onRender(I); fit(); document.dispatchEvent(new Event("thiep"));
  }
  const names = () => `<span>${esc(C.a)}</span> <i>&amp;</i> <span>${esc(C.b)}</span>`;
  function invite(t) {
    return `<section class="s loi"><div class="in">
      <p class="dear">${date ? t.dear : t.to}</p><p class="guest">${esc(guest || t.guest)}</p>
      <p class="ask">${date ? t.invite : t.soon}</p>
      ${C.parents ? `<div class="parents">${C.parents.map(p => `<div><h3>${x(p.side)}</h3><p>${p.n.map(esc).join("<br>")}</p></div>`).join("")}</div>` : ""}
      <p class="when">${I.longDate()}</p>${C.lunar ? `<p class="lunar">${x(C.lunar)}</p>` : ""}
      <p class="where">${esc(I.placeName())}</p>
      ${date ? `<p><a class="btn" id="ics" download="wedding.ics">${t.cal}</a></p>` : ""}
    </div></section>`;
  }
  function story(t) {
    return `<section class="s story"><div class="in"><h2>${t.story}</h2><div class="moments">${C.story.map((m, i) => {
      const src = m.photo || (C.demo && photos[i]);
      return `<article><figure>${src ? `<img src="${src}" alt="" loading="lazy">` : `<div class="slot"><span>${t.photo}</span></div>`}</figure><div><h3>${x(m.t)}</h3><p>${x(m.p)}</p></div></article>`;
    }).join("")}</div></div></section>`;
  }
  function day(t) {
    return `<section class="s day"><div class="in"><h2>${t.day}</h2>${date ? "" : `<p class="note">${t.draft}</p>`}
      <ol class="prog">${C.programme.map(p => `<li><time>${p.h || t.timeTbc}</time><div><h3>${x(p.t)}</h3>${p.p ? `<p>${x(p.p)}</p>` : ""}</div></li>`).join("")}</ol>
    </div></section>`;
  }
  function count(t) {
    return `<section class="s cd"><div class="in">${date ? `<h2>${t.until}</h2>` : ""}
      ${date ? `<div class="count" role="timer" aria-live="off">${["days", "hours", "mins", "secs"].map(k => `<div><b data-k="${k}">0</b><span>${t[k]}</span></div>`).join("")}</div>` : `<p class="count-tbc">${t.countTbc}</p>`}
    </div></section>`;
  }
  function dress(t) {
    return C.dress ? `<section class="s dress"><div class="in"><h2>${t.dress}</h2><p>${x(C.dress)}</p><ul class="sw" aria-hidden="true">${(opt.palette || []).map(c => `<li style="background:${c}"></li>`).join("")}</ul></div></section>` : "";
  }
  /* Month grid with a heart on the wedding day */
  function calendar(t) {
    if (!date) return "";
    const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(date).split("-").map(Number);
    const lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7, n = new Date(Date.UTC(y, m, 0)).getUTCDate(), cells = Array(lead).fill("");
    for (let i = 1; i <= n; i++) cells.push(i); while (cells.length % 7) cells.push("");
    const wd = lang === "vi" ? ["T2", "T3", "T4", "T5", "T6", "T7", "CN"] : [1, 2, 3, 4, 5, 6, 7].map(i => new Intl.DateTimeFormat(LOC[lang], { weekday: "narrow", timeZone: "UTC" }).format(new Date(Date.UTC(2024, 0, i))));
    let rows = ""; for (let i = 0; i < cells.length; i += 7) rows += "<tr>" + cells.slice(i, i + 7).map(v => v === d ? `<td class="d"><svg viewBox="0 0 24 22" aria-hidden="true"><path fill="currentColor" d="M12 21C5 15 1 11.5 1 7a5.7 5.7 0 0 1 11-2 5.7 5.7 0 0 1 11 2c0 4.5-4 8-11 14Z"/></svg>${v}</td>` : `<td>${v}</td>`).join("") + "</tr>";
    return `<section class="s lich"><div class="in"><h2>${t.when}</h2><table class="cal"><caption>${cap(fmt(date, { month: "long", year: "numeric" }))}</caption><thead><tr>${wd.map(w => `<th scope="col">${w}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }
  const SEC = { invite, story, day, place, dress, count, calendar, rsvp, foot };
  function place(t) {
    const P = C.place, u = P && encodeURIComponent(P.map);
    return `<section class="s place"><div class="in"><h2>${t.place}</h2>${P ? `
      <div class="venue"><h3>${x(P.name)}</h3><p>${x(P.address)}</p>
      <p class="acts"><button type="button" class="btn" id="showmap">${t.showMap}</button><a class="btn alt" href="https://www.google.com/maps/search/?api=1&query=${u}" target="_blank" rel="noopener">${t.openMap}</a></p><div id="map"></div></div>
      <dl class="travel">${(C.travel || []).map(d => `<div><dt>${x(d.t)}</dt><dd>${x(d.p)}</dd></div>`).join("")}</dl>` : `<p class="note">${t.travelTbc}</p>`}
    </div></section>`;
  }
  function rsvp(t) {
    return `<section class="s rsvp"><div class="in"><h2>${t.rsvp}</h2>${C.rsvpBy ? `<p class="note">${t.by} ${fmt(new Date(C.rsvpBy), { day: "numeric", month: "long", year: "numeric" })}.</p>` : ""}
      <form novalidate>
        <label class="f">${t.name}<input name="name" autocomplete="name" maxlength="80" value="${esc(guest)}"></label>
        <fieldset class="f"><legend class="vh">${t.rsvp}</legend>
          <label class="opt"><input type="radio" name="coming" value="yes"><span>${t.yes}</span></label>
          <label class="opt"><input type="radio" name="coming" value="no"><span>${t.no}</span></label></fieldset>
        <div class="ifyes" hidden><label class="f">${t.num}<select name="guests">${[1, 2, 3, 4, 5, 6].map(n => `<option>${n}</option>`).join("")}</select></label>
        <label class="f">${t.diet}<input name="diet" maxlength="200"></label></div>
        <label class="f">${t.msg}<textarea name="message" rows="3" maxlength="600"></textarea></label>
        <p class="err" role="alert"></p><button class="btn" type="submit">${t.send}</button>
      </form><div class="done" tabindex="-1" hidden></div></div></section>`;
  }
  function foot(t) {
    return `<footer class="s foot"><p class="sign">${names()}</p>${C.demo ? `<p>${t.demo}</p><p><a href="index.html?l=${lang}">${t.all}</a></p>` : ""}</footer>`;
  }
  function keep() { const f = document.querySelector(".rsvp form"); if (f) saved = Object.fromEntries(new FormData(f)); }
  function wire(t) {
    const f = document.querySelector(".rsvp form"), done = document.querySelector(".done"), err = f.querySelector(".err");
    for (const k in saved) { const e = f.elements[k]; if (e) e.value = saved[k]; }
    const sync = () => f.querySelector(".ifyes").hidden = f.elements.coming.value !== "yes";
    sync(); f.onchange = sync;
    f.onsubmit = async ev => {
      ev.preventDefault(); err.textContent = "";
      if (!f.elements.name.value.trim()) { err.textContent = t.need; f.elements.name.focus(); return; }
      const c = f.elements.coming.value; if (!c) { err.textContent = t.pick; f.elements.coming[0].focus(); return; }
      const b = f.querySelector("[type=submit]");
      if (C.rsvpEndpoint) {
        b.disabled = true; b.textContent = t.sending;
        const d = new FormData(f); d.append("couple", id); d.append("lang", lang);
        try { const r = await fetch(C.rsvpEndpoint, { method: "POST", body: d, headers: { Accept: "application/json" } }); if (!r.ok) throw 0; }
        catch (e) { err.textContent = t.fail; b.disabled = false; b.textContent = t.send; return; }
        b.disabled = false; b.textContent = t.send;
      }
      f.hidden = true; done.hidden = false;
      done.innerHTML = `<h3>${c === "yes" ? t.okYes : t.okNo}</h3>${C.rsvpEndpoint ? "" : `<p class="note">${t.preview}</p>`}<button type="button" class="btn alt">${t.again}</button>`;
      done.querySelector("button").onclick = () => { done.hidden = true; f.hidden = false; f.elements.name.focus(); };
      done.focus(); opt.onReply && opt.onReply(c); if (c === "yes") document.dispatchEvent(new Event("thiep-yes"));
    };
    const m = document.getElementById("showmap");
    if (m) m.onclick = () => {
      document.getElementById("map").innerHTML = `<iframe title="${esc(I.placeName())}" src="https://maps.google.com/maps?q=${encodeURIComponent(C.place.map)}&z=13&hl=${lang}&output=embed" referrerpolicy="no-referrer"></iframe>`; m.remove();
    };
    const a = document.getElementById("ics");
    if (a) {
      const z = d => new Date(d).toISOString().replace(/[-:]|\.\d+/g, ""), e = s => s.replace(/([,;\\])/g, "\\$1");
      a.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//chez nous//invitation//EN", "BEGIN:VEVENT", "UID:" + id + "@weddinginvitation", "DTSTAMP:" + z(Date.now()), "DTSTART:" + z(C.date), "DTEND:" + z(C.end || +date + 6 * 36e5), "SUMMARY:" + e(C.a + " & " + C.b), "LOCATION:" + e(I.placeName()), "END:VEVENT", "END:VCALENDAR"].join("\r\n"));
    }
  }
  function tick() {
    if (!date) return; const box = document.querySelector(".count"); if (!box || !box.querySelector("b")) return;
    let s = Math.floor((date - Date.now()) / 1000);
    if (s <= 0) { box.innerHTML = `<p>${T[lang].past}</p>`; return; }
    const v = { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, mins: Math.floor(s / 60) % 60, secs: s % 60 };
    for (const k in v) { const e = box.querySelector(`[data-k=${k}]`); if (e.textContent != v[k]) e.textContent = v[k]; }
  }
})();
