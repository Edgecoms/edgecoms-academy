// Runs on every page: scroll reveals, lazy videos and support email links.
const reveal = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
);
document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));

const lazyVideo = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      const video = target as HTMLVideoElement;
      lazyVideo.unobserve(video);
      if (!video.dataset.src) return;
      video.src = video.dataset.src;
      video.play().catch(() => {});
    }),
  { rootMargin: '200px' },
);
document.querySelectorAll('video.lazy-video').forEach((v) => lazyVideo.observe(v));

// The address is base64 in the HTML to keep it away from scrapers.
// data-support-email="keep" leaves the link's own label in place.
document.querySelectorAll<HTMLAnchorElement>('a[data-support-email]').forEach((a) => {
  const email = atob(document.body.dataset.support ?? '');
  a.href = `mailto:${email}`;
  if (a.dataset.supportEmail !== 'keep') a.textContent = email;
});
