// Animaciones sutiles. Si la persona pidió "reducir movimiento", no se anima nada.
export function initMotion() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add(reduce ? 'motion-off' : 'motion-on');
  if (reduce || !('IntersectionObserver' in window)) return;

  // "La foto se revela": empieza gris y con un poco de zoom, y toma color una sola vez al verse.
  const photos = document.querySelectorAll<HTMLElement>('[data-develop]');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-developed');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.35 },
  );
  photos.forEach((p) => io.observe(p));
}
