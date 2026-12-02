(() => {
  const root = document.querySelector('[data-carousel]');
  if (!root) return;

  const slides = Array.from(root.querySelectorAll('[data-slide]'));
  if (slides.length < 2) return;

  const dots = Array.from(root.querySelectorAll('[data-dot]'));
  const status = root.querySelector('[data-carousel-status]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const INTERVAL = 5000;

  let index = 0;
  let paused = motion.matches;
  let focused = false;
  let timer = 0;

  function titleOf(i) {
    const title = slides[i].querySelector('.hero-title');
    return title ? title.textContent.trim() : '';
  }

  function stop() {
    if (timer) {
      window.clearTimeout(timer);
      timer = 0;
    }
  }

  function schedule() {
    stop();
    if (paused || focused || document.hidden) return;
    timer = window.setTimeout(() => go(index + 1, false), INTERVAL);
  }

  function render(announce) {
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      if ('inert' in slide) slide.inert = !active;
    });

    dots.forEach((dot, i) => {
      if (i === index) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });

    if (announce && status) {
      status.textContent = `第 ${index + 1} 張，共 ${slides.length} 張：${titleOf(index)}`;
    }
  }

  function go(target, announce) {
    index = (target + slides.length) % slides.length;
    render(announce);
    schedule();
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => go(i, true));
  });


  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
    } else {
      schedule();
    }
  });

  root.addEventListener('focusin', (event) => {
    if (event.target.closest('.hero-copy')) {
      focused = true;
      stop();
    }
  });

  root.addEventListener('focusout', (event) => {
    if (event.target.closest('.hero-copy')) {
      focused = false;
      schedule();
    }
  });

  function onMotionChange() {
    paused = motion.matches;
    schedule();
  }

  if (motion.addEventListener) {
    motion.addEventListener('change', onMotionChange);
  } else if (motion.addListener) {
    motion.addListener(onMotionChange);
  }

  root.classList.add('is-live');
  render(false);
  schedule();
})();
