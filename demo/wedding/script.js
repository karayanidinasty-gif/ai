(() => {
  'use strict';

  const html = document.documentElement;
  const body = document.body;

  /* ------------------------------------------------------------------------
     1. Book Cover Opening Reveal
     ------------------------------------------------------------------------ */
  const bookCover = document.getElementById('bookCover');
  const openInviteBtn = document.getElementById('openInviteBtn');

  const openBook = () => {
    if (!bookCover || bookCover.classList.contains('is-opened')) return;
    bookCover.classList.add('is-opened');
    body.classList.remove('is-locked');
    window.setTimeout(() => {
      body.classList.add('is-revealed');
    }, 260);
    window.setTimeout(() => {
      bookCover.style.display = 'none';
    }, 1100);
  };

  openInviteBtn?.addEventListener('click', openBook);

  /* ------------------------------------------------------------------------
     2. Editorial Gallery Caption Tag + Subtle Ink Ripple on Click (Desktop)
     ------------------------------------------------------------------------ */
  const edCursor = document.getElementById('edCursor');
  const edCursorText = document.getElementById('edCursorText');
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (hasFinePointer && edCursor) {
    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
    });

    const tickCursor = () => {
      cx += (mx - cx) * 0.26;
      cy += (my - cy) * 0.26;
      edCursor.style.left = `${cx}px`;
      edCursor.style.top = `${cy}px`;
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);

    const formatEditorialTag = (raw) => {
      const s = String(raw || '').trim().toLowerCase();
      return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
    };

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (edCursorText) edCursorText.textContent = formatEditorialTag(el.getAttribute('data-cursor'));
        edCursor.classList.add('is-expanded');
      });
      el.addEventListener('mouseleave', () => {
        edCursor.classList.remove('is-expanded');
      });
    });

    window.addEventListener('click', (e) => {
      const ripple = document.createElement('span');
      ripple.className = 'ink-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 700);
    });
  }

  /* ------------------------------------------------------------------------
     3. Mood Switcher: ЦЕРЕМОНИЯ (Day) <-> АФТЕРПАТИ (Night)
     ------------------------------------------------------------------------ */
  const moodToggleBtn = document.getElementById('moodToggleBtn');
  const moodLabel = document.getElementById('moodLabel');

  moodToggleBtn?.addEventListener('click', () => {
    const current = html.getAttribute('data-mood') || 'day';
    const next = current === 'day' ? 'night' : 'day';
    html.setAttribute('data-mood', next);
    if (moodLabel) moodLabel.textContent = next === 'day' ? 'ЦЕРЕМОНИЯ' : 'АФТЕРПАТИ';
  });

  /* ------------------------------------------------------------------------
     4. Live Countdown to Next September 19
     ------------------------------------------------------------------------ */
  const countdownEl = document.getElementById('countdownInline');
  const getTargetDate = () => {
    const now = new Date();
    const target = new Date(now.getFullYear(), 8, 19, 16, 0, 0);
    if (target <= now) target.setFullYear(now.getFullYear() + 1);
    return target;
  };
  const targetDate = getTargetDate();

  const updateCountdown = () => {
    if (!countdownEl) return;
    const diff = Math.max(0, targetDate.getTime() - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    countdownEl.textContent = `ДО ВСТРЕЧИ: ${days} ДН · ${String(hours).padStart(2, '0')} Ч · ${String(mins).padStart(2, '0')} МИН`;
  };
  updateCountdown();
  window.setInterval(updateCountdown, 30000);

  /* ------------------------------------------------------------------------
     5. Shuffling Archival Film Photo Stack
     ------------------------------------------------------------------------ */
  const photoStack = document.getElementById('photoStack');
  const shuffleTriggerBtn = document.getElementById('shuffleTriggerBtn');
  const cardIndexLabel = document.getElementById('cardIndexLabel');
  const filmCards = Array.from(document.querySelectorAll('.film-card'));
  let topCardIndex = 0;

  const updateStackPositions = () => {
    const total = filmCards.length;
    filmCards.forEach((card, i) => {
      const pos = (i - topCardIndex + total) % total;
      card.setAttribute('data-pos', String(pos));
    });
    if (cardIndexLabel) cardIndexLabel.textContent = String(topCardIndex + 1);
  };

  const nextFilmCard = () => {
    topCardIndex = (topCardIndex + 1) % filmCards.length;
    updateStackPositions();
  };

  updateStackPositions();
  photoStack?.addEventListener('click', nextFilmCard);
  photoStack?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      nextFilmCard();
    }
  });
  shuffleTriggerBtn?.addEventListener('click', nextFilmCard);

  /* ------------------------------------------------------------------------
     6. Musical Web Audio Vinyl Synthesizer (3 Distinct Melodic Loops!)
     ------------------------------------------------------------------------ */
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const soundLabel = document.getElementById('soundLabel');
  const miniVinyl = document.getElementById('miniVinyl');
  const eqBars = document.getElementById('eqBars');
  const trackRows = document.querySelectorAll('.track-row');
  const soundtrackHint = document.getElementById('soundtrackHint');

  const TRACKS = [
    {
      name: 'Тёплый джаз · Электропиано',
      stepMs: 420,
      wave: 'triangle',
      chords: [
        [220.0, 277.18, 329.63, 415.3],
        [185.0, 220.0, 277.18, 329.63],
        [246.94, 293.66, 369.99, 440.0],
        [164.81, 207.65, 293.66, 369.99],
      ],
      melody: [554.37, 659.25, 493.88, 440.0, 369.99, 440.0, 493.88, 659.25],
      hasPulse: false,
    },
    {
      name: 'Французский соул · Медленный вальс',
      stepMs: 520,
      wave: 'sine',
      chords: [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [293.66, 349.23, 440.0, 523.25],
        [196.0, 246.94, 349.23, 440.0],
      ],
      melody: [659.25, 587.33, 523.25, 493.88, 523.25, 587.33, 659.25, 783.99],
      hasPulse: false,
    },
    {
      name: 'Ночной винил · Диско-грув 108 BPM',
      stepMs: 275,
      wave: 'sawtooth',
      chords: [
        [174.61, 207.65, 261.63, 311.13],
        [138.59, 174.61, 207.65, 261.63],
        [233.08, 277.18, 349.23, 415.3],
        [130.81, 196.0, 233.08, 293.66],
      ],
      melody: [415.3, 523.25, 466.16, 415.3, 349.23, 415.3, 466.16, 622.25],
      hasPulse: true,
    },
  ];

  let audioCtx = null;
  let loopTimer = null;
  let stepCounter = 0;
  let isPlaying = false;
  let activeTrackIdx = 0;

  const playNote = (freq, durationSec, volume, waveType, delaySec = 0) => {
    if (!audioCtx) return;
    const now = audioCtx.currentTime + delaySec;
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = waveType;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(waveType === 'sawtooth' ? 950 : 1800, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.04);
  };

  const playSoftKick = () => {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  };

  const stopAmbient = () => {
    if (loopTimer) {
      window.clearInterval(loopTimer);
      loopTimer = null;
    }
    isPlaying = false;
    miniVinyl?.classList.remove('is-spinning');
    eqBars?.classList.remove('is-playing');
    if (soundLabel) soundLabel.textContent = 'ВИНИЛ: ВЫКЛ';
    soundToggleBtn?.setAttribute('aria-pressed', 'false');
  };

  const playAmbient = (idx) => {
    stopAmbient();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    activeTrackIdx = idx;
    stepCounter = 0;
    const track = TRACKS[idx] || TRACKS[0];

    const triggerStep = () => {
      const chordIdx = Math.floor(stepCounter / 4) % track.chords.length;
      const chord = track.chords[chordIdx];
      const beatInBar = stepCounter % 4;

      // Play warm arpeggiated chord on beat 0, or bass groove on track 3
      if (beatInBar === 0) {
        chord.forEach((f, i) => {
          playNote(f, (track.stepMs * 3.6) / 1000, track.wave === 'sawtooth' ? 0.022 : 0.032, track.wave, i * 0.055);
        });
      } else if (track.hasPulse && beatInBar === 2) {
        playNote(chord[0] / 2, 0.35, 0.045, 'triangle', 0);
      }

      // Soft melodic note
      if (beatInBar === 1 || beatInBar === 3) {
        const melFreq = track.melody[stepCounter % track.melody.length];
        playNote(melFreq, 0.75, 0.026, 'sine', 0);
      }

      // Subtle disco kick on Track B1
      if (track.hasPulse && (beatInBar === 0 || beatInBar === 2)) {
        playSoftKick();
      }

      stepCounter += 1;
    };

    triggerStep();
    loopTimer = window.setInterval(triggerStep, track.stepMs);

    isPlaying = true;
    miniVinyl?.classList.add('is-spinning');
    eqBars?.classList.add('is-playing');
    if (soundLabel) soundLabel.textContent = 'ВИНИЛ: ИГРАЕТ';
    soundToggleBtn?.setAttribute('aria-pressed', 'true');
    if (soundtrackHint) soundtrackHint.textContent = `Сейчас играет: ${track.name}`;
  };

  soundToggleBtn?.addEventListener('click', () => {
    if (isPlaying) {
      stopAmbient();
    } else {
      playAmbient(activeTrackIdx);
    }
  });

  trackRows.forEach((row) => {
    row.addEventListener('click', () => {
      const idx = Number(row.getAttribute('data-track') || '0');
      trackRows.forEach((r) => r.classList.toggle('is-active', r === row));
      if (isPlaying && activeTrackIdx === idx) {
        stopAmbient();
      } else {
        playAmbient(idx);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Editorial Timeline Accordion
     ------------------------------------------------------------------------ */
  const timelineRows = document.querySelectorAll('.timeline-row');
  timelineRows.forEach((row) => {
    const trigger = row.querySelector('.timeline-trigger');
    trigger?.addEventListener('click', () => {
      const willOpen = !row.classList.contains('is-open');
      timelineRows.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.timeline-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        row.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Dress-Code Tactile Swatches
     ------------------------------------------------------------------------ */
  const SWATCHES = {
    obsidian: {
      color: '#161514',
      title: 'Обсидиан и графит',
      desc: 'Беспроигрышная база: чёрный костюм свободного кроя, шёлковое платье в пол или минималистичный смокинг.',
    },
    milk: {
      color: '#EDE6DA',
      title: 'Молочный шёлк и экрю',
      desc: 'Тёплый светлый тон — отлично смотрится в мужских рубашках, льняных пиджаках и аксессуарах (белый оставим невесте).',
    },
    wine: {
      color: '#6B1D24',
      title: 'Винный бархат и бордо',
      desc: 'Главный акцент вечера: глубокое вечернее платье, шёлковый платок или галстук оттенка выдержанного вина.',
    },
    stone: {
      color: '#9A8F80',
      title: 'Тёплый камень и тауп',
      desc: 'Спокойные природные оттенки, которые красиво сочетаются с архитектурой виллы и закатным светом.',
    },
    olive: {
      color: '#43483A',
      title: 'Глубокая олива',
      desc: 'Сдержанный осенний акцент: костюм из тонкой шерсти или лаконичное платье из сатина.',
    },
  };

  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const swatchDot = document.getElementById('swatchDot');
  const swatchTitle = document.getElementById('swatchTitle');
  const swatchDesc = document.getElementById('swatchDesc');

  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-swatch');
      const data = SWATCHES[key];
      if (!data) return;
      swatchBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (swatchDot) swatchDot.style.backgroundColor = data.color;
      if (swatchTitle) swatchTitle.textContent = data.title;
      if (swatchDesc) swatchDesc.textContent = data.desc;
    });
  });

  /* ------------------------------------------------------------------------
     9. Fill-in-the-Blanks Postcard Confirmation + Animated Stamp
     ------------------------------------------------------------------------ */
  const postcardForm = document.getElementById('postcardForm');
  const postcardStamp = document.getElementById('postcardStamp');
  const postcardConfirmed = document.getElementById('postcardConfirmed');
  const confirmedTitle = document.getElementById('confirmedTitle');
  const confirmedSub = document.getElementById('confirmedSub');
  const postcardError = document.getElementById('postcardError');
  const guestsCounter = document.getElementById('guestsCounter');
  const resetPostcardBtn = document.getElementById('resetPostcardBtn');

  let confirmedGuests = 34;

  postcardForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName')?.value.trim() || '';
    const attendance = document.getElementById('guestAttendance')?.value || '';
    const drink = document.getElementById('guestDrink')?.value || '';
    const track = document.getElementById('guestTrack')?.value.trim() || '';
    const transfer = document.getElementById('guestTransfer')?.checked;

    if (name.length < 2) {
      if (postcardError) postcardError.textContent = 'Пожалуйста, впишите ваше имя в первую строчку открытки.';
      document.getElementById('guestName')?.focus();
      return;
    }

    if (postcardError) postcardError.textContent = '';

    if (attendance.includes('+1')) confirmedGuests += 2;
    else if (attendance.includes('приду')) confirmedGuests += 1;

    if (guestsCounter) guestsCounter.textContent = `ПОДТВЕРДИЛИ: ${confirmedGuests} ИЗ 42`;

    if (confirmedTitle) confirmedTitle.textContent = `${name}, спасибо — ваша открытка у нас!`;
    if (confirmedSub) {
      const parts = [
        `Формат: ${attendance}`,
        `Напиток: ${drink}`,
        track ? `Трек в плейлист: «${track}»` : null,
        transfer ? 'Трансфер до центра: забронирован' : null,
      ].filter(Boolean);
      confirmedSub.textContent = parts.join(' · ') + '.';
    }

    postcardForm.hidden = true;
    if (postcardConfirmed) postcardConfirmed.hidden = false;
    postcardStamp?.classList.add('is-stamped');
  });

  resetPostcardBtn?.addEventListener('click', () => {
    postcardForm?.reset();
    if (postcardForm) postcardForm.hidden = false;
    if (postcardConfirmed) postcardConfirmed.hidden = true;
    postcardStamp?.classList.remove('is-stamped');
  });

  /* ------------------------------------------------------------------------
     10. Scroll Reveal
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
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
