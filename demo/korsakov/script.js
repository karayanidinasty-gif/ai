(() => {
  'use strict';

  const body = document.body;
  const html = document.documentElement;

  /* ------------------------------------------------------------------------
     1. Preloader Counter (00 -> 100) + Curtain Reveal
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preloaderCount = document.getElementById('preloaderCount');
  const preloaderBar = document.getElementById('preloaderBar');

  let loadProgress = 0;
  const finishPreloader = () => {
    if (preloader) preloader.classList.add('is-done');
    body.classList.remove('is-loading');
    window.setTimeout(() => {
      body.classList.add('is-ready');
    }, 180);
  };

  if (preloader && preloaderCount && preloaderBar) {
    const startTime = performance.now();
    const duration = 1150;

    const tickLoader = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      loadProgress = Math.round(eased * 100);
      preloaderCount.textContent = String(loadProgress).padStart(2, '0');
      preloaderBar.style.width = `${loadProgress}%`;

      if (t < 1) {
        requestAnimationFrame(tickLoader);
      } else {
        window.setTimeout(finishPreloader, 140);
      }
    };
    requestAnimationFrame(tickLoader);
  } else {
    finishPreloader();
  }

  /* ------------------------------------------------------------------------
     2. Custom Contextual Cursor & Magnetic Buttons (Desktop)
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (hasFinePointer && cursorDot && cursorRing) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const text = el.getAttribute('data-cursor') || '';
        if (cursorLabel) cursorLabel.textContent = text;
        cursorRing.classList.add('is-active');
        cursorDot.style.opacity = '0';
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('is-active');
        cursorDot.style.opacity = '1';
      });
    });

    // Magnetic Buttons
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${relX * 0.2}px, ${relY * 0.25}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Theme Switcher (Track Dark <-> Street Light)
     ------------------------------------------------------------------------ */
  const modeToggle = document.getElementById('modeToggle');
  const modeLabel = document.getElementById('modeLabel');

  if (modeToggle && modeLabel) {
    modeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme') || 'track';
      const next = current === 'track' ? 'street' : 'track';
      html.setAttribute('data-theme', next);
      modeLabel.textContent = next === 'track' ? 'ТРЕК' : 'УЛИЦА';
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Driven Engine:
        - Live Telemetry (KM/H speed + % progress)
        - Hero Portrait Parallax
        - Velocity-Sensitive Kinetic Marquee
        - Pinned Horizontal Scroll Gallery ("On Track")
     ------------------------------------------------------------------------ */
  const telemetrySpeed = document.getElementById('telemetrySpeed');
  const telemetryFill = document.getElementById('telemetryFill');
  const telemetryPct = document.getElementById('telemetryPct');
  const heroPortrait = document.getElementById('heroPortrait');
  const marqueeTrack = document.getElementById('marqueeTrack');
  const trackStickyWrap = document.getElementById('trackStickyWrap');
  const trackRail = document.getElementById('trackRail');
  const trackCounter = document.getElementById('trackCounter');
  const trackProgressFill = document.getElementById('trackProgressFill');

  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;
  let marqueeX = 0;
  let smoothSpeed = 0;

  const updateScrollMotion = () => {
    const scrollY = window.scrollY;
    const rawDelta = scrollY - lastScrollY;
    lastScrollY = scrollY;

    scrollVelocity += (rawDelta - scrollVelocity) * 0.14;
    const absVel = Math.min(140, Math.abs(scrollVelocity));

    // Telemetry Rail (simulated km/h based on scroll velocity)
    const targetKmh = Math.min(312, Math.round(absVel * 3.8));
    smoothSpeed += (targetKmh - smoothSpeed) * 0.12;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollPct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));

    if (telemetrySpeed) {
      telemetrySpeed.textContent = `${String(Math.round(smoothSpeed)).padStart(3, '0')} КМ/Ч`;
    }
    if (telemetryFill) {
      telemetryFill.style.height = `${scrollPct.toFixed(1)}%`;
    }
    if (telemetryPct) {
      telemetryPct.textContent = `${String(Math.round(scrollPct)).padStart(2, '0')}%`;
    }

    // Hero Portrait Subtle Parallax
    if (heroPortrait && scrollY < window.innerHeight * 1.4) {
      const shiftY = scrollY * 0.08;
      heroPortrait.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
    }

    // Velocity-Sensitive Kinetic Marquee
    if (marqueeTrack) {
      const halfWidth = marqueeTrack.scrollWidth / 2 || 800;
      const baseSpeed = 0.85;
      const velocityBoost = scrollVelocity * 0.18;
      marqueeX -= baseSpeed + velocityBoost;

      if (marqueeX <= -halfWidth) marqueeX += halfWidth;
      if (marqueeX > 0) marqueeX -= halfWidth;

      marqueeTrack.style.transform = `translate3d(${marqueeX.toFixed(1)}px, 0, 0)`;
    }

    // Pinned Horizontal Gallery on Desktop (>= 960px)
    if (trackStickyWrap && trackRail) {
      if (window.innerWidth >= 960) {
        const rect = trackStickyWrap.getBoundingClientRect();
        const totalScrollable = Math.max(1, trackStickyWrap.offsetHeight - window.innerHeight);
        const passed = Math.min(totalScrollable, Math.max(0, -rect.top));
        const progress = passed / totalScrollable;

        const maxTranslate = Math.max(0, trackRail.scrollWidth - window.innerWidth + 88);
        const tx = -progress * maxTranslate;
        trackRail.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;

        const stageIndex = Math.min(4, Math.max(1, Math.floor(progress * 3.99) + 1));
        if (trackCounter) trackCounter.textContent = `0${stageIndex} / 04`;
        if (trackProgressFill) trackProgressFill.style.width = `${Math.max(8, progress * 100).toFixed(1)}%`;
      } else {
        trackRail.style.transform = 'none';
      }
    }

    requestAnimationFrame(updateScrollMotion);
  };
  requestAnimationFrame(updateScrollMotion);

  /* ------------------------------------------------------------------------
     5. Interactive Helmet Archive + 3D Cursor Tilt
     ------------------------------------------------------------------------ */
  const HELMET_DATA = {
    volt: {
      code: 'ED // 07-VLT',
      weight: '1 180 Г · КАРБОН',
      stageTag: 'ОСНОВНАЯ ЛИВРЕЯ СЕЗОНА 2026',
      title: 'КАРБОН ВОЛЬТ 07',
      desc: 'Матовый кованый карбон с фирменными кислотно-лаймовыми полосами и тёмным иридиевым визором. Минимальное сопротивление на скорости свыше 300 км/ч.',
      material: 'Кованый карбон 12K',
      visor: 'Тёмный иридий · Антиблик',
      edition: '2 боевых экземпляра',
      glow: 'radial-gradient(circle at 50% 45%, rgba(210, 255, 0, 0.30), transparent 62%)',
      filter: 'hue-rotate(0deg) saturate(1.05) brightness(1)',
    },
    night: {
      code: 'ED // 07-NGT',
      weight: '1 165 Г · СТЕЛС',
      stageTag: 'НОЧНОЙ ФИНАЛ · ОКТЯБРЬ 2026',
      title: 'НОЧНОЙ АСФАЛЬТ',
      desc: 'Ультраматовое графитовое покрытие, поглощающее свет прожекторов, и прозрачный антифог-визор с тонкими светоотражающими контурами.',
      material: 'Карбон + кевларовое плетение',
      visor: 'Ночной прозрачный · Антифог',
      edition: '1 экземпляр · Финал сезона',
      glow: 'radial-gradient(circle at 50% 45%, rgba(120, 160, 255, 0.25), transparent 62%)',
      filter: 'hue-rotate(155deg) saturate(0.75) brightness(0.92)',
    },
    ice: {
      code: 'ED // 07-ICE',
      weight: '1 190 Г · ЗИМНИЙ ДРИФТ',
      stageTag: 'СПЕЦСЕРИЯ · ИГОРА ДРАЙВ',
      title: 'БЕЛЫЙ ЛЁД 07',
      desc: 'Холодный металлизированный оттенок с высококонтрастной геометрией и двойным подогреваемым стеклом для зимних заездов.',
      material: 'Многослойный композит FIA 8860',
      visor: 'Зеркальное серебро · Двойное стекло',
      edition: '3 коллекционных экземпляра',
      glow: 'radial-gradient(circle at 50% 45%, rgba(235, 245, 255, 0.32), transparent 62%)',
      filter: 'saturate(0.18) brightness(1.16) contrast(1.06)',
    },
  };

  const helmetTabs = document.querySelectorAll('.helmet-tab');
  const helmetPedestal = document.getElementById('helmetPedestal');
  const helmetGlow = document.getElementById('helmetGlow');
  const helmetImg = document.getElementById('helmetImg');
  const helmetCode = document.getElementById('helmetCode');
  const helmetWeight = document.getElementById('helmetWeight');
  const helmetStageTag = document.getElementById('helmetStageTag');
  const helmetTitle = document.getElementById('helmetTitle');
  const helmetDesc = document.getElementById('helmetDesc');
  const specMaterial = document.getElementById('specMaterial');
  const specVisor = document.getElementById('specVisor');
  const specEdition = document.getElementById('specEdition');

  helmetTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-helmet');
      const data = HELMET_DATA[key];
      if (!data) return;

      helmetTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (helmetCode) helmetCode.textContent = data.code;
      if (helmetWeight) helmetWeight.textContent = data.weight;
      if (helmetStageTag) helmetStageTag.textContent = data.stageTag;
      if (helmetTitle) helmetTitle.textContent = data.title;
      if (helmetDesc) helmetDesc.textContent = data.desc;
      if (specMaterial) specMaterial.textContent = data.material;
      if (specVisor) specVisor.textContent = data.visor;
      if (specEdition) specEdition.textContent = data.edition;
      if (helmetGlow) helmetGlow.style.background = data.glow;
      if (helmetImg) {
        helmetImg.style.filter = data.filter;
        helmetImg.style.transform = 'scale(1.05)';
        window.setTimeout(() => {
          helmetImg.style.transform = 'scale(1)';
        }, 260);
      }
    });
  });

  if (helmetPedestal && hasFinePointer) {
    helmetPedestal.addEventListener('mousemove', (e) => {
      const rect = helmetPedestal.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      helmetPedestal.style.transform = `perspective(900px) rotateY(${(nx * 14).toFixed(2)}deg) rotateX(${(-ny * 14).toFixed(2)}deg)`;
    });
    helmetPedestal.addEventListener('mouseleave', () => {
      helmetPedestal.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ------------------------------------------------------------------------
     6. Capsule Size Selector & Slide-Out Pre-order Drawer
     ------------------------------------------------------------------------ */
  const sizeBtns = document.querySelectorAll('.size-btn');
  const addToCartBtn = document.getElementById('addToCartBtn');
  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const drawerBody = document.getElementById('drawerBody');
  const drawerTotal = document.getElementById('drawerTotal');
  const cartCount = document.getElementById('cartCount');
  const checkoutDemoBtn = document.getElementById('checkoutDemoBtn');
  const drawerNote = document.getElementById('drawerNote');

  let selectedSize = 'M';
  const cartItems = [];

  sizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSize = btn.getAttribute('data-size') || 'M';
      sizeBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
    });
  });

  const renderCart = () => {
    if (cartCount) cartCount.textContent = String(cartItems.length);
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    if (drawerTotal) drawerTotal.textContent = `${total.toLocaleString('ru-RU')} ₽`;

    if (!drawerBody) return;
    if (!cartItems.length) {
      drawerBody.innerHTML =
        '<p class="drawer-empty">Пока пусто. Выберите размер худи в разделе «Капсула 07» и добавьте в предзаказ.</p>';
      return;
    }

    drawerBody.innerHTML = cartItems
      .map(
        (item, idx) => `
          <div class="cart-item">
            <div>
              <div class="cart-item-title">${item.title}</div>
              <div class="cart-item-meta">РАЗМЕР: ${item.size} · ${item.price.toLocaleString('ru-RU')} ₽</div>
            </div>
            <button type="button" class="cart-item-remove" data-remove-idx="${idx}">Убрать</button>
          </div>
        `
      )
      .join('');

    drawerBody.querySelectorAll('[data-remove-idx]').forEach((rmBtn) => {
      rmBtn.addEventListener('click', () => {
        const idx = Number(rmBtn.getAttribute('data-remove-idx'));
        cartItems.splice(idx, 1);
        renderCart();
      });
    });
  };

  const setDrawer = (open) => {
    if (!cartDrawer) return;
    cartDrawer.classList.toggle('is-open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
  };

  addToCartBtn?.addEventListener('click', () => {
    cartItems.push({
      title: 'ХУДИ «АСФАЛЬТ 07»',
      size: selectedSize,
      price: 12900,
    });
    if (drawerNote) drawerNote.textContent = 'Демо-режим: реальная оплата не списывается.';
    renderCart();
    setDrawer(true);
  });

  openCartBtn?.addEventListener('click', () => setDrawer(true));
  closeCartBtn?.addEventListener('click', () => setDrawer(false));
  cartDrawer?.addEventListener('click', (e) => {
    if (e.target === cartDrawer) setDrawer(false);
  });

  checkoutDemoBtn?.addEventListener('click', () => {
    if (!cartItems.length) {
      if (drawerNote) drawerNote.textContent = 'Сначала добавьте вещь из «Капсулы 07».';
      return;
    }
    cartItems.length = 0;
    renderCart();
    if (drawerNote) {
      drawerNote.textContent = 'Готово! В реальном проекте здесь заявка уходит в Yandex Cloud и Telegram.';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setDrawer(false);
  });

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
