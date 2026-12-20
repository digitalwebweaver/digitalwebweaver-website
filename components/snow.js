// Christmas snowfall. Switches itself off after 10 Jan 2027 (India time), no deploy needed.
// Decoration only: starts after the page has loaded, never blocks clicks, and only transform is animated, so
// it stays off the main thread. Lives on <body>, outside #__next, so the router's page swaps don't restart it.
// To remove it: delete this file and the two snow lines in boot.js.
const ENDS = Date.parse('2027-01-11T00:00:00+05:30');

export function initSnow() {
  const save = navigator.connection && navigator.connection.saveData;
  if (Date.now() >= ENDS || save || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const flake = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238FB3DB' stroke-width='1.8' stroke-linecap='round'%3E%3Cpath d='M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5'/%3E%3C/svg%3E\")";
  const css = document.createElement('style');
  css.textContent = `.snow{position:fixed;inset:0;z-index:40;overflow:hidden;pointer-events:none;contain:strict}
.snow i{position:absolute;top:-30px;border-radius:50%;background:#A9C5E6;animation:snow linear infinite}
.snow i.f{border-radius:0;background:${flake} center/contain no-repeat}
@keyframes snow{25%{transform:translate3d(var(--s),27vh,0) rotate(90deg)}50%{transform:translate3d(0,54vh,0) rotate(180deg)}75%{transform:translate3d(calc(var(--s)*-1),81vh,0) rotate(270deg)}to{transform:translate3d(0,calc(100vh + 60px),0) rotate(360deg)}}
@media print{.snow{display:none}}`;
  const box = document.createElement('div');
  box.className = 'snow'; box.setAttribute('aria-hidden', 'true');
  const n = innerWidth < 700 ? 18 : 36, rnd = (a, b) => a + Math.random() * (b - a);
  for (let k = 0; k < n; k++) {
    const i = document.createElement('i'), f = k % 2, size = f ? rnd(12, 22) : rnd(4, 8), t = rnd(10, 20);
    if (f) i.className = 'f';
    // negative delay: the sky is already full instead of one wave starting at the top
    i.style.cssText = `left:${rnd(0, 100)}%;width:${size}px;height:${size}px;opacity:${rnd(.45, .9)};--s:${rnd(10, 36)}px;animation-duration:${t}s;animation-delay:-${rnd(0, t)}s`;
    box.append(i);
  }
  document.head.append(css); document.body.append(box);
}
