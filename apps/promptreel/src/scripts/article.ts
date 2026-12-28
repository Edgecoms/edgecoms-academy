// Table of contents (sidebar + mobile drawer), back-to-top button and image lightbox for articles.
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;

const sidebar = $('toc-sidebar');
const mobileBar = $('toc-mobile-bar');
const backToTop = $('back-to-top');
const tocLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc-id]')];
const headings = [...new Set(tocLinks.map((a) => a.dataset.tocId!))].map((id) => $(id)).filter((el) => el !== null);

function expand(button: Element | null | undefined, open: boolean) {
  const list = button && $(button.getAttribute('aria-controls')!);
  if (!list) return;
  list.classList.toggle('expanded', open);
  button.setAttribute('aria-expanded', String(open));
}

let activeId: string | undefined;
function onScroll() {
  const scrolled = window.scrollY > 300;
  if (scrolled) [sidebar, mobileBar].forEach((el) => el?.classList.add('visible'));
  backToTop?.classList.toggle('visible', scrolled);

  const current = headings.findLast((h) => h.getBoundingClientRect().top <= 150)?.id;
  if (current === activeId) return;
  activeId = current;
  tocLinks.forEach((a) => a.classList.toggle('active', a.dataset.tocId === current));
  const sublist = sidebar?.querySelector('.toc-link.active')?.closest('.toc-sublist');
  if (sublist) expand(sublist.closest('.toc-h2')?.querySelector('.toc-expand'), true);
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    onScroll();
    ticking = false;
  });
});
onScroll();

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Mobile drawer
const trigger = $('toc-mobile-trigger');
const drawer = $('toc-drawer');
const overlay = $('toc-overlay');

function setDrawer(open: boolean) {
  if (!drawer || !overlay || !trigger || drawer.classList.contains('open') === open) return;
  drawer.classList.toggle('open', open);
  overlay.classList.toggle('open', open);
  trigger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) drawer.querySelector<HTMLElement>('.toc-drawer-link')?.focus();
}

trigger?.addEventListener('click', () => setDrawer(true));
overlay?.addEventListener('click', () => setDrawer(false));
$('toc-close')?.addEventListener('click', () => setDrawer(false));

let touchStartX = 0;
drawer?.addEventListener('touchstart', (e) => (touchStartX = e.touches[0].clientX), { passive: true });
drawer?.addEventListener('touchend', (e) => e.changedTouches[0].clientX - touchStartX > 60 && setDrawer(false), { passive: true });

// Jump links, offset for the fixed header
function jumpTo(id: string, push = false) {
  const target = $(id);
  if (!target) return;
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
  if (push) history.pushState(null, '', `#${id}`);
  target.focus({ preventScroll: true });
}

tocLinks.forEach((a) =>
  a.addEventListener('click', (e) => {
    e.preventDefault();
    setDrawer(false);
    jumpTo(a.dataset.tocId!, true);
  }),
);
document
  .querySelectorAll('.toc-expand')
  .forEach((b) => b.addEventListener('click', () => expand(b, b.getAttribute('aria-expanded') !== 'true')));
const jumpToHash = () => location.hash && jumpTo(decodeURIComponent(location.hash.slice(1)));
window.addEventListener('hashchange', jumpToHash);
setTimeout(jumpToHash, 100);

// Image lightbox
const lightbox = $('blog-lightbox');
const lightboxImage = $<HTMLImageElement>('blog-lightbox-img');
const lightboxCaption = $('blog-lightbox-caption');

function setLightbox(img: HTMLImageElement | null) {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;
  if (img) {
    lightboxImage.src = img.currentSrc || img.src;
    lightboxImage.alt = lightboxCaption.textContent = img.alt;
  } else {
    lightboxImage.removeAttribute('src');
  }
  lightbox.classList.toggle('open', !!img);
  lightbox.setAttribute('aria-hidden', String(!img));
  document.body.style.overflow = img ? 'hidden' : '';
}

$('article-body')?.addEventListener('click', (e) => {
  const img = e.target;
  if (img instanceof HTMLImageElement && !img.closest('a')) setLightbox(img);
});
$('blog-lightbox-close')?.addEventListener('click', () => setLightbox(null));
lightbox?.addEventListener('click', (e) => e.target === lightbox && setLightbox(null));

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  setDrawer(false);
  if (lightbox?.classList.contains('open')) setLightbox(null);
});
