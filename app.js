// Rahla: history nodes, flash cards, map and regions. All words and facts live in data.js.
{
const { stops, cards, credits, regions } = window.RAHLA, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const UI = {
  nh: ['History', 'Histoire', 'التاريخ'], nm: ['Map', 'Carte', 'الخريطة'], tag: ['A journey around Mauritania, region by region', 'Un voyage autour de la Mauritanie, région par région', 'رحلة حول موريتانيا، ولاية بعد ولاية'], go: ['Start with the history', "Commencer par l'histoire", 'ابدأ بالتاريخ'],
  hh: ['History, one node at a time', "L'histoire, étape par étape", 'التاريخ، محطة بعد محطة'], hl: ['Pick a date, read the question, then turn the card for the answer.', 'Choisissez une date, lisez la question, puis retournez la carte.', 'اختر تاريخا، واقرأ السؤال، ثم اقلب البطاقة لترى الجواب.'],
  pv: ['Earlier', 'Avant', 'الأقدم'], nx: ['Later', 'Après', 'الأحدث'], show: ['Turn for the answer', 'Voir la réponse', 'اقلب لترى الجواب'], back: ['Back to the question', 'Revoir la question', 'العودة إلى السؤال'], src: ['Source', 'Source', 'المصدر'], photo: ['Photo', 'Photo', 'الصورة'],
  mh: ['Thirteen stops around the country', 'Treize étapes autour du pays', 'ثلاث عشرة محطة حول البلاد'], rh: ['The saddle that named this site', 'La selle qui a donné son nom au site', 'الراحلة التي أعطت الموقع اسمه'],
  rl: ['A rahla is the camel saddle, seen here in Tidjikja. In Arabic the word is one letter away from رحلة, "journey".', 'La rahla est la selle de chameau, ici à Tidjikja. En arabe, le mot est à une lettre de رحلة, « voyage ».', 'الراحلة هي رحل الجمل، وتظهر هنا في تجكجة. ولا يفصلها عن كلمة «رحلة» سوى حرف واحد.'],
  ch: ['Photographs and sources', 'Photographies et sources', 'الصور والمصادر'], cl: ['Every photo comes from Wikimedia Commons and keeps its own licence. Some were cropped. Each history card names its source.', 'Toutes les photos viennent de Wikimedia Commons et gardent leur licence. Certaines ont été recadrées. Chaque carte cite sa source.', 'جميع الصور من ويكيميديا كومنز وتحتفظ برخصها، وقد اقتصت حواف بعضها. وتذكر كل بطاقة مصدرها.'], gl: ['Visual guidelines', 'Charte visuelle', 'الدليل البصري'], cs: ['Show all photo credits', 'Voir tous les crédits', 'عرض جميع حقوق الصور'] };
const LG = ['en', 'fr', 'ar']; let lang = 0, now = 0; const seen = new Set(), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), t = k => UI[k][lang], by = k => `${credits[k].by}, ${credits[k].lic}`;

/* a flash card; big ones carry the photograph */
const card = (i, big) => { const c = cards[i], im = big && c.photo ? `<span class="im"><img src="img/${c.photo}${innerWidth > 760 ? '' : '-s'}.webp" alt=""></span>` : '', no = im ? '' : ' no', at = `${esc(c.when[lang])}${lang === 2 ? '،' : ','} ${esc(stops[c.stop].name[lang])}`;
  return `<button class="fc" data-i="${i}" aria-live="polite"><span class="f${no}">${im}<span class="tx"><span class="w">${at}</span><span class="q">${esc(c.q[lang])}</span><span class="h">${t('show')}</span></span></span><span class="f${no}" hidden>${im}<span class="tx"><span class="w">${at}</span><span class="a">${esc(c.a[lang])}</span><span class="h">${t('back')}</span></span></span></button>`; };
const link = (u, s) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(s)}</a>`;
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
  document.documentElement.lang = LG[lang]; document.documentElement.dir = lang === 2 ? 'rtl' : 'ltr'; $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); $$('.lang button').forEach((b, i) => b.setAttribute('aria-pressed', i === lang));
  line.querySelector('ol').innerHTML = cards.map((c, i) => `<li><button data-i="${i}"><i></i>${esc(c.when[lang])}</button></li>`).join('');
  $$('#mp a').forEach((a, i) => a.setAttribute('aria-label', stops[i].name[lang])); $('#ls').innerHTML = stops.map((s, i) => `<li><a href="#${s.id}"><b>${i + 1}</b><span>${esc(s.name[lang])}</span></a></li>`).join('');
  const o = lang === 2 ? 0 : 2;
  $('#stops').innerHTML = stops.map((s, i) => `<section class="st" id="${s.id}"><figure><img src="img/${s.id}.webp" srcset="img/${s.id}-s.webp 640w, img/${s.id}.webp 1500w" sizes="100vw" width="${credits[s.id].w}" height="${credits[s.id].h}" loading="lazy" alt="${esc(s.name[lang])}: ${esc(credits[s.id].alt[lang])}"><figcaption>${esc(credits[s.id].alt[lang])}. ${t('photo')}: ${link(credits[s.id].page, by(s.id))}</figcaption></figure><div style="padding-inline:var(--g)"><div class="in"><div class="hd"><h2>${esc(s.name[lang])}</h2><span class="o" lang="${LG[o]}">${esc(s.name[o])}</span></div><p class="ln">${esc(s.line[lang])}</p><div class="cd">${cards.map((c, j) => c.stop === i ? `<div>${card(j)}<p class="src">${source(c)}</p></div>` : '').join('')}</div></div></div></section>`).join('');
  open(now, false);
}
$('#cu').innerHTML = Object.values(credits).map(c => `<li>${link(c.page, c.t)}, ${esc(c.by)}, ${c.licu ? link(c.licu, c.lic) : esc(c.lic)}</li>`).join('');
$('.lang').onclick = e => { const l = LG.indexOf(e.target.dataset.l); if (l < 0) return; lang = l; draw(); open(now); try { localStorage.rahla = l; } catch {} };
try { const v = +localStorage.rahla; if (v > 0 && v < 3) lang = v; } catch {}
draw(); if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
