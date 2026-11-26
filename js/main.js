(() => {
const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer:fine)').matches;

/* ---------- Content ---------- */
const story = [
  ['A hill with no neighbours',
   'Milanga grew up on a quiet hill where the nearest house was a field away. There was no one to copy, so he learned to <em>look</em>: at how a banyan leaf holds the light, at how a single bird could make a whole sky feel arranged.'],
  ['The notebook',
   'He had no screen and no teacher. He had a school notebook and a pencil stub. He drew the same leaf a hundred times, each time with fewer lines, until one line was enough. Nobody told him that was called minimalism. He only knew it felt like <em>honesty</em>.'],
  ['The first house',
   'On the last page he drew a small house with big windows, low and calm, facing the mountains. Beside it, a car with a clean, quiet shape. He did not draw them as wishes. He drew them as <em>plans</em>, and tucked the page back into the notebook.'],
  ['Learning the language',
   'Years later, a borrowed computer gave him new tools, and the same habit: remove everything that is not needed. Friends asked for logos, then shops asked for names, then whole brands asked to be shaped. Every mark he made came from the same place, <em>a leaf, a line, a breath of space</em>.'],
  ['The house, the road',
   'The work grew louder than the boy ever was. And one season, the house from the last page of that notebook was real: wide glass, quiet rooms, a garden he planted himself. The car was parked outside. Neither had come from luck. Both had come from <em>a hundred small, patient lines</em>.'],
  ['Still the same boy',
   'He still draws at dawn, still wipes the page nearly clean before he calls a design finished. He believes the best brand is like the best view from that hill: nothing extra, nothing missing, and <em>full of love for the place it comes from</em>.']
];

const P = 'assets/projects/';
const range = (s, a, b, pad = 2) => Array.from({length: b - a + 1}, (_, i) => `${P}${s}/${s}-${String(a + i).padStart(pad, '0')}.webp`);
const projects = [
  {name:'Black Fennel', slug:'black-fennel', cover:'black-fennel-02', text:'A bold coffee brand in warm orange and black, from packaging to the cafe wall.', imgs:range('black-fennel',2,11)},
  {name:'Festival Couples', slug:'festival-couples', cover:'festival-couples-03', text:'Music, romance and festival nights, turned into one glowing identity.', imgs:range('festival-couples',2,13)},
  {name:'Shift', slug:'shift', cover:'shift-03', text:'A high-energy identity for a gaming focus supplement, in neon on black.', imgs:range('shift',2,13)},
  {name:'Vikilis', slug:'vikilis', cover:'vikilis-11', text:'A gold monogram and quiet packaging for a fine jewellery brand.', imgs:range('vikilis',2,13).filter(s => !s.endsWith('-05.webp'))},
  {name:'Villa Agua Luna', slug:'agualuna', cover:'agualuna-02', text:'A sunlit badge and a bold pattern for a coffee villa.', imgs:[], custom:['agualuna-02','agualuna-03']},
  {name:'Weber', slug:'weber', cover:'weber-02', text:'A sharp, confident identity for a digital consulting firm.', imgs:[], custom:['weber-02','weber-03']}
];
const L = 'assets/logos/';
const logos = [
 ['asset-1-2','Nimble Town'],['asset-1','ReAbility'],['asset-11','Shockwave'],['asset-1c','Mighty Butterfly'],['asset-2','Uniquee'],
 ['asset-2c','Beasture'],['asset-3','Argaman'],['asset-3c',"O'Bako"],['asset-4','Foliage'],['asset-4c','Teqevo'],
 ['asset-5','Monda'],['asset-5c','Hey'],['asset-5cc','Alkaa'],['asset-6','Modavero Designs'],['asset-6c','Bigger Pepper'],
 ['asset-6cc','Bots Journey'],['asset-7','Creativ Mountain'],['asset-8','Beanstalk'],['asset-9','Glance Works'],['wild-minds-d00a-00a','Wild Minds'],
 ['new-logos-03','Game Engine'],['new-logos-05','New Noble 76'],['new-logos-06','Ted Architec'],['new-logos-10','Tactical Mind']
];

/* ---------- Hero letters react to pointer ---------- */
const giant = $('#giant');
'MilangaSam'.split('').forEach((c, i) => {
  const s = document.createElement('span'); s.textContent = c;
  if (!reduce) { s.classList.add('in'); s.style.animationDelay = (i * 70) + 'ms'; }
  giant.appendChild(s);
});
const letters = [...giant.children];
setTimeout(() => letters.forEach(l => l.classList.remove('in')), 2200);

/* ---------- Story ---------- */
const sb = $('#storyBody');
story.forEach(([h, t]) => {
  const c = document.createElement('div'); c.className = 'chapter';
  c.innerHTML = `<h3>${h}</h3><p>${t}</p>`;
  const walk = n => [...n.childNodes].forEach(k => {
    if (k.nodeType === 3) {
      const f = document.createDocumentFragment();
      k.textContent.split(/(\s+)/).forEach(w => {
        if (!w.trim()) { f.append(w); return; }
        const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = w; f.append(sp);
      });
      k.replaceWith(f);
    } else walk(k);
  });
  walk(c.querySelector('p'));
  sb.appendChild(c);
});
const chapters = [...document.querySelectorAll('.chapter')].map(c => ({el: c, words: [...c.querySelectorAll('.w')]}));

/* ---------- Projects ---------- */
const pj = $('#projects');
// folder names on disk
const folderOf = {'Black Fennel':'black-fennel','Festival Couples':'festival-couples','Shift':'shift','Vikilis':'vikilis','Villa Agua Luna':'agualuna','Weber':'weber'};
projects.forEach(p => {
  const f = folderOf[p.name];
  p.imgs = p.custom ? p.custom.map(n => `${P}${f}/${n}.webp`) : p.imgs;
  p.cover = `${P}${f}/${p.cover}.webp`;
  const el = document.createElement('article'); el.className = 'proj';
  el.innerHTML = `<div class="proj-sticky">
    <img class="proj-img" src="${p.cover}" alt="${p.name} brand identity" loading="lazy">
    <div class="proj-info"><h3 class="proj-title">${p.name}</h3>
    <div class="proj-meta glass"><p>${p.text}</p><button type="button">View ${p.imgs.length} images</button></div></div></div>`;
  pj.appendChild(el); p.el = el;
  const open = () => openLB(p, 0);
  el.querySelector('button').onclick = open;
  el.querySelector('.proj-img').onclick = open;
});

/* ---------- Logos ---------- */
const grid = $('#logoGrid');
logos.forEach(([f, n]) => {
  const t = document.createElement('div'); t.className = 'tile';
  const im = new Image(); im.src = `${L}${f}.png`; im.alt = `${n} logo`; im.loading = 'lazy';
  if (f === 'asset-4') im.classList.add('lift');
  im.onload = () => { if (im.naturalWidth / im.naturalHeight > 3.4) t.classList.add('wide'); };
  t.append(im); t.insertAdjacentHTML('beforeend', `<span>${n}</span>`);
  if (fine) {
    t.addEventListener('pointermove', e => {
      const r = t.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      t.style.setProperty('--mx', x + 'px'); t.style.setProperty('--my', y + 'px');
      t.style.transform = `perspective(700px) rotateX(${((y / r.height) - .5) * -9}deg) rotateY(${((x / r.width) - .5) * 9}deg)`;
    });
    t.addEventListener('pointerleave', () => t.style.transform = '');
  }
  t.classList.add('glass'); grid.appendChild(t);
});

/* ---------- Lightbox ---------- */
const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
let cur = null, idx = 0, lastFocus = null;
function show() { lbImg.src = cur.imgs[idx]; lbImg.alt = `${cur.name}, image ${idx + 1}`; lbCap.textContent = `${cur.name}  ${idx + 1} / ${cur.imgs.length}`; }
function openLB(p, i) { cur = p; idx = i; lastFocus = document.activeElement; lb.hidden = false; requestAnimationFrame(() => lb.classList.add('open')); show(); document.body.style.overflow = 'hidden'; $('.lb-close').focus(); }
function closeLB() { lb.classList.remove('open'); setTimeout(() => lb.hidden = true, 300); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
const step = d => { idx = (idx + d + cur.imgs.length) % cur.imgs.length; show(); };
$('.lb-close').onclick = closeLB; $('.prev').onclick = () => step(-1); $('.next').onclick = () => step(1);
lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
let sx = 0; lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, {passive:true});
lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); });

/* ---------- Pointer: orb + letter weight ---------- */
const orb = $('.orb'); let tx = innerWidth / 2, ty = innerHeight / 3, ox = tx, oy = ty, mx = -999, my = -999;
addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; mx = e.clientX; my = e.clientY; });

/* ---------- Scroll + frame loop ---------- */
const nav = $('#nav'), bar = $('.progress'); let lastY = 0;
const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('vis', e.isIntersecting)), {threshold: .25});
projects.forEach(p => io.observe(p.el));
const vh = () => innerHeight;
function frame() {
  const y = scrollY, h = document.documentElement.scrollHeight - vh();
  bar.style.transform = `scaleX(${h ? y / h : 0})`;
  nav.classList.toggle('hide', y > lastY && y > 200); lastY = y;
  ox += (tx - ox) * .08; oy += (ty - oy) * .08;
  orb.style.transform = `translate(${ox}px,${oy + y * .15}px)`;
  if (!reduce) {
    if (y < vh()) letters.forEach(l => {
      const r = l.getBoundingClientRect(), d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
      const w = 400 + Math.max(0, 1 - d / 320) * 400;
      l.style.fontWeight = Math.round(w);
      l.style.color = w > 650 ? '#c4a1ff' : '';
    });
    giant.style.transform = `translateY(${y * .1}px)`; giant.style.opacity = Math.max(0, 1 - y / (vh() * .7));
    chapters.forEach(({el, words}) => {
      const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, (vh() * .85 - r.top) / (vh() * .6)));
      const n = Math.floor(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    });
    projects.forEach(p => {
      const r = p.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh()) return;
      const k = (r.top + r.height / 2 - vh() / 2) / vh();
      p.el.querySelector('.proj-img').style.transform = `translateY(${k * -6}%) scale(${1.04 + Math.abs(k) * .06})`;
    });
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
$('#yr').textContent = new Date().getFullYear();
})();
