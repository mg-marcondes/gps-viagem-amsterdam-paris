/* =========================================================
   GPS DE VIAGEM — v2 "Sinalização"
   Carrega depois do app.js e substitui só o desenho de algumas telas.
   Dados (data.js / content.js) e lógica continuam os mesmos.
   ========================================================= */

/* Cor da linha por contexto (mesma chave usada no app: nl / fr / intl / ams / par). */
function lineColor(key){
  return { nl:"var(--ams)", ams:"var(--ams)", fr:"var(--par)", par:"var(--par)", intl:"var(--intl)", eurostar:"var(--intl)" }[key] || "var(--ams)";
}

/* Selo da linha, como nas placas: "B", "53/54", "NS", "Eurostar", a pé. */
function lineBadge(leg){
  const t = leg.oQuePegar || "";
  if(t === "Caminhada") return { txt:"A pé", cls:"walk" };
  let m = t.match(/RER\s+([A-Z])/);              if(m) return { txt:m[1], pre:"RER", cls:"rer" };
  m = t.match(/linha\s+(\d+)\s+ou\s+(\d+)/);      if(m) return { txt:`${m[1]}/${m[2]}`, pre:"Metrô", cls:"metro" };
  m = t.match(/Metrô\s+(\d+)/);                    if(m) return { txt:m[1], pre:"Metrô", cls:"metro" };
  if(/^Trem NS/.test(t))   return { txt:"NS", pre:"Trem", cls:"train" };
  if(/^Eurostar/.test(t))  return { txt:"Eurostar", cls:"train" };
  return { txt:t.split(/[—(]/)[0].trim(), cls:"train" };
}

function badgeHtml(b){
  return `<span class="badge ${b.cls}">${b.pre ? `<small>${esc(b.pre)}</small>` : ""}${esc(b.txt)}</span>`;
}

/* Placa de direção: o termo em negrito vira o destino grande da placa.
   O texto auditado completo continua logo abaixo — a placa só destaca. */
function signHtml(direcao, label){
  const bold = (direcao || "").match(/<b>(.*?)<\/b>/g);
  const big = bold ? bold.map(b => b.replace(/<\/?b>/g,"")).join(" · ") : null;
  return `<div class="sign">
      <div class="sign-k">${label}</div>
      <div class="sign-main"><span class="arr" aria-hidden="true">→</span><span>${big ? big : paintNC(direcao)}</span></div>
      ${big ? `<div class="sign-full">${paintNC(direcao)}</div>` : ""}
    </div>`;
}

/* "Estação (observação)" → estação grande, observação pequena embaixo. */
function stationHtml(v){
  const html = paintNC(v);
  const i = html.indexOf(" (");
  if(i < 0) return `<div class="st-v big">${html}</div>`;
  return `<div class="st-v big">${html.slice(0,i)}</div><div class="st-note">${html.slice(i+1)}</div>`;
}

function isEmptyField(v){
  return !v || /^Não se aplica/.test(v) || /^Ver Trecho/.test(v);
}

/* Selo + nome do transporte — só no cartão da tela inicial;
   no detalhe da rota o selo já está no topo do trecho. */
function takeHtml(leg){
  const t = leg.oQuePegar || "";
  return `<div class="st-take">${badgeHtml(lineBadge(leg))}${t.length > 9 ? `<span>${paintNC(t)}</span>` : ""}</div>`;
}

/* Mantido para o cartão da tela inicial. */
function stepsHtml(leg){ return legLineHtml(leg, true); }

/* O trecho desenhado como diagrama de linha:
   embarque → placa de direção → paradas no caminho → desça aqui. */
function legLineHtml(leg, compact){
  const walk = leg.oQuePegar === "Caminhada";
  const passes = Array.isArray(leg.paradas) ? leg.paradas : [];

  if(walk){
    return `<div class="diagram walk">
        <div class="stop from"><span class="pin"></span><div><div class="st-k">Saindo de</div><div class="st-v">${paintNC(leg.ondeEstou)}</div></div></div>
        <div class="walkbox"><div class="st-k">Caminhe</div>${(() => { const h = paintNC(leg.caminhada); const i = h.indexOf(" ("); return i < 0 ? `<div class="walk-v">${h}</div>` : `<div class="walk-v">${h.slice(0,i)}</div><div class="walk-dir">${h.slice(i+1)}</div>`; })()}<div class="walk-dir">${paintNC(leg.direcao)}</div></div>
        <div class="stop to"><span class="pin"></span><div><div class="st-k">Chegue em</div>${stationHtml(leg.destino.replace(" — ", " ("))}</div></div>
      </div>`;
  }

  return `<div class="diagram">
      <div class="stop from"><span class="pin"></span><div><div class="st-k">Embarque em</div><div class="st-v">${paintNC(leg.ondeEstou)}</div>${compact ? takeHtml(leg) : ""}</div></div>
      ${signHtml(leg.direcao, "Sentido")}
      ${!compact && passes.length ? `<div class="passes">${passes.map(p => `<div class="pass"><span class="tick"></span>${esc(p)}</div>`).join("")}</div>` : ""}
      <div class="stop to"><span class="pin"></span><div><div class="st-k">Desça em</div>${stationHtml(leg.ondeDescer)}</div></div>
    </div>`;
}

function legHtml(leg){
  const walk = leg.oQuePegar === "Caminhada";
  const b = lineBadge(leg);
  const paradas = Array.isArray(leg.paradas) ? null : leg.paradas;
  const more = [
    paradas ? ["Paradas", paradas] : null,
    ["Saída", leg.saida],
    walk ? null : ["Depois", leg.caminhada],
    walk ? null : ["Chega em", leg.destino],
    ["Bilhete", leg.ticket],
    ["Mala", leg.mala]
  ].filter(x => x && !isEmptyField(x[1]));

  return `<section class="leg" style="--line:${lineColor(leg.accent)}">
      <header class="leg-head">
        ${badgeHtml(b)}
        ${leg.label ? `<span class="leg-name">${esc(leg.label.split(" — ")[0])}</span>` : ""}
        <span class="leg-time mono">${paintNC(leg.duracao)}</span>
      </header>
      ${legLineHtml(leg, false)}
      ${more.length ? `<dl class="facts">${more.map(([k,v]) => `<div><dt>${k}</dt><dd>${paintNC(v)}</dd></div>`).join("")}</dl>` : ""}
    </section>`;
}

function routeDetailHtml(r){
  const col = lineColor(r.country);
  let html = `<div class="d-hero" style="--line:${col}">
      <div class="d-k mono">${esc(r.code)}${r.dateLabel ? " · " + esc(r.dateLabel) : ""}</div>
      <h2 class="d-t">${esc(r.title).replace(" → ",'<span class="d-arr">→</span>')}</h2>
      <div class="d-m mono">${r.modeIcon} ${esc(r.durationLabel)} · ${r.legs.length} ${r.legs.length > 1 ? "trechos" : "trecho"}</div>
    </div>`;

  if(r.confirmedTime){
    html += `<div class="confirmed">
        <div class="time"><span>${esc(r.confirmedTime.dep)}</span><span class="arrow">→</span><span>${esc(r.confirmedTime.arr)}</span></div>
        <div class="sub"><span class="chip ok">✓ ${esc(r.confirmedTime.tag)}</span> ${esc(r.confirmedTime.sub)}</div>
      </div>`;
  }
  if(r.checkinNote) html += `<div class="note">${r.checkinNote}</div>`;
  if(r.recNote)     html += `<div class="note">${r.recNote}</div>`;

  html += r.legs.map(legHtml).join("");

  if(r.naoConfunda && r.naoConfunda.length){
    html += `<div class="alert"><div class="h">Não confunda</div><ul>${r.naoConfunda.map(t => `<li>${t}</li>`).join("")}</ul></div>`;
  }
  if(r.stayNotes) html += r.stayNotes.map(n => `<div class="note ok">${n}</div>`).join("");
  if(r.hostNote)  html += `<details class="fold"><summary>Instruções do anfitrião</summary><div class="note">${r.hostNote}</div></details>`;

  html += `<a class="maps-btn" href="${mapsLink(r.mapsQuery)}" target="_blank" rel="noopener"><span>Abrir no Maps</span><small>${esc(r.mapsQuery)}</small></a>`;
  return html;
}

/* Tela inicial: contagem em uma linha, sem animação de placa. */
function renderCountdown(){
  const el = document.getElementById("countdown");
  const next = computeNextRoute();
  if(!next){ el.innerHTML = `<div class="countdown">Viagem concluída</div>`; return; }
  const d = daysUntil(next.orderISO);
  const txt = d > 1 ? `Faltam <b>${d} dias</b> para a próxima rota`
            : d === 1 ? `Falta <b>1 dia</b> para a próxima rota`
            : d === 0 ? `A próxima rota é <b>hoje</b>`
            : `Viagem <b>em curso</b>`;
  el.innerHTML = `<div class="countdown"><span class="live"></span>${txt}</div>`;
}

function renderNextCard(){
  const el = document.getElementById("nextCard");
  const r = computeNextRoute();
  if(!r){ el.innerHTML = `<div class="next"><div class="next-t">Vocês voltaram para casa.</div></div>`; return; }

  const leg = r.legs[0];
  const when = r.keyTime ? r.keyTime : (r.confirmedTime ? r.confirmedTime.dep : null);
  const [from, to] = r.title.split(" → ");

  el.innerHTML = `
    <article class="next" style="--line:${lineColor(r.country)}">
      <div class="next-top">
        <span class="next-k mono">Próxima · ${esc(r.code)}</span>
        <span class="next-when mono">${r.dateLabel ? esc(r.dateLabel) : ""}${when ? " · " + esc(when) : ""}</span>
      </div>
      <div class="next-route"><span class="from">${esc(from)}</span><span class="to">${esc(to || "")}</span></div>
      <div class="next-leg">
        ${r.legs.length > 1 ? `<div class="next-sub mono">Trecho 1 de ${r.legs.length} · ${esc(r.durationLabel)}</div>` : `<div class="next-sub mono">${esc(r.durationLabel)}</div>`}
        ${legLineHtml(leg, true)}
      </div>
      <button class="btn primary" onclick="openDetail(${r.id})">Ver rota completa</button>
    </article>`;
}

/* Linha do tempo como diagrama de linha: cada rota é uma estação. */
function renderTimeline(){
  const events = buildEvents();
  const now = new Date();
  let html = "";
  let currentDay = null;

  events.forEach(ev => {
    const key = dayKey(ev.iso);
    if(key !== currentDay){
      currentDay = key;
      html += `<div class="day"><span class="d">${dayLabel(ev.iso)}</span><span class="w">${weekdayLabel(ev.iso)}</span></div>`;
    }
    const past = parseISO(ev.iso) < now ? " past" : "";

    if(ev.kind === "route"){
      const r = ev.route;
      const confirmed = r.confirmedTime;
      const published = confirmed ? confirmed.dep : (r.keyTime ? r.keyTime.split(" ")[0] : null);
      const badges = r.legs.map(l => badgeHtml(lineBadge(l))).join("");
      html += `<button class="row${past}" style="--line:${lineColor(r.country)}" onclick="openDetail(${r.id})">
          <span class="tm mono">${published ? esc(published) : ""}</span>
          <span class="node"></span>
          <span class="bd">
            <span class="ti">${esc(r.title)}</span>
            <span class="sub">${badges}<span class="mono">${esc(r.code)} · ${esc(r.durationLabel)}</span></span>
            ${confirmed ? `<span class="chip ok">✓ ${esc(confirmed.tag)}</span>` : ""}
          </span>
          <span class="go" aria-hidden="true">›</span>
        </button>`;
    } else {
      const s = ev.stay;
      const isOut = ev.type === "out";
      html += `<div class="row stay${past}" style="--line:${lineColor(s.accent)}">
          <span class="tm mono">${s.timeUnconfirmed ? "" : hhmm(ev.iso)}</span>
          <span class="node sq"></span>
          <span class="bd">
            <span class="ti">${isOut ? "Checkout" : "Check-in"} · ${esc(s.name)}</span>
            <span class="sub">${esc(isOut ? s.checkoutLabel : s.checkinLabel)}</span>
          </span>
        </div>`;
      if(isOut && s.id === "volkshotel"){
        html += `<div class="conflict"><p>O Eurostar sai <b>50 min antes</b> do limite de checkout. Façam o checkout antes de ir para a estação.</p></div>`;
      }
    }
  });

  document.getElementById("timeline").innerHTML = html;
}

/* Abas de cidade com o nome por extenso e a cor da linha. */
function renderCitySwitch(){
  document.getElementById("citySwitch").innerHTML = `
    <button class="${currentCity === "ams" ? "on" : ""}" style="--line:var(--ams)" onclick="setCity('ams')">Amsterdam</button>
    <button class="${currentCity === "par" ? "on" : ""}" style="--line:var(--par)" onclick="setCity('par')">Paris</button>`;
}

function renderLangSwitch(){
  document.getElementById("langSwitch").innerHTML = ["fr","nl"].map(k => {
    const p = PHRASES[k];
    return `<button class="${k === currentLang ? "on" : ""}" style="--line:${lineColor(p.accent)}" onclick="setLang('${k}')">${p.lang}</button>`;
  }).join("");
}

/* =========================================================
   CAPA — cartão da viagem sobreposto à foto
   ========================================================= */
const CITY_OF_STAY = { volkshotel:"ams", "volkshotel-2":"ams", paris:"par" };

function nightsBetween(a, b){
  const d = s => Date.UTC(+s.slice(0,4), +s.slice(5,7) - 1, +s.slice(8,10));
  return Math.round((d(b) - d(a)) / 86400000);
}
function shortDate(iso){
  const m = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"][+iso.slice(5,7) - 1];
  return `${+iso.slice(8,10)} ${m}`;
}

function renderTripCard(){
  const el = document.getElementById("tripCard");
  if(!el) return;
  const stays = STAYS.slice().sort((a,b) => parseISO(a.checkinISO) - parseISO(b.checkinISO));
  const total = stays.reduce((n,s) => n + nightsBetween(s.checkinISO, s.checkoutISO), 0);

  const next = computeNextRoute();
  let when = "Viagem concluída";
  if(next){
    const d = daysUntil(next.orderISO);
    when = d > 1 ? `Próxima rota em ${d} dias` : d === 1 ? "Próxima rota amanhã" : d === 0 ? "Próxima rota hoje" : "Viagem em curso";
  }

  el.innerHTML = `
    <div class="tc-top">
      <div>
        <div class="tc-k">${stays.length} hospedagens · ${total} noites</div>
        <div class="tc-t">${esc(when)}</div>
      </div>
      <span class="tc-live"></span>
    </div>
    <ol class="tc-stays">
      ${stays.map(s => {
        const c = CITY_OF_STAY[s.id] || (s.accent === "fr" ? "par" : "ams");
        const n = nightsBetween(s.checkinISO, s.checkoutISO);
        return `<li style="--line:var(--${c})">
            <span class="tc-dot"></span>
            <span class="tc-city">${c === "ams" ? "Amsterdam" : "Paris"}</span>
            <span class="tc-dates">${shortDate(s.checkinISO)} – ${shortDate(s.checkoutISO)}</span>
            <span class="tc-n">${n} ${n > 1 ? "noites" : "noite"}</span>
          </li>`;
      }).join("")}
    </ol>`;
}

/* =========================================================
   VIAGEM — cartões por rota, hospedagem como linha discreta
   ========================================================= */
function renderTimeline(){
  const events = buildEvents();
  const now = new Date();
  let html = "";
  let currentDay = null;

  events.forEach(ev => {
    const key = dayKey(ev.iso);
    if(key !== currentDay){
      currentDay = key;
      html += `<div class="day"><span class="d">${dayLabel(ev.iso)}</span><span class="w">${weekdayLabel(ev.iso)}</span></div>`;
    }
    const past = parseISO(ev.iso) < now ? " past" : "";

    if(ev.kind === "route"){
      const r = ev.route;
      const confirmed = r.confirmedTime;
      const published = confirmed ? confirmed.dep : (r.keyTime ? r.keyTime.split(" ")[0] : null);
      const badges = r.legs.map(l => badgeHtml(lineBadge(l))).join("");
      html += `<button class="tcard${past}" style="--line:${lineColor(r.country)}" onclick="openDetail(${r.id})">
          <span class="ico">${r.modeIcon}</span>
          <span class="bd">
            <span class="meta">${esc(r.code)}${published ? ` · <b>${esc(published)}</b>` : ""} · ${esc(r.durationLabel)}</span>
            <span class="ti">${esc(r.title)}</span>
            <span class="badges">${badges}${confirmed ? `<span class="chip ok">✓ ${esc(confirmed.tag)}</span>` : ""}</span>
          </span>
          <span class="go" aria-hidden="true">›</span>
        </button>`;
    } else {
      const s = ev.stay;
      const isOut = ev.type === "out";
      html += `<div class="tstay${past}">
          <span class="ic">${isOut ? "↗" : "🏨"}</span>
          <span><b>${isOut ? "Checkout" : "Check-in"}</b> · ${esc(s.name)} <span class="when">${esc(isOut ? s.checkoutLabel : s.checkinLabel)}</span></span>
        </div>`;
      if(isOut && s.id === "volkshotel"){
        html += `<div class="conflict">O Eurostar sai <b>50 min antes</b> do limite de checkout. Façam o checkout antes de ir para a estação.</div>`;
      }
    }
  });
  document.getElementById("timeline").innerHTML = html;
}

/* Cartão "próxima rota" com cabeçalho e ícone. */
function renderNextCard(){
  const el = document.getElementById("nextCard");
  const r = computeNextRoute();
  if(!r){ el.innerHTML = ""; return; }
  const leg = r.legs[0];
  const when = r.keyTime ? r.keyTime : (r.confirmedTime ? r.confirmedTime.dep : null);
  const [from, to] = r.title.split(" → ");

  el.innerHTML = `
    <article class="next" style="--line:${lineColor(r.country)}">
      <header class="next-head">
        <span class="ico">${r.modeIcon}</span>
        <span>
          <span class="next-k">Próxima rota · ${esc(r.code)}</span>
          <span class="next-when">${r.dateLabel ? esc(r.dateLabel) : ""}${when ? " · " + esc(when) : ""}</span>
        </span>
      </header>
      <div class="next-route"><span class="from">${esc(from)}</span><span class="to">${esc(to || "")}</span></div>
      <div class="next-leg">
        <div class="next-sub">${r.legs.length > 1 ? `Trecho 1 de ${r.legs.length} · ` : ""}${esc(r.durationLabel)}</div>
        ${legLineHtml(leg, true)}
      </div>
      <button class="btn primary" onclick="openDetail(${r.id})">Ver rota completa</button>
    </article>`;
}

document.addEventListener("DOMContentLoaded", renderTripCard);
if(document.readyState !== "loading") renderTripCard();

/* =========================================================
   ESTILO 2 — faixa colorida no topo de cada cartão
   Laranja = Amsterdam · Azul = Paris · degradê = Eurostar (entre os dois)
   ========================================================= */
/* Eurostar: o degradê segue a direção da viagem (de onde sai → para onde vai). */
let _bandFromParis = false;
function bandBg(key){
  if(key === "intl" || key === "eurostar"){
    return _bandFromParis
      ? "linear-gradient(90deg, var(--par), var(--ams))"
      : "linear-gradient(90deg, var(--ams), var(--par))";
  }
  return lineColor(key);
}
function routeBand(r){
  _bandFromParis = /^Paris/.test(r.title);
  const bg = bandBg(r.country);
  _bandFromParis = false;
  return bg;
}

function renderNextCard(){
  const el = document.getElementById("nextCard");
  const r = computeNextRoute();
  if(!r){ el.innerHTML = ""; return; }
  const leg = r.legs[0];
  const when = r.keyTime ? r.keyTime.split(" ")[0] : (r.confirmedTime ? r.confirmedTime.dep : null);
  const [from, to] = r.title.split(" → ");

  el.innerHTML = `
    <article class="bcard next" style="--line:${lineColor(r.country)};--band:${routeBand(r)}">
      <header class="band">
        <span>${r.modeIcon} <b>Próxima rota</b> · ${esc(r.code)}</span>
        <b>${r.dateLabel ? esc(r.dateLabel) : ""}${when ? " · " + esc(when) : ""}</b>
      </header>
      <div class="bbody">
        <div class="next-route"><span class="from">${esc(from)}</span><span class="to">${esc(to || "")}</span></div>
        <div class="next-sub">${r.legs.length > 1 ? `Trecho 1 de ${r.legs.length} · ` : ""}${esc(r.durationLabel)}</div>
        ${legLineHtml(leg, true)}
        <button class="btn primary" onclick="openDetail(${r.id})">Ver rota completa</button>
      </div>
    </article>`;
}

function renderTimeline(){
  const events = buildEvents();
  const now = new Date();
  let html = "";
  let currentDay = null;

  events.forEach(ev => {
    const key = dayKey(ev.iso);
    if(key !== currentDay){
      currentDay = key;
      html += `<div class="day"><span class="d">${dayLabel(ev.iso)}</span><span class="w">${weekdayLabel(ev.iso)}</span></div>`;
    }
    const past = parseISO(ev.iso) < now ? " past" : "";

    if(ev.kind === "route"){
      const r = ev.route;
      const confirmed = r.confirmedTime;
      const published = confirmed ? confirmed.dep : (r.keyTime ? r.keyTime.split(" ")[0] : null);
      const badges = r.legs.map(l => badgeHtml(lineBadge(l))).join("");
      html += `<button class="bcard tcard${past}" style="--line:${lineColor(r.country)};--band:${routeBand(r)}" onclick="openDetail(${r.id})">
          <span class="band"><span>${r.modeIcon} <b>${esc(r.code)}</b></span><span>${published ? `<b>${esc(published)}</b> · ` : ""}${esc(r.durationLabel)}</span></span>
          <span class="bbody row-body">
            <span class="bd">
              <span class="ti">${esc(r.title)}</span>
              <span class="badges">${badges}${confirmed ? `<span class="chip ok">✓ ${esc(confirmed.tag)}</span>` : ""}</span>
            </span>
            <span class="go" aria-hidden="true">›</span>
          </span>
        </button>`;
    } else {
      const s = ev.stay;
      const isOut = ev.type === "out";
      html += `<div class="tstay${past}" style="--line:${lineColor(s.accent)}">
          <span class="ic">${isOut ? "↗" : "🏨"}</span>
          <span><b>${isOut ? "Checkout" : "Check-in"}</b> · ${esc(s.name)} <span class="when">${esc(isOut ? s.checkoutLabel : s.checkinLabel)}</span></span>
        </div>`;
      if(isOut && s.id === "volkshotel"){
        html += `<div class="conflict">O Eurostar sai <b>50 min antes</b> do limite de checkout. Façam o checkout antes de ir para a estação.</div>`;
      }
    }
  });
  document.getElementById("timeline").innerHTML = html;
}

function legHtml(leg){
  const walk = leg.oQuePegar === "Caminhada";
  const b = lineBadge(leg);
  const paradas = Array.isArray(leg.paradas) ? null : leg.paradas;
  const more = [
    paradas ? ["Paradas", paradas] : null,
    ["Saída", leg.saida],
    walk ? null : ["Depois", leg.caminhada],
    walk ? null : ["Chega em", leg.destino],
    ["Bilhete", leg.ticket],
    ["Mala", leg.mala]
  ].filter(x => x && !isEmptyField(x[1]));
  const label = leg.label ? leg.label.split(" — ")[0] : "";

  return `<section class="bcard leg" style="--line:${lineColor(leg.accent)};--band:${(() => { _bandFromParis = /^Paris/.test(leg.ondeEstou || ""); const b = bandBg(leg.accent); _bandFromParis = false; return b; })()}">
      <header class="band"><span><b>${esc(b.pre ? b.pre + " " + b.txt : b.txt)}</b>${label ? " · " + esc(label) : ""}</span><span>${paintNC(leg.duracao)}</span></header>
      <div class="bbody">
        ${legLineHtml(leg, false)}
        ${more.length ? `<dl class="facts">${more.map(([k,v]) => `<div><dt>${k}</dt><dd>${paintNC(v)}</dd></div>`).join("")}</dl>` : ""}
      </div>
    </section>`;
}

function renderPlan(){
  const origin = STAY_ORIGIN[currentCity];
  const st = loadPlanState();
  const days = FREE_PLAN.filter(d => d.city === currentCity);
  const col = lineColor(currentCity);

  document.getElementById("planBody").innerHTML = days.map(d => `
    <div class="plan-day">
      <h3><span class="d">${esc(d.day)}</span>${esc(d.title)}</h3>
      ${d.items.map(it => {
        const tag = PLAN_TAG[it.tag];
        const done = !!st[it.id];
        const dest = it.name + (currentCity === "ams" ? ", Amsterdam" : ", Paris");
        const canMark = it.tag !== "booked" && !it.bookLabel;
        const isBook = it.book && !it.bookLabel;
        return `<div class="bcard plan-card${done ? " done" : ""}" style="--line:${col};--band:${col};--accent:${col}">
            <header class="band"><b>${esc(it.name)}</b><span>${esc(it.when)} · ${done ? "✓ Reservado" : tag.label}</span></header>
            <div class="bbody">
              <p class="what">${esc(it.cond)}</p>
              <div class="plan-actions">
                ${it.book ? `<a class="${isBook ? "act primary" : "act"}" href="${it.book}" target="_blank" rel="noopener">${isBook ? "Reservar ↗" : "Site oficial ↗"}</a>` : ""}
                ${it.info ? `<a class="act" href="${it.info}" target="_blank" rel="noopener">Horários ↗</a>` : ""}
                <a class="act" href="${directionsLink(origin, dest)}" target="_blank" rel="noopener">Mapa</a>
                ${canMark ? `<button class="act mark${done ? " on" : ""}" onclick="togglePlan('${it.id}')" aria-pressed="${done}">${done ? "Desmarcar" : "Já reservei"}</button>` : ""}
              </div>
              ${it.pending ? `<p class="plan-pend">Link não testado automaticamente — o site bloqueia robôs.</p>` : ""}
            </div>
          </div>`;
      }).join("")}
    </div>`).join("");
}

/* O cabeçalho do detalhe da rota também ganha a cor do país. */
const _routeDetailHtml = routeDetailHtml;
routeDetailHtml = function(r){
  return _routeDetailHtml(r).replace('<div class="d-hero" style="--line:', `<div class="d-hero band-hero" style="--band:${routeBand(r)};--line:`);
};
