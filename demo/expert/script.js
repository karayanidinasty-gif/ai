(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Holographic 3D Sheen on Central Collectible Pass
     ------------------------------------------------------------------------ */
  const passCard = document.getElementById('passCard');
  const passHolo = document.getElementById('passHolo');
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (passCard && hasFinePointer) {
    passCard.addEventListener('mousemove', (e) => {
      const rect = passCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * 10;
      const rotX = (0.5 - y) * 10;
      passCard.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      if (passHolo) {
        passHolo.style.setProperty('--hx', `${(x * 100).toFixed(1)}%`);
        passHolo.style.setProperty('--hy', `${(y * 100).toFixed(1)}%`);
      }
    });

    passCard.addEventListener('mouseleave', () => {
      passCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ------------------------------------------------------------------------
     2. Draggable Stickers & Draggable Mini-Windows
     ------------------------------------------------------------------------ */
  let topZ = 50;

  const makeDraggable = (el, handleEl) => {
    const target = handleEl || el;
    let isDragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    target.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.dot-close')) return;
      isDragging = true;
      moved = false;
      topZ += 1;
      el.style.zIndex = String(topZ);

      const rect = el.getBoundingClientRect();
      el.style.left = `${rect.left}px`;
      el.style.top = `${rect.top}px`;
      el.style.transform = el.classList.contains('sticker')
        ? `rotate(${getComputedStyle(el).getPropertyValue('--rot') || '0deg'}) scale(1.04)`
        : 'none';

      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      target.setPointerCapture?.(e.pointerId);
    });

    target.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      el.style.left = `${origLeft + dx}px`;
      el.style.top = `${origTop + dy}px`;
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      if (el.classList.contains('sticker')) {
        el.style.transform = `rotate(${getComputedStyle(el).getPropertyValue('--rot') || '0deg'})`;
      }
      el.dataset.justDragged = moved ? 'true' : 'false';
    };

    target.addEventListener('pointerup', endDrag);
    target.addEventListener('pointercancel', endDrag);
  };

  const stickers = document.querySelectorAll('.draggable');
  stickers.forEach((st) => makeDraggable(st));

  const miniWindows = document.querySelectorAll('.mini-window');
  miniWindows.forEach((win) => {
    const handle = win.querySelector('[data-drag-handle]');
    if (handle) makeDraggable(win, handle);
  });

  /* Reset stickers back to neat spots */
  const resetDeskBtn = document.getElementById('resetDeskBtn');
  resetDeskBtn?.addEventListener('click', () => {
    stickers.forEach((st) => {
      st.style.left = st.dataset.defaultX || '';
      st.style.top = st.dataset.defaultY || '';
    });
    showToast('Стикеры на месте');
  });

  /* Playful Heart Counter Sticker */
  const heartSticker = document.getElementById('heartSticker');
  const heartCount = document.getElementById('heartCount');
  let hearts = 128;

  heartSticker?.addEventListener('click', () => {
    if (heartSticker.dataset.justDragged === 'true') return;
    hearts += 1;
    if (heartCount) heartCount.textContent = String(hearts);
  });

  /* ------------------------------------------------------------------------
     3. Open / Close Floating Mini-Windows
     ------------------------------------------------------------------------ */
  const openWindow = (id) => {
    const win = document.getElementById(id);
    if (!win) return;
    miniWindows.forEach((other) => {
      if (other !== win) other.hidden = true;
    });
    topZ += 2;
    win.style.zIndex = String(topZ);
    win.style.left = '50%';
    win.style.top = '50%';
    win.style.transform = 'translate(-50%, -50%)';
    win.hidden = false;
  };

  document.querySelectorAll('[data-open-win]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openWindow(btn.getAttribute('data-open-win'));
    });
  });

  document.querySelectorAll('[data-close-win]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const win = btn.closest('.mini-window');
      if (win) win.hidden = true;
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      miniWindows.forEach((w) => (w.hidden = true));
    }
  });

  /* ------------------------------------------------------------------------
     4. Copy Contacts & Demo Form
     ------------------------------------------------------------------------ */
  const popToast = document.getElementById('popToast');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!popToast) return;
    popToast.textContent = msg;
    popToast.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => popToast.classList.remove('is-visible'), 2100);
  };

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(val).then(() => showToast(`Скопировано: ${val}`)).catch(() => showToast(val));
      } else {
        showToast(val);
      }
    });
  });

  const deskForm = document.getElementById('deskForm');
  const dfStatus = document.getElementById('dfStatus');

  deskForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('dfName')?.value.trim() || '';
    const contact = document.getElementById('dfContact')?.value.trim() || '';
    if (name.length < 2 || contact.length < 3) {
      if (dfStatus) dfStatus.textContent = 'Укажите имя и контакт для ответа.';
      return;
    }
    if (dfStatus) {
      dfStatus.textContent = `${name}, сообщение принято! В реальной визитке оно сразу уходит в Telegram и Yandex Cloud.`;
    }
    deskForm.reset();
  });
})();
