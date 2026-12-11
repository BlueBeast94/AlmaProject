const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Menu, on every screen. <dialog> supplies the focus trap, Esc and the inert page behind it. */
const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
if (menu) {
  document.querySelector('[data-menu-open]')?.addEventListener('click', () => menu.showModal());
  menu.querySelector('[data-menu-close]')?.addEventListener('click', () => menu.close());
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => menu.close()));
}

/* The entremés definition: shows on hover and focus (CSS); a tap or click holds it open. */
const terms = [...document.querySelectorAll<HTMLElement>('[data-term]')];
const closeTerms = () =>
  terms.forEach((t) => {
    t.classList.remove('is-open');
    t.querySelector('button')?.setAttribute('aria-expanded', 'false');
  });
terms.forEach((term) => {
  const button = term.querySelector('button')!;
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    const wasOpen = term.classList.contains('is-open');
    closeTerms();
    term.classList.toggle('is-open', !wasOpen);
    button.setAttribute('aria-expanded', String(!wasOpen));
  });
});
if (terms.length) {
  document.addEventListener('click', closeTerms);
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeTerms());
}

/* Carousel: native swipe and snapping, with arrows, keys and mouse drag on top. */
const carousel = document.querySelector<HTMLElement>('[data-carousel]');
if (carousel) {
  const track = carousel.querySelector<HTMLElement>('[data-track]')!;
  const slides = [...track.querySelectorAll<HTMLElement>('.slide')];
  const count = carousel.querySelector<HTMLElement>('[data-count]')!;
  let current = 0;

  const show = (i: number) => {
    current = i;
    slides.forEach((s, n) => s.classList.toggle('is-current', n === i));
    count.textContent = `${i + 1} / ${slides.length}`;
    playCurrent();
  };
  /* Videos only run while they are the current slide and the gallery is on screen. */
  let onScreen = false;
  const playCurrent = () => {
    slides.forEach((s, n) => {
      const video = s.querySelector('video');
      if (!video) return;
      if (n === current && onScreen && !still) video.play().catch(() => {});
      else video.pause();
    });
  };
  new IntersectionObserver((entries) => {
    onScreen = entries[0].isIntersecting;
    playCurrent();
  }, { threshold: 0.3 }).observe(track);
  const offsetOf = (slide: HTMLElement) => slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
  const goTo = (i: number) => {
    const next = (i + slides.length) % slides.length;
    track.scrollTo({ left: offsetOf(slides[next]), behavior: still ? 'auto' : 'smooth' });
    show(next);
  };
  const nearest = () => {
    let best = 0;
    let gap = Infinity;
    slides.forEach((s, n) => {
      const d = Math.abs(offsetOf(s) - track.scrollLeft);
      if (d < gap) {
        gap = d;
        best = n;
      }
    });
    return best;
  };

  carousel.querySelector('[data-prev]')?.addEventListener('click', () => goTo(current - 1));
  carousel.querySelector('[data-next]')?.addEventListener('click', () => goTo(current + 1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(current + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });

  let settle = 0;
  track.addEventListener(
    'scroll',
    () => {
      if (dragging) return;
      clearTimeout(settle);
      settle = window.setTimeout(() => show(nearest()), 90);
    },
    { passive: true },
  );

  let dragging = false;
  let dragX = 0;
  let dragLeft = 0;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    dragging = true;
    dragX = e.clientX;
    dragLeft = track.scrollLeft;
    track.classList.add('is-dragging');
    track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove', (e) => {
    if (dragging) track.scrollLeft = dragLeft - (e.clientX - dragX);
  });
  const release = () => {
    if (!dragging) return;
    dragging = false;
    const moved = track.scrollLeft - dragLeft;
    const target = Math.abs(moved) > 60 ? current + Math.sign(moved) : current;
    goTo(Math.max(0, Math.min(slides.length - 1, target)));
    setTimeout(() => track.classList.remove('is-dragging'), 450);
  };
  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);

  const center = () => {
    track.scrollLeft = offsetOf(slides[current]);
  };
  addEventListener('resize', center);
  center();
  show(0);
}

/* A quiet fade as things arrive. */
const items = document.querySelectorAll('[data-in]');
if (still) {
  items.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.15 },
  );
  items.forEach((el) => io.observe(el));
}
