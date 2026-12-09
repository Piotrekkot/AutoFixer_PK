// Recolor SVG Repo flat icons to the Autofixer palette and inline their <style> classes.
const fs = require('fs'), path = require('path');
const [src, out] = process.argv.slice(2);
const common = { '#E0E0D1': '#FFF4EB', '#4F5D73': '#1B2431', '#231F20': '#1B2431' };
const perFile = {
  car: { '#C75C5C': '#EA580C', '#F5CF87': '#FED7AA' },
  check: { '#76C2AF': '#D1FAE5', '#C75C5C': '#047857' },
  clock: { '#E0E0D1': '#FEF3C7', '#C75C5C': '#92400E' },
  denied: { '#E0E0D1': '#FFE4E6', '#C75C5C': '#BE123C' },
  caution: { '#C75C5C': '#FFF4EB', '#F5CF87': '#EA580C' },
  brightness: { '#C75C5C': '#EA580C', '#E0E0D1': '#FED7AA' },
  flag: { '#76C2AF': '#047857', '#C75C5C': '#EA580C', '#E0995E': '#C2410C' },
};
for (const f of fs.readdirSync(src).filter((n) => n.endsWith('.svg'))) {
  const key = f.split('-')[0];
  const map = { ...common, ...(perFile[key] || {}) };
  let s = fs.readFileSync(path.join(src, f), 'utf8');
  const classes = {};
  const style = (s.match(/<style[^>]*>([\s\S]*?)<\/style>/) || [])[1] || '';
  for (const m of style.matchAll(/\.(st\d+)\{([^}]*)\}/g)) classes[m[1]] = m[2];
  s = s.replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<style[\s\S]*?<\/style>/, '');
  s = s.replace(/<rect[^>]*class="st0"[^>]*\/>/, (r) => (classes.st0 || '').includes('display:none') ? '' : r);
  s = s.replace(/class="(st\d+)"/g, (_, c) => (classes[c] || '').split(';').filter(Boolean).map((d) => {
    const [k, v] = d.split(':'); return `${k.trim()}="${v.trim()}"`; }).join(' '));
  s = s.replace(/#[0-9A-Fa-f]{6}/g, (h) => map[h.toUpperCase()] || h);
  s = s.replace(/<svg[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">');
  s = s.replace(/\n\s*\n/g, '\n').trim() + '\n';
  const name = key + '.svg';
  fs.writeFileSync(path.join(out, name), s);
  console.log(name, s.length, 'leftover classes:', (s.match(/class=/g) || []).length, 'colors:', [...new Set(s.match(/#[0-9A-F]{6}/gi))].join(' '));
}
