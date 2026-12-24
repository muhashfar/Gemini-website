interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  duration: string;
  fps: string;
  tools: string;
  image: string;
  accent: string;
  summary: string;
  breakdown: string;
}

interface SkillInfo {
  title: string;
  desc: string;
  exp: string;
}

interface BlogPost {
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'run',
    title: 'RUN!',
    category: '2D Animation',
    year: '2026',
    duration: '01:18',
    fps: '24 fps (on 2s)',
    tools: 'Toon Boom Harmony · Photoshop · After Effects',
    image: '/src/assets/images/project_run_1798135288044.jpg',
    accent: '#FFD000',
    summary:
      'High-energy chase sequence animated frame-by-frame with dry-brush ink lines, explosive yellow backgrounds, and expressive smear frames.',
    breakdown:
      'Built from rough pencil thumbnails straight to tight brush-pen keys. Dynamic camera shake and impact flashes were composited in After Effects.'
  },
  {
    id: 'daydreams',
    title: 'DAYDREAMS',
    category: 'Motion Graphics',
    year: '2025',
    duration: '00:54',
    fps: '24 fps',
    tools: 'After Effects · Illustrator · Photoshop',
    image: '/src/assets/images/project_daydreams_1798135288343.jpg',
    accent: '#E8643A',
    summary:
      'Lo-fi visual loop following a cozy TV-headed character drifting through sunlit afternoons surrounded by hand-painted houseplants.',
    breakdown:
      'Layered risograph grain textures, swaying leaf rigs, and animated CRT facial expressions bring warm analog nostalgia to a crisp modern loop.'
  },
  {
    id: 'lost-signal',
    title: 'LOST SIGNAL',
    category: 'Animated Short',
    year: '2026',
    duration: '02:45',
    fps: '24 fps (on 1s & 2s)',
    tools: 'Toon Boom Harmony · Blender · After Effects',
    image: '/src/assets/images/project_lost_signal_1798135288184.jpg',
    accent: '#8B5CF6',
    summary:
      'An atmospheric indie short about a lone courier racing across fractured twilight skylines to reconnect a fading beacon.',
    breakdown:
      'Combined Blender grease-pencil camera projections for shard parallax with hand-animated scarf physics and vivid crimson/violet lighting.'
  },
  {
    id: 'groovy-tunes',
    title: 'GROOVY TUNES',
    category: 'Music Video',
    year: '2025',
    duration: '02:12',
    fps: '12 / 24 fps',
    tools: 'Adobe Animate · After Effects · Premiere Pro',
    image: '/src/assets/images/project_groovy_tunes_1798135289182.jpg',
    accent: '#D2F81A',
    summary:
      'Playful beat-synced animated music video starring a blissed-out frog grooving to bouncy basslines and drifting neon melodies.',
    breakdown:
      'Timed key bounces directly to BPM markers inside Adobe Animate, paired with reactive glowing note particles and snappy cuts in Premiere Pro.'
  }
];

const REEL_SLIDES = [
  {
    image: '/src/assets/images/showreel_sunset_city_1798135286386.jpg',
    title: 'OPENING TITLE — NEON HORIZON',
    tag: 'Compositing & Atmospheric Art'
  },
  {
    image: '/src/assets/images/project_run_1798135288044.jpg',
    title: 'RUN! — CHASE KEYFRAMES',
    tag: '2D Frame-by-Frame Action'
  },
  {
    image: '/src/assets/images/project_daydreams_1798135288343.jpg',
    title: 'DAYDREAMS — STUDIO LOOP',
    tag: 'Motion Graphics & Texture'
  },
  {
    image: '/src/assets/images/project_lost_signal_1798135288184.jpg',
    title: 'LOST SIGNAL — ACT II',
    tag: 'Indie Animated Short'
  },
  {
    image: '/src/assets/images/project_groovy_tunes_1798135289182.jpg',
    title: 'GROOVY TUNES — CHORUS',
    tag: 'Beat-Synced Music Video'
  }
];

const SKILLS: Record<string, SkillInfo> = {
  harmony: {
    title: 'Toon Boom Harmony',
    desc: 'Frame-by-frame roughs, clean-up ink, node-based effects, and character rigging.',
    exp: 'Primary 2D pipeline · 4+ yrs'
  },
  ae: {
    title: 'Adobe After Effects',
    desc: 'Motion graphics, kinetic typography, camera projections, glow & grain compositing.',
    exp: 'Daily driver · 5+ yrs'
  },
  animate: {
    title: 'Adobe Animate',
    desc: 'Snappy cartoon timing, music-video loops, expressive lip-sync, and bold vector lines.',
    exp: 'Short-form & web · 4 yrs'
  },
  photoshop: {
    title: 'Adobe Photoshop',
    desc: 'Color scripting, background painting, gouache brushes, and frame-by-frame textures.',
    exp: 'Visual dev · 5+ yrs'
  },
  blender: {
    title: 'Blender',
    desc: '3D camera blockouts, Grease Pencil hybrid scenes, and stylized cel shading.',
    exp: 'Hybrid 2D/3D · 2+ yrs'
  },
  premiere: {
    title: 'Premiere Pro',
    desc: 'Animatic editing, rhythm cuts, sound-design sync, and final master color delivery.',
    exp: 'Editorial & reels · 5+ yrs'
  }
};

const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Why Smear Frames Make 2D Motion Feel Alive',
    date: 'Nov 2026',
    readTime: '3 min read',
    excerpt: 'Trading photographic blur for bold, intentional hand-drawn stretch shapes keeps fast action readable.',
    body: 'Instead of leaning on digital motion blur, try drawing a single exaggerated silhouette connecting pose A to pose B for just one frame. Your audience will feel the snap and weight instantly.'
  },
  {
    title: 'Color Scripting a Mood in Three Thumbnails',
    date: 'Sep 2026',
    readTime: '4 min read',
    excerpt: 'Before painting detailed cityscapes, block tiny 2-inch mood swatches to lock contrast and emotion.',
    body: 'In Lost Signal, every shot started as a 3-color thumbnail: warm coral for hope, deep violet for distance, and stark ink silhouettes for urgency. When the tiny swatch reads cleanly, the final frame always lands.'
  },
  {
    title: 'Animating on 1s vs. 2s for Stylized Punch',
    date: 'Jul 2026',
    readTime: '2 min read',
    excerpt: 'Mixing silky 24fps moments with crunchy 12fps accents gives indie shorts unmistakable texture.',
    body: 'Hold poses on 2s for charming tactile energy, then drop into 1s strictly on high-speed camera pans or snappy turns so the viewer feels the burst of momentum.'
  }
];

function showToast(message: string): void {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

function openModal(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(el: HTMLElement): void {
  el.classList.remove('open');
  if (el.id === 'showreel-modal') {
    reelController?.stop();
  }
  const stillOpen = document.querySelector('.modal-backdrop.open');
  if (!stillOpen) {
    document.body.style.overflow = '';
  }
}

let reelController: { start: () => void; stop: () => void } | null = null;

function setupShowreel(): void {
  const stage = document.getElementById('reel-stage');
  const fill = document.getElementById('reel-progress-fill');
  const track = document.getElementById('reel-progress-track');
  const counter = document.getElementById('reel-counter');
  const playToggle = document.getElementById('reel-play-toggle');
  const soundToggle = document.getElementById('reel-sound-toggle');
  const prevBtn = document.getElementById('reel-prev-btn');
  const nextBtn = document.getElementById('reel-next-btn');

  if (!stage || !fill || !counter || !playToggle || !soundToggle) return;

  stage.innerHTML = REEL_SLIDES.map(
    (s, idx) => `
      <div class="reel-slide ${idx === 0 ? 'active' : ''}" data-reel-idx="${idx}">
        <img src="${s.image}" alt="${s.title}" referrerpolicy="no-referrer" />
        <div class="reel-scrim"></div>
        <div class="reel-caption">
          <div>
            <div class="font-marker" style="font-size: clamp(1rem, 2.2vw, 1.45rem); color: #ffffff;">${s.title}</div>
            <div style="font-size: 0.86rem; color: #d2f81a; font-weight: 600;">${s.tag}</div>
          </div>
          <span style="font-size: 0.8rem; color: rgba(255,255,255,0.75); font-variant-numeric: tabular-nums;">24 FPS</span>
        </div>
      </div>
    `
  ).join('');

  const slides = Array.from(stage.querySelectorAll<HTMLElement>('.reel-slide'));
  let index = 0;
  let playing = true;
  let elapsed = 0;
  const slideDuration = 3200;
  let timer: number | null = null;
  let audioCtx: AudioContext | null = null;
  let audioOn = false;
  let beatTimer: number | null = null;

  const stopBeat = () => {
    if (beatTimer !== null) {
      window.clearInterval(beatTimer);
      beatTimer = null;
    }
  };

  const playNote = (freq: number, dur: number) => {
    if (!audioCtx || !audioOn) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  };

  const startBeat = () => {
    stopBeat();
    if (!audioOn) return;
    if (!audioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtx = new Ctx();
    }
    const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63];
    let step = 0;
    beatTimer = window.setInterval(() => {
      if (!playing) return;
      playNote(notes[step % notes.length], 0.28);
      step += 1;
    }, 420);
  };

  const renderSlide = () => {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    counter.textContent = `0${index + 1} / 0${slides.length}`;
  };

  const tick = () => {
    if (!playing) return;
    elapsed += 80;
    const total = slides.length * slideDuration;
    if (elapsed >= slideDuration) {
      elapsed = 0;
      index = (index + 1) % slides.length;
      renderSlide();
    }
    const progress = ((index * slideDuration + elapsed) / total) * 100;
    fill.style.width = `${Math.min(100, progress)}%`;
    track?.setAttribute('aria-valuenow', String(Math.round(progress)));
  };

  const start = () => {
    playing = true;
    playToggle.textContent = 'Pause';
    renderSlide();
    if (timer !== null) window.clearInterval(timer);
    timer = window.setInterval(tick, 80);
    if (audioOn) startBeat();
  };

  const stop = () => {
    playing = false;
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    stopBeat();
  };

  playToggle.addEventListener('click', () => {
    if (playing) {
      stop();
      playToggle.textContent = 'Play';
    } else {
      start();
    }
  });

  soundToggle.addEventListener('click', () => {
    audioOn = !audioOn;
    soundToggle.textContent = audioOn ? 'Audio: On' : 'Audio: Off';
    soundToggle.classList.toggle('active', audioOn);
    if (audioOn) {
      startBeat();
    } else {
      stopBeat();
    }
  });

  prevBtn?.addEventListener('click', () => {
    elapsed = 0;
    index = (index - 1 + slides.length) % slides.length;
    renderSlide();
  });

  nextBtn?.addEventListener('click', () => {
    elapsed = 0;
    index = (index + 1) % slides.length;
    renderSlide();
  });

  track?.addEventListener('click', (e) => {
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    index = Math.min(slides.length - 1, Math.floor(ratio * slides.length));
    elapsed = 0;
    renderSlide();
    fill.style.width = `${ratio * 100}%`;
  });

  reelController = { start, stop };
}

function openProjectCaseStudy(projectId: string): void {
  const idx = PROJECTS.findIndex((p) => p.id === projectId);
  if (idx < 0) return;
  const project = PROJECTS[idx];
  const body = document.getElementById('project-modal-body');
  if (!body) return;

  body.innerHTML = `
    <div style="display: grid; gap: 20px;">
      <div style="padding-right: 48px;">
        <div style="font-size: 0.85rem; color: var(--lime); font-weight: 600; margin-bottom: 4px;">
          ${project.category} · ${project.year}
        </div>
        <h3 id="proj-modal-title" class="section-heading" style="font-size: clamp(1.7rem, 3vw, 2.3rem);">${project.title}</h3>
      </div>

      <div style="position: relative; border-radius: 18px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); background: #0d0f15;">
        <img
          id="case-study-img"
          src="${project.image}"
          alt="${project.title} frame artwork"
          referrerpolicy="no-referrer"
          style="width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; transition: filter 260ms ease;"
        />
        <button
          type="button"
          id="ink-toggle-btn"
          class="filter-tab"
          style="position: absolute; right: 14px; bottom: 14px; background: rgba(11,12,16,0.82); backdrop-filter: blur(8px);"
        >
          View Ink Sketch
        </button>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 14px; padding: 14px 18px; border-radius: 14px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);">
        <div>
          <div style="font-size: 0.78rem; color: var(--text-dim);">Duration</div>
          <div style="font-weight: 600; font-variant-numeric: tabular-nums;">${project.duration}</div>
        </div>
        <div>
          <div style="font-size: 0.78rem; color: var(--text-dim);">Frame Rate</div>
          <div style="font-weight: 600;">${project.fps}</div>
        </div>
        <div style="grid-column: span 2;">
          <div style="font-size: 0.78rem; color: var(--text-dim);">Tools</div>
          <div style="font-weight: 600;">${project.tools}</div>
        </div>
      </div>

      <div style="display: grid; gap: 10px; color: var(--text-muted); line-height: 1.7;">
        <p style="margin: 0; color: #eceff7;">${project.summary}</p>
        <p style="margin: 0;">${project.breakdown}</p>
      </div>

      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 16px;">
        <button type="button" class="filter-tab" id="case-prev-btn">Previous Project</button>
        <button type="button" class="filter-tab" id="case-next-btn">Next Project</button>
      </div>
    </div>
  `;

  const img = document.getElementById('case-study-img');
  const inkToggle = document.getElementById('ink-toggle-btn');
  let inkMode = false;
  inkToggle?.addEventListener('click', () => {
    inkMode = !inkMode;
    if (img) {
      img.style.filter = inkMode ? 'grayscale(1) contrast(1.9) brightness(1.05)' : 'none';
    }
    inkToggle.textContent = inkMode ? 'View Final Color' : 'View Ink Sketch';
    inkToggle.classList.toggle('active', inkMode);
  });

  document.getElementById('case-prev-btn')?.addEventListener('click', () => {
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    openProjectCaseStudy(prev.id);
  });
  document.getElementById('case-next-btn')?.addEventListener('click', () => {
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    openProjectCaseStudy(next.id);
  });

  openModal('project-modal');
}

function setupAllProjectsModal(): void {
  const grid = document.getElementById('all-projects-grid');
  const filters = document.getElementById('project-filters');
  if (!grid || !filters) return;

  const render = (cat: string) => {
    const list = cat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
    grid.innerHTML = list
      .map(
        (p) => `
        <button type="button" class="project-card" data-gallery-id="${p.id}">
          <div class="project-thumb">
            <img src="${p.image}" alt="${p.title}" referrerpolicy="no-referrer" />
          </div>
          <div class="project-meta">
            <div>
              <h4 class="project-title">${p.title}</h4>
              <p class="project-cat">${p.category} · ${p.year}</p>
            </div>
            <span class="project-arrow" aria-hidden="true">↗</span>
          </div>
        </button>
      `
      )
      .join('');

    grid.querySelectorAll<HTMLElement>('[data-gallery-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const allModal = document.getElementById('all-projects-modal');
        if (allModal) closeModal(allModal);
        const id = btn.dataset.galleryId;
        if (id) openProjectCaseStudy(id);
      });
    });
  };

  render('all');

  filters.querySelectorAll<HTMLButtonElement>('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      filters.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      render(tab.dataset.filter || 'all');
    });
  });
}

function setupBlogModal(): void {
  const container = document.getElementById('blog-list');
  if (!container) return;

  container.innerHTML = BLOG_POSTS.map(
    (post) => `
      <article style="padding: 20px; border-radius: 18px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);">
        <div style="font-size: 0.82rem; color: var(--lime); font-weight: 600; margin-bottom: 6px;">
          ${post.date} · ${post.readTime}
        </div>
        <h4 style="margin: 0 0 8px; font-size: 1.15rem; font-weight: 700; color: #fff;">${post.title}</h4>
        <p style="margin: 0 0 10px; color: #dce0ed; font-size: 0.94rem; line-height: 1.6;">${post.excerpt}</p>
        <p style="margin: 0; color: var(--text-muted); font-size: 0.9rem; line-height: 1.65;">${post.body}</p>
      </article>
    `
  ).join('');
}

export function initPortfolio(): void {
  const header = document.getElementById('site-header');
  window.addEventListener(
    'scroll',
    () => {
      header?.classList.toggle('scrolled', window.scrollY > 28);
    },
    { passive: true }
  );

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Hero subtle parallax + frosted glass spotlight tracking with pointer
  const parallaxTarget = document.querySelector<HTMLElement>('[data-parallax]');
  if (window.matchMedia('(pointer: fine)').matches) {
    if (parallaxTarget) {
      window.addEventListener(
        'mousemove',
        (e) => {
          const dx = (e.clientX / window.innerWidth - 0.5) * 18;
          const dy = (e.clientY / window.innerHeight - 0.5) * 12;
          parallaxTarget.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        },
        { passive: true }
      );
    }

    document.querySelectorAll<HTMLElement>('.section-card').forEach((card) => {
      card.addEventListener(
        'pointermove',
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(0)}px`);
          card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(0)}px`);
        },
        { passive: true }
      );
    });
  }

  // Scroll down cue
  document.getElementById('scroll-down-btn')?.addEventListener('click', () => {
    document.getElementById('showreel')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Setup modals
  setupShowreel();
  setupAllProjectsModal();
  setupBlogModal();

  // Open modal triggers
  document.querySelectorAll<HTMLElement>('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.dataset.openModal;
      if (!targetId) return;
      openModal(targetId);
      if (targetId === 'showreel-modal') {
        reelController?.start();
      }
    });
  });

  // Close modal triggers & backdrop click
  document.querySelectorAll<HTMLElement>('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop);
      }
    });
    backdrop.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(backdrop));
    });
  });

  // Escape closes modals & drawer
  const drawer = document.getElementById('nav-drawer');
  const menuToggle = document.getElementById('menu-toggle');
  const setDrawer = (open: boolean) => {
    if (!drawer || !menuToggle) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuToggle?.addEventListener('click', () => setDrawer(true));
  document.getElementById('drawer-close')?.addEventListener('click', () => setDrawer(false));
  drawer?.querySelectorAll('[data-drawer-close]').forEach((el) => {
    el.addEventListener('click', () => setDrawer(false));
  });
  drawer?.querySelectorAll<HTMLElement>('[data-drawer-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setDrawer(false);
      const id = btn.dataset.drawerModal;
      if (id) {
        openModal(id);
        if (id === 'showreel-modal') reelController?.start();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawer?.classList.contains('open')) {
        setDrawer(false);
      }
      document.querySelectorAll<HTMLElement>('.modal-backdrop.open').forEach((m) => closeModal(m));
    }
  });

  // Project card clicks
  document.querySelectorAll<HTMLElement>('[data-project-id]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.projectId;
      if (id) openProjectCaseStudy(id);
    });
  });

  // Interactive skills strip
  const strip = document.getElementById('skill-detail-strip');
  const sTitle = document.getElementById('skill-detail-title');
  const sDesc = document.getElementById('skill-detail-desc');
  const sExp = document.getElementById('skill-detail-exp');
  document.querySelectorAll<HTMLElement>('[data-skill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.skill || '';
      const info = SKILLS[key];
      if (!info || !strip || !sTitle || !sDesc || !sExp) return;
      document.querySelectorAll('.skill-item').forEach((s) => s.classList.remove('selected'));
      btn.classList.add('selected');
      sTitle.textContent = info.title;
      sDesc.textContent = info.desc;
      sExp.textContent = info.exp;
      strip.classList.remove('hidden');
    });
  });

  // Copy email button
  document.getElementById('copy-email-btn')?.addEventListener('click', () => {
    const email = 'hello@dikshant.com';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    showToast('Copied hello@dikshant.com');
  });

  // Social icon feedback
  document.querySelectorAll<HTMLElement>('[data-social]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const name = link.dataset.social || 'Social';
      showToast(`Opening Dikshant on ${name}`);
    });
  });

  // Contact form submit
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const modal = document.getElementById('contact-modal');
    form.reset();
    if (modal) closeModal(modal);
    showToast('Thanks! Your message was received.');
  });
}
