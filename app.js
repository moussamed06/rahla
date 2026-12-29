// Rahla: history nodes, flash cards, map and regions. All words and facts live in data.js; each language has its own page.
{
const { stops, cards, credits, regions, ui: UI } = window.RAHLA, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const LG = ['en', 'fr', 'ar']; let now = 0; const page = document.documentElement, lang = Math.max(0, LG.indexOf(page.lang)), root = page.dataset.root || ''; const seen = new Set(), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), t = k => UI[k][lang], by = k => [credits[k].by, credits[k].lic].filter(Boolean).join(', ');

/* a flash card; big ones carry the photograph */
const card = (i, big) => { const c = cards[i], im = big && c.photo ? `<span class="im"><img src="${root}img/${c.photo}${innerWidth > 760 ? '' : '-s'}.webp" alt=""></span>` : '', no = im ? '' : ' no', at = `${esc(c.when[lang])}${lang === 2 ? '،' : ','} ${esc(stops[c.stop].name[lang])}`;
  return `<button class="fc" data-i="${i}" aria-live="polite"><span class="f${no}">${im}<span class="tx"><span class="w">${at}</span><span class="q">${esc(c.q[lang])}</span><span class="h">${t('show')}</span></span></span><span class="f${no}" hidden>${im}<span class="tx"><span class="w">${at}</span><span class="a">${esc(c.a[lang])}</span><span class="h">${t('back')}</span></span></span></button>`; };
const link = (u, s) => !u ? esc(s) : `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(s)}</a>`;
const source = c => `${t('src')}: ${link(c.url, c.src)}`;
document.addEventListener('click', e => { const b = e.target.closest('.fc'); if (!b) return; const swap = () => { b.querySelectorAll('.f').forEach(f => f.hidden = !f.hidden); b.classList.remove('turn'); }; if (calm) swap(); else { b.classList.add('turn'); setTimeout(swap, 165); } seen.add(+b.dataset.i); marks(); });

/* the line of nodes */
const line = $('#line'), marks = () => line.querySelectorAll('button').forEach((b, i) => { b.setAttribute('aria-current', i === now); b.classList.toggle('seen', seen.has(i)); });
const open = (i, move = true) => { now = (i + cards.length) % cards.length; const c = cards[now]; $('#bc').innerHTML = card(now, true); $('#bs').innerHTML = source(c) + (c.photo ? ` <span class="p">· ${t('photo')}: ${link(credits[c.photo].page, by(c.photo))}</span>` : ''); $('#ct').textContent = `${now + 1} / ${cards.length}`; $('#pv').disabled = !now; $('#nx').disabled = now === cards.length - 1; marks();
  if (move) { const b = line.querySelectorAll('button')[now], r = b.getBoundingClientRect(), l = line.getBoundingClientRect(); line.scrollBy({ left: r.left + r.width / 2 - l.left - l.width / 2, behavior: calm ? 'auto' : 'smooth' }); } };
line.onclick = e => { const b = e.target.closest('button'); if (b) open(+b.dataset.i); }; $('#pv').onclick = () => open(now - 1); $('#nx').onclick = () => open(now + 1);
$('#history').onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const n = now + (lang === 2 ? -d : d); if (n < 0 || n >= cards.length) return; e.preventDefault(); const inLine = line.contains(document.activeElement), inCard = $('#bc').contains(document.activeElement); open(n); if (inLine) line.querySelectorAll('button')[now].focus({ preventScroll: true }); else if (inCard) $('#bc button').focus({ preventScroll: true }); };

/* the flat map */
const xy = s => `${s.at[0] * 15},${s.at[1] * 16.32}`;
$('#mp').innerHTML = `<svg viewBox="0 0 1500 1632" aria-hidden="true">${regions.map(d => `<path d="${d}"/>`).join('')}<polyline points="${[...stops, stops[0]].map(xy).join(' ')}"/></svg>` + stops.map((s, i) => `<a href="#${s.id}" style="left:${s.at[0]}%;top:${s.at[1]}%">${i + 1}</a>`).join('');

function draw() {
  line.querySelector('ol').innerHTML = cards.map((c, i) => `<li><button data-i="${i}"><i></i>${esc(c.when[lang])}</button></li>`).join('');
  $$('#mp a').forEach((a, i) => a.setAttribute('aria-label', stops[i].name[lang])); $('#ls').innerHTML = stops.map((s, i) => `<li><a href="#${s.id}"><b>${i + 1}</b><span>${esc(s.name[lang])}</span></a></li>`).join('');
  const o = lang === 2 ? 0 : 2;
  $('#stops').innerHTML = stops.map((s, i) => `<section class="st" id="${s.id}"><figure><img src="${root}img/${s.id}.webp" srcset="${root}img/${s.id}-s.webp 640w, ${root}img/${s.id}.webp 1500w" sizes="100vw" width="${credits[s.id].w}" height="${credits[s.id].h}" loading="lazy" alt="${esc(s.name[lang])}: ${esc(credits[s.id].alt[lang])}"><figcaption>${esc(credits[s.id].alt[lang])}. ${t('photo')}: ${link(credits[s.id].page, by(s.id))}</figcaption></figure><div style="padding-inline:var(--g)"><div class="in"><div class="hd"><h2>${esc(s.name[lang])}</h2><span class="o" lang="${LG[o]}">${esc(s.name[o])}</span></div><p class="ln">${esc(s.line[lang])}</p><div class="cd">${cards.map((c, j) => c.stop === i ? `<div>${card(j)}<p class="src">${source(c)}</p></div>` : '').join('')}</div>${s.more ? `<div class="mo">${s.more.map(k => `<figure><img src="${root}img/${k}.webp" srcset="${root}img/${k}-s.webp 640w, ${root}img/${k}.webp ${credits[k].w}w" sizes="(min-width:700px) 46vw, 92vw" width="${credits[k].w}" height="${credits[k].h}" loading="lazy" alt="${esc(credits[k].alt[lang])}"><figcaption>${esc(credits[k].alt[lang])}. ${t('photo')}: ${link(credits[k].page, by(k))}</figcaption></figure>`).join('')}</div>` : ''}</div></div></section>`).join('');
  open(now, false);
}
$('#cu').innerHTML = Object.values(credits).map(c => `<li>${link(c.page, c.t)}, ${esc(c.by)}${c.lic ? ', ' + link(c.licu, c.lic) : ''}</li>`).join('');
// keep your place when changing language
$$('.lang a').forEach(l => l.onclick = () => { if (location.hash) l.hash = location.hash; });
draw(); if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
