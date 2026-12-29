// Writes the static words into index.html and makes fr/index.html and ar/index.html from it.
// Run after changing data.js or index.html:  node tools/build-languages.js
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const window = {}; new Function('window', read('data.js'))(window); const ui = window.RAHLA.ui;
const site = 'https://rahla-mauritania.vercel.app/'; // change here if the address changes
const at = l => site + (l === 'en' ? '' : l + '/'), locale = { en: 'en_GB', fr: 'fr_FR', ar: 'ar_MR' };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'), base = read('index.html');
['en', 'fr', 'ar'].forEach((lang, i) => {
  const up = i ? '../' : ''; let h = base;
  h = h.replace(/<html[^>]*>/, `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"${i ? ' data-root="../"' : ''}>`);
  h = h.replace(/<title>.*?<\/title>/, `<title>${esc(ui.title[i])}</title>`).replace(/(<meta name="description" content=")[^"]*/, `$1${esc(ui.desc[i])}`);
  h = h.replace(/(<(\w+)[^>]* data-t="(\w+)"[^>]*>)[^<]*/g, (_, tag, __, k) => tag + esc(ui[k][i])).replace(/data-alt="(\w+)" alt="[^"]*"/g, (_, k) => `data-alt="${k}" alt="${esc(ui[k][i])}"`);
  h = h.replace(/ aria-current="page"/g, '').replace(`hreflang="${lang}" lang`, `hreflang="${lang}" aria-current="page" lang`);
  if (i) h = h.replace(/(src|href)="(img\/|data\.js|app\.js|icon|index\.html|fr\/|ar\/)/g, `$1="${up}$2`);
  if (lang === 'fr') h = h.replace('href="guidelines.html"', 'href="../guidelines.html"');
  // link preview and language links, rebuilt each time between the two markers
  const share = ['<!-- share -->', `<link rel="canonical" href="${at(lang)}">`, ...['en', 'fr', 'ar'].map(l => `<link rel="alternate" hreflang="${l}" href="${at(l)}">`), `<link rel="alternate" hreflang="x-default" href="${site}">`,
    ...Object.entries({ type: 'website', site_name: ui.title[i], title: `${ui.title[i]}${lang === 'ar' ? '، ' : ', '}${ui.tag[i]}`, description: ui.desc[i], url: at(lang), locale: locale[lang], image: `${site}img/share-${lang}.jpg`, 'image:width': 1200, 'image:height': 630, 'image:alt': ui.alt[i] }).map(([k, v]) => `<meta property="og:${k}" content="${esc(String(v))}">`),
    '<meta name="twitter:card" content="summary_large_image">', '<!-- /share -->'].join('\n');
  h = h.replace(/<!-- share -->[\s\S]*?<!-- \/share -->/, () => share);
  const out = i ? `${lang}/index.html` : 'index.html'; fs.mkdirSync(path.dirname(path.join(root, out)), { recursive: true }); fs.writeFileSync(path.join(root, out), h);
});
