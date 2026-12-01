// Cinematic Nexus Media Hero Logo Intro Animation (3.5-Second Intro)
// Native SVG + WAAPI Implementation with commented legacy backup

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const heroSelectors = {
  wrapper: '.hero',
  title: '.hero__title',
  logo: '.hero__logo',
  letterX: '.hero__letter--x',
  letterN: '.hero__letter--n',
  letterE: '.hero__letter--e',
  letterU: '.hero__letter--u',
  letterS: '.hero__letter--s',
  swoosh: '.hero__swoosh',
  mediaAgency: '.hero__media-agency',
  orbit: '.hero__orbit',
  socket: '.hero__socket',
  role: '.hero__role',
  typed: '.hero__typed',
  scroll: '.hero__scroll',
  field: '.hero__field',
  anchor: 'hero'
};

const root = document.documentElement;

const rolesList = [
  'Digital Marketing & Web Engineering',
  'Reputation & Review Automation',
  'Sub-Second Custom Web Builds',
  'High-Intent Paid Acquisition'
];

async function typewriterLoop(el) {
  if (!el) return;
  let roleIdx = 0;
  while (true) {
    const text = rolesList[roleIdx];
    el.textContent = '';
    for (const char of text) {
      el.textContent += char;
      await sleep(char === ' ' ? 80 : 35 + Math.random() * 35);
    }
    await sleep(2600);
    while (el.textContent.length > 0) {
      el.textContent = el.textContent.slice(0, -1);
      await sleep(22);
    }
    await sleep(400);
    roleIdx = (roleIdx + 1) % rolesList.length;
  }
}

function fadeIn(el, delay = 0, duration = 700) {
  if (!el) return Promise.resolve();
  el.style.opacity = '1';
  return el.animate([
    { opacity: 0, transform: 'translateY(8px)' },
    { opacity: 1, transform: 'translateY(0)' }
  ], {
    delay,
    duration,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    fill: 'both'
  }).finished;
}

function handleReducedMotion(wrapper) {
  delete root.dataset.intro;
  const svg = wrapper.querySelector(heroSelectors.logo);
  if (!svg) return;

  const orbit = svg.querySelector(heroSelectors.orbit);
  if (orbit) orbit.style.display = 'none';

  const elements = [
    svg.querySelector(heroSelectors.letterX),
    svg.querySelector(heroSelectors.letterN),
    svg.querySelector(heroSelectors.letterE),
    svg.querySelector(heroSelectors.letterU),
    svg.querySelector(heroSelectors.letterS),
    svg.querySelector(heroSelectors.swoosh),
    svg.querySelector(heroSelectors.mediaAgency),
    svg.querySelector(heroSelectors.socket),
    wrapper.querySelector(heroSelectors.role),
    wrapper.querySelector(heroSelectors.scroll)
  ];

  elements.forEach(el => {
    if (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.clipPath = 'none';
    }
  });

  const typed = wrapper.querySelector(heroSelectors.typed);
  typewriterLoop(typed);
}

function runCinematicIntro(wrapper) {
  const svg = wrapper.querySelector(heroSelectors.logo);
  if (!svg) return;

  const letterX = svg.querySelector(heroSelectors.letterX);
  const letterN = svg.querySelector(heroSelectors.letterN);
  const letterE = svg.querySelector(heroSelectors.letterE);
  const letterU = svg.querySelector(heroSelectors.letterU);
  const letterS = svg.querySelector(heroSelectors.letterS);
  const swoosh = svg.querySelector(heroSelectors.swoosh);
  const mediaAgency = svg.querySelector(heroSelectors.mediaAgency);
  const orbit = svg.querySelector(heroSelectors.orbit);
  const socket = svg.querySelector(heroSelectors.socket);
  const role = wrapper.querySelector(heroSelectors.role);
  const typed = wrapper.querySelector(heroSelectors.typed);
  const scroll = wrapper.querySelector(heroSelectors.scroll);

  if (window.dot) window.dot.hold(heroSelectors.anchor);

  // Setup initial hidden states
  if (orbit) {
    orbit.style.opacity = '0';
    orbit.style.strokeDasharray = '120 302';
    orbit.style.strokeDashoffset = '422';
  }
  if (mediaAgency) mediaAgency.style.opacity = '0';
  if (swoosh) {
    swoosh.style.opacity = '0';
    swoosh.style.clipPath = 'inset(-10% 100% -10% 0)';
  }
  if (socket) socket.style.opacity = '0';
  if (role) role.style.opacity = '0';
  if (scroll) scroll.style.opacity = '0';

  // ---------------------------------------------------------------------------
  // Phase 1 — X appears (0 - 850ms)
  // X origin is at cx: 321.8px, cy: 153.1px
  // ---------------------------------------------------------------------------
  if (letterX) {
    letterX.style.opacity = '1';
    letterX.animate([
      {
        transform: 'scale(0.01)',
        transformOrigin: '321.8px 153.1px',
        opacity: 0,
        filter: 'drop-shadow(0 0 0px #ff4f2b)'
      },
      {
        transform: 'scale(1.06)',
        transformOrigin: '321.8px 153.1px',
        opacity: 1,
        filter: 'drop-shadow(0 0 28px #ff4f2b)',
        offset: 0.68
      },
      {
        transform: 'scale(1)',
        transformOrigin: '321.8px 153.1px',
        opacity: 1,
        filter: 'drop-shadow(0 0 10px rgba(255, 79, 43, 0.55))',
        offset: 1.0
      }
    ], {
      duration: 850,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'forwards'
    });
  }

  // ---------------------------------------------------------------------------
  // Phase 2 — Remaining letters appear from behind X (650ms - 2000ms)
  // Horizontal offsets relative to X (321.8, 153.1):
  // N (131.6): +190.2px -> 0
  // E (231.2): +90.6px  -> 0
  // U (413.0): -91.2px  -> 0
  // S (482.4): -160.6px -> 0
  // ---------------------------------------------------------------------------
  const letterSequence = [
    { el: letterN, dx: 190.2, delay: 680, dur: 1100 },
    { el: letterE, dx: 90.6, delay: 820, dur: 1000 },
    { el: letterU, dx: -91.2, delay: 960, dur: 980 },
    { el: letterS, dx: -160.6, delay: 1100, dur: 900 }
  ];

  letterSequence.forEach(({ el, dx, delay, dur }) => {
    if (!el) return;
    el.style.opacity = '1';
    el.animate([
      { transform: `translateX(${dx}px)`, opacity: 0 },
      { opacity: 0.85, offset: 0.35 },
      { transform: 'translateX(0)', opacity: 1 }
    ], {
      delay,
      duration: dur,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'forwards'
    });
  });

  // ---------------------------------------------------------------------------
  // Phase 3 — Thin orange-red circular orbit energy trail around X (950ms - 2400ms)
  // ---------------------------------------------------------------------------
  if (orbit) {
    orbit.animate([
      { opacity: 0, strokeDashoffset: '422', transform: 'rotate(0deg)', transformOrigin: '321.8px 153.1px' },
      { opacity: 1, strokeDashoffset: '211', transform: 'rotate(110deg)', transformOrigin: '321.8px 153.1px', offset: 0.25 },
      { opacity: 0.9, strokeDashoffset: '-120', transform: 'rotate(270deg)', transformOrigin: '321.8px 153.1px', offset: 0.72 },
      { opacity: 0, strokeDashoffset: '-422', transform: 'rotate(360deg)', transformOrigin: '321.8px 153.1px', offset: 1.0 }
    ], {
      delay: 950,
      duration: 1450,
      easing: 'cubic-bezier(0.35, 0, 0.25, 1)',
      fill: 'forwards'
    });
  }

  // ---------------------------------------------------------------------------
  // Phase 4 — Final logo settles (2150ms - 3500ms)
  // Swoosh takes over smoothly as orbit sweeps bottom
  // ---------------------------------------------------------------------------
  if (swoosh) {
    swoosh.style.opacity = '1';
    swoosh.animate([
      { opacity: 0, clipPath: 'inset(-10% 100% -10% 0)' },
      { opacity: 1, clipPath: 'inset(-10% 100% -10% 0)', offset: 0.05 },
      { opacity: 1, clipPath: 'inset(-10% 0% -10% 0)', offset: 1.0 }
    ], {
      delay: 2150,
      duration: 800,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'forwards'
    });
  }

  // Curved Media Agency text settles into position
  if (mediaAgency) {
    mediaAgency.style.opacity = '1';
    mediaAgency.animate([
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], {
      delay: 2450,
      duration: 750,
      easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)',
      fill: 'forwards'
    });
  }

  // Terminal dot socket
  if (socket) {
    socket.style.opacity = '1';
    socket.animate([
      { opacity: 0, transform: 'scale(0)', transformOrigin: '580px 208px' },
      { opacity: 1, transform: 'scale(1)', transformOrigin: '580px 208px' }
    ], {
      delay: 2850,
      duration: 450,
      easing: 'ease-out',
      fill: 'forwards'
    });
  }

  // Reveal subtitle and scroll prompt
  fadeIn(role, 2800, 700);
  fadeIn(scroll, 3100, 600);

  // Settle at 3.5s
  setTimeout(() => {
    delete root.dataset.intro;
    if (orbit) orbit.style.display = 'none';
    if (window.dot) window.dot.release();
    typewriterLoop(typed);
  }, 3500);
}

function setupInteractiveTilt(wrapper) {
  const logo = wrapper.querySelector(heroSelectors.logo);
  const field = wrapper.querySelector(heroSelectors.field);
  let rafId = 0;

  wrapper.addEventListener('pointermove', e => {
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      const rect = wrapper.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;

      if (logo) {
        logo.style.setProperty('--tilt-y', `${normX * 8}deg`);
        logo.style.setProperty('--tilt-x', `${normY * -8}deg`);
      }
      if (field) {
        field.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        field.style.setProperty('--my', `${e.clientY - rect.top}px`);
        field.style.setProperty('--lit', '1');
      }
    });
  });

  wrapper.addEventListener('pointerleave', () => {
    if (logo) {
      logo.style.setProperty('--tilt-x', '0deg');
      logo.style.setProperty('--tilt-y', '0deg');
    }
    if (field) {
      field.style.setProperty('--lit', '0');
    }
  });
}

function init() {
  const wrapper = document.querySelector(heroSelectors.wrapper);
  if (!wrapper) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    handleReducedMotion(wrapper);
  } else {
    runCinematicIntro(wrapper);
  }

  if (matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
    setupInteractiveTilt(wrapper);
  }
}

const HeroModule = { init };
window.heroSection = HeroModule;
export default HeroModule;

/*
================================================================================
BACKUP: Previous Hero Animation Implementation
================================================================================
Preserved for rollback reference:

function animateLetters(letters) {
  return letters.flatMap((el, idx) => {
    const len = Math.ceil(el.getTotalLength ? el.getTotalLength() : 350);
    const delay = idx * 220;
    el.style.strokeDasharray = len;
    el.style.opacity = 1;
    return [
      el.animate({
        strokeDashoffset: [len, 0],
        strokeWidth: [2.5, 2.5, 0]
      }, {
        delay,
        duration: 1700,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
        fill: 'both'
      }),
      el.animate({
        fillOpacity: [0, 1]
      }, {
        delay: delay + 1050,
        duration: 650,
        easing: 'ease-out',
        fill: 'both'
      })
    ];
  });
}

function animateSwoosh(swoosh) {
  if (!swoosh) return null;
  swoosh.style.opacity = 1;
  return swoosh.animate({
    clipPath: ['inset(-10% 100% -10% 0)', 'inset(-10% 0% -10% 0)']
  }, {
    delay: 1400,
    duration: 650,
    easing: 'cubic-bezier(0.7, 0, 0.2, 1)',
    fill: 'both'
  });
}

async function dropAndBounceDot(titleEl) {
  if (!window.dot || !window.dot.body) return;
  const d = window.dot;
  const getColor = name => d.color(name);
  const tf = (y, sx, sy) => `translate(-50%, calc(-50% + ${y})) scale(${sx}, ${sy})`;

  const anim = d.body.animate([
    { transform: tf('-75vh', 0.5, 0.5), borderRadius: '0%', backgroundColor: getColor('signal'), opacity: 1, easing: 'cubic-bezier(0.55, 0, 1, 0.45)' },
    { transform: tf('0px', 0.78, 0.38), borderRadius: '0%', backgroundColor: getColor('signal'), offset: 0.38, easing: 'cubic-bezier(0.2, 0.6, 0.35, 1)' },
    { transform: tf('-140px', 0.85, 1.1), borderRadius: '30%', backgroundColor: getColor('signal'), offset: 0.64, easing: 'cubic-bezier(0.55, 0, 1, 0.45)' },
    { transform: tf('0px', 1.28, 0.74), borderRadius: '50%', backgroundColor: getColor('signal'), offset: 0.84, easing: 'ease-out' },
    { transform: tf('-12px', 0.96, 1.05), borderRadius: '50%', backgroundColor: getColor('signal'), offset: 0.92, easing: 'ease-in' },
    { transform: tf('0px', 1, 1), borderRadius: '50%', backgroundColor: getColor('signal'), opacity: 1 }
  ], { duration: 1500 });

  const impact = count => {
    const rect = d.body.getBoundingClientRect();
    d.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
    titleEl.animate({
      translate: ['0 0', '0 6px', '0 0']
    }, {
      duration: 380,
      easing: 'cubic-bezier(0.3, 1.6, 0.5, 1)'
    });
  };

  setTimeout(() => impact(14), 570);
  setTimeout(() => impact(8), 1260);

  await anim.finished;
}

async function runHeroIntro(wrapper) {
  const title = wrapper.querySelector(heroSelectors.title);
  const letters = [...wrapper.querySelectorAll(heroSelectors.letter)];
  const swoosh = wrapper.querySelector(heroSelectors.swoosh);
  const role = wrapper.querySelector(heroSelectors.role);
  const typed = wrapper.querySelector(heroSelectors.typed);
  const scroll = wrapper.querySelector(heroSelectors.scroll);

  if (window.dot) window.dot.hold(heroSelectors.anchor);

  const letterAnims = [...animateLetters(letters)];
  if (swoosh) {
    const swAnim = animateSwoosh(swoosh);
    if (swAnim) letterAnims.push(swAnim);
  }

  await Promise.all([sleep(1000), document.fonts ? document.fonts.ready : Promise.resolve()]);
  fadeIn(role);
  typewriterLoop(typed);

  await sleep(1000);
  await dropAndBounceDot(title);

  fadeIn(scroll, 900);
  if (window.dot) window.dot.release();
  delete root.dataset.intro;

  letterAnims.forEach(a => a.cancel());
  [...letters, swoosh].forEach(el => el?.removeAttribute('style'));
}
================================================================================
*/
