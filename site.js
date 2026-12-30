// Unfilled slots (class "todo") show in local previews and stay hidden on the published https site.
if (location.protocol !== 'https:') document.documentElement.classList.add('draft');
const nav = document.getElementById('nav');
const menu = document.querySelector('.menu');
const openMenu = value => menu.setAttribute('aria-expanded', String(value));
menu.addEventListener('click', () => openMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => { if (!menu.contains(event.target)) openMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    openMenu(false);
    menu.focus();
  }
});
nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget) && event.relatedTarget !== menu) openMenu(false);
});
const links = [...nav.querySelectorAll('a[href^="#"]')];
const targets = [...document.querySelectorAll('main > section[id]')];
const menuFor = {top: 'about', 'other-publications': 'publications'};
let active;
function markSection() {
  const headerHeight = document.querySelector('header').offsetHeight;
  const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const section = atEnd ? targets[targets.length - 1] : targets.filter(s => s.getBoundingClientRect().top <= headerHeight + 70).pop() || targets[0];
  if (active === section) return;
  active = section;
  links.forEach(a => {
    if (a.hash === '#' + (menuFor[active.id] || active.id)) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, {passive:true});
window.addEventListener('resize', markSection);
markSection();
