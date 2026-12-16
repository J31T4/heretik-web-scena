/* ============================================================
   SHŠ Heretik — Scéna · site.js
   Veškerá interakce: header, mobilní menu, reveal, lightbox.
   Vše s null-guards — stránka funguje i bez JS (progressive enhancement).
   ============================================================ */

import { runtimeStrings } from '../i18n/runtime.js';

(() => {
  'use strict';

  const strings = runtimeStrings();

  const doc = document;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const afterPaint = (callback) => requestAnimationFrame(() => requestAnimationFrame(callback));

  /* ---------- 1. Header — stav po scrollu ---------- */
  const header = doc.querySelector('.scena-header');
  if (header) {
    // Sentinel (1px) + IntersectionObserver — žádný scroll listener.
    const sentinel = doc.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = 'position:absolute;top:24px;left:0;width:1px;height:1px;pointer-events:none;';
    doc.body.prepend(sentinel);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        ([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting),
        { rootMargin: '-1px 0px 0px 0px' }
      );
      io.observe(sentinel);
    } else {
      // Fallback bez IO — jen tam, kde není k dispozici.
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }
  }

  /* ---------- 2. Mobilní menu ---------- */
  const burger = doc.getElementById('menuToggle');
  const menu = doc.getElementById('scenaMenu');

  if (burger && menu) {
    const mobileMenu = window.matchMedia('(max-width: 1160px)');

    // Prvky mimo menu, které se při otevřeném menu stanou inertní
    // (hlavní obsah, patička, logo v hlavičce). Burger ani nav zůstávají aktivní.
    const inertTargets = () => {
      const header = doc.querySelector('.scena-header');
      const main = doc.getElementById('obsah');
      const footer = doc.querySelector('.scena-footer');
      const brand = header?.querySelector('.header__brand');
      return [main, footer, brand].filter(Boolean);
    };

    const setInert = (inert) => {
      inertTargets().forEach((el) => {
        if (inert) el.setAttribute('inert', '');
        else el.removeAttribute('inert');
      });
    };

    const setMenu = (open) => {
      burger.classList.toggle('active', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? strings.menuClose : strings.menuOpen);
      menu.classList.toggle('is-open', open);
      if (open) {
        doc.body.classList.add('scroll-locked');
        setInert(true);
        afterPaint(() => burger.focus());
      } else {
        setInert(false);
        if (!doc.getElementById('lightbox')?.open) {
          doc.body.classList.remove('scroll-locked');
        }
        // Po zavření vrať focus na burger (pokud focus byl uvnitř menu)
        if (mobileMenu.matches && menu.contains(doc.activeElement)) burger.focus();
      }
      if (mobileMenu.matches) menu.setAttribute('aria-hidden', String(!open));
      else menu.removeAttribute('aria-hidden');
    };

    const syncMenu = () => {
      if (!mobileMenu.matches) {
        if (menu.classList.contains('is-open')) setMenu(false);
        else setInert(false); // po přechodu na desktop vše vyčistit
        menu.removeAttribute('aria-hidden');
      } else {
        menu.setAttribute('aria-hidden', String(!menu.classList.contains('is-open')));
      }
    };

    syncMenu();

    burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));

    // Zavření po kliku na odkaz
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

    // Escape zavře menu
    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false);
    });

    // Focus trap uvnitř menu — jen když je mobilní menu otevřené,
    // zahrnuje i burger (viditelné tlačítko pro zavření).
    const trapFocus = (e) => {
      if (e.key !== 'Tab' || !mobileMenu.matches || !menu.classList.contains('is-open')) return;
      const focusables = Array.from(
        menu.querySelectorAll('a:not([tabindex="-1"]), button:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null || el === burger);
      // Burger je mimo <nav>, ale je součástí focus cyklu.
      const order = [burger, ...focusables];
      const first = order[0];
      const last = order[order.length - 1];
      if (e.shiftKey && doc.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && doc.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    menu.addEventListener('keydown', trapFocus);
    burger.addEventListener('keydown', trapFocus);

    // Při přechodu na desktop menu zavři a zpřístupni běžnou navigaci.
    mobileMenu.addEventListener('change', syncMenu);
  }

  /* ---------- 3. Jemný parallax hero fotky ---------- */
  const heroBg = doc.querySelector('[data-hero-parallax]');
  if (heroBg && finePointer && !reduced.matches) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y < window.innerHeight * 1.5) {
            heroBg.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* ---------- 4. Plovoucí CTA (mobil) — po odscrollování hera, mimo patičku ---------- */
  const fab = doc.querySelector('.fab');
  if (fab && 'IntersectionObserver' in window) {
    const state = { pastTop: false, atFooter: false };
    const sync = () => doc.body.classList.toggle('fab-on', state.pastTop && !state.atFooter);

    const topMark = doc.createElement('div');
    topMark.setAttribute('aria-hidden', 'true');
    topMark.style.cssText = 'position:absolute;top:70vh;left:0;width:1px;height:1px;pointer-events:none;';
    doc.body.prepend(topMark);
    new IntersectionObserver(([entry]) => {
      state.pastTop = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      sync();
    }).observe(topMark);

    const footer = doc.querySelector('.scena-footer');
    if (footer) {
      new IntersectionObserver(([entry]) => {
        state.atFooter = entry.isIntersecting;
        sync();
      }).observe(footer);
    }
  }

  /* ---------- 4b. Spotlight na kartách — sleduje ukazatel (jen jemný ukazatel) ---------- */
  if (finePointer && !reduced.matches) {
    doc.querySelectorAll('.spot').forEach((card) => {
      card.addEventListener(
        'pointermove',
        (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        },
        { passive: true }
      );
    });
  }

  /* ---------- 4c. Kopírování e-mailu ---------- */
  doc.querySelectorAll('[data-copy]').forEach((btn) => {
    const status = doc.getElementById(btn.dataset.copyStatus || '');
    const label = btn.querySelector('[data-copy-label]');
    const idle = label?.textContent || '';
    let timer;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        if (label) label.textContent = strings.copied;
        if (status) status.textContent = strings.copiedStatus;
      } catch {
        if (label) label.textContent = strings.copyManual;
        if (status) status.textContent = strings.copyFailedStatus;
      }
      btn.classList.add('is-done');
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (label) label.textContent = idle;
        if (status) status.textContent = '';
        btn.classList.remove('is-done');
      }, 2400);
    });
  });

  /* ---------- 5. Lightbox galerie ---------- */
  const box = doc.getElementById('lightbox');
  const lbImg = doc.getElementById('lightboxImg');
  const lbNum = doc.getElementById('lightboxNum');
  const lbCounter = doc.getElementById('lightboxCounter');
  const lbClose = doc.getElementById('lightboxClose');
  const lbPrev = doc.getElementById('lightboxPrev');
  const lbNext = doc.getElementById('lightboxNext');

  if (box && lbImg) {
    const items = Array.from(doc.querySelectorAll('[data-lightbox]'));
    let current = 0;
    let swapToken = 0;
    const FADE_MS = 160;

    // Přepnutí fotky: při otevřeném lightboxu jemný crossfade (opacity), bez animace při reduced motion.
    const setPhoto = (src, alt) => {
      swapToken += 1;
      const token = swapToken;
      lbImg.alt = alt;
      if (!box.open || reduced.matches) {
        lbImg.classList.remove('is-swapping');
        lbImg.src = src;
        return;
      }
      lbImg.classList.add('is-swapping');
      setTimeout(() => {
        if (token !== swapToken) return;
        lbImg.src = src;
        const reveal = () => {
          if (token === swapToken) lbImg.classList.remove('is-swapping');
        };
        if (typeof lbImg.decode === 'function') lbImg.decode().then(reveal, reveal);
        else reveal();
      }, FADE_MS);
    };

    const show = (i) => {
      current = (i + items.length) % items.length;
      const item = items[current];
      // Lightbox vždy používá plnou variantu (data-full-src), ne responzivní náhled.
      setPhoto(
        item.dataset.fullSrc || item.querySelector('img')?.currentSrc || item.querySelector('img')?.src,
        item.querySelector('img')?.alt || ''
      );
      // Jen pořadové číslo a počítadlo — žádné textové popisky fotek.
      if (lbNum) lbNum.textContent = String(current + 1).padStart(2, '0');
      if (lbCounter) lbCounter.textContent = `${current + 1} / ${items.length}`;
      // Preload sousedních fotografií — plné URL z data-full-src
      for (const offset of [-1, 1]) {
        const adjacent = items[(current + offset + items.length) % items.length];
        const adjacentSrc = adjacent?.dataset.fullSrc;
        if (adjacentSrc) {
          const preload = new Image();
          preload.src = adjacentSrc;
        }
      }
    };

    const open = (i) => {
      show(i);
      doc.body.classList.add('scroll-locked');
      if (typeof box.showModal === 'function') box.showModal();
      else box.setAttribute('open', '');
      if (lbClose) afterPaint(() => lbClose.focus());
    };

    const close = () => {
      // Nativní dialog: close(); starší prohlížeče bez dialog.close()
      // zavřeme odstraněním atributu open.
      if (typeof box.close === 'function' && box.open) box.close();
      else box.removeAttribute('open');
      doc.body.classList.remove('scroll-locked');
    };

    items.forEach((item, i) => {
      item.addEventListener('click', () => open(i));
    });

    if (lbClose) lbClose.addEventListener('click', close);
    if (lbPrev) lbPrev.addEventListener('click', () => show(current - 1));
    if (lbNext) lbNext.addEventListener('click', () => show(current + 1));

    // Swipe (dotyk/pero): vodorovný posun ≥ 50 px a převážně horizontální → další/předchozí.
    // Svislé gesto se ignoruje; po swipe se potlačí následný „click“ (zavření na pozadí).
    const SWIPE_MIN_PX = 50;
    let swipeStart = null;
    let swipeHandled = false;
    box.addEventListener('pointerdown', (e) => {
      swipeHandled = false;
      swipeStart = e.pointerType === 'mouse' || e.target.closest('button')
        ? null
        : { id: e.pointerId, x: e.clientX, y: e.clientY };
    });
    box.addEventListener('pointerup', (e) => {
      if (!swipeStart || swipeStart.id !== e.pointerId) return;
      const dx = e.clientX - swipeStart.x;
      const dy = e.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      swipeHandled = true;
      show(dx < 0 ? current + 1 : current - 1);
    });
    box.addEventListener('pointercancel', () => {
      swipeStart = null;
    });

    // Kliknutí na prázdné místo (samotný dialog, ne obsah) zavře
    box.addEventListener('click', (e) => {
      if (swipeHandled) {
        swipeHandled = false;
        return;
      }
      if (e.target === box) close();
    });

    // Klávesnice: šipky (Esc a focus trap řeší nativní <dialog>)
    doc.addEventListener('keydown', (e) => {
      if (!box.open) return;
      if (e.key === 'ArrowLeft') show(current - 1);
      else if (e.key === 'ArrowRight') show(current + 1);
    });

    // Nativní dialog vrací focus tam, odkud se otevřel — jen pojistka:
    box.addEventListener('close', () => {
      if (!doc.getElementById('scenaMenu')?.classList.contains('is-open')) {
        doc.body.classList.remove('scroll-locked');
      }
    });
  }
})();
