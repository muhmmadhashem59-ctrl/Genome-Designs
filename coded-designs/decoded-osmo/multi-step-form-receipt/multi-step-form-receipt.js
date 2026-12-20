/* Multi-Step Form Receipt (multi-step-form-receipt) — Decoded from references/osmo/osmo-multi-step-form-receipt-1440x900.mp4 */
'use strict';
(function (global) {
  function initMultiStepFormReceipt(root) {
    const scope = root || document;
    const sec = scope.querySelector('[data-anm-form-receipt]');
    if (!sec) return null;
    const steps = Array.from(sec.querySelectorAll('.mfr_step'));
    const stepBadge = sec.querySelector('[data-anm-mfr-step]');
    let cur = 0;

    function sync() {
      const nameVal = sec.querySelector('input[data-field="name"]')?.value || '—';
      const emailVal = sec.querySelector('input[data-field="email"]')?.value || '—';
      sec.querySelectorAll('[data-echo-name]').forEach((e) => { e.textContent = nameVal; });
      sec.querySelector('[data-out="name"]').textContent = nameVal;
      sec.querySelector('[data-out="email"]').textContent = emailVal;
      const proj = sec.querySelector('[data-single="project"] .is-selected')?.dataset.val || '—';
      const budg = sec.querySelector('[data-single="budget"] .is-selected')?.dataset.val || '—';
      const serv = Array.from(sec.querySelectorAll('[data-multi="services"] .is-selected')).map((b) => b.dataset.val).join(', ') || '—';
      sec.querySelector('[data-out="project"]').textContent = proj;
      sec.querySelector('[data-out="budget"]').textContent = budg;
      sec.querySelector('[data-out="services"]').textContent = serv;
      stepBadge.textContent = `STEP ${String(cur + 1).padStart(2, '0')}/${String(steps.length).padStart(2, '0')}`;
    }

    function go(idx) {
      cur = Math.max(0, Math.min(steps.length - 1, idx));
      steps.forEach((s, i) => s.classList.toggle('is-active', i === cur));
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(steps[cur], { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' });
      }
      sync();
    }

    sec.querySelectorAll('[data-next]').forEach((b) => b.addEventListener('click', () => go(cur + 1)));
    sec.querySelectorAll('[data-prev]').forEach((b) => b.addEventListener('click', () => go(cur - 1)));
    sec.querySelectorAll('input').forEach((inp) => inp.addEventListener('input', sync));
    sec.querySelectorAll('[data-single] .mfr_chip').forEach((b) => b.addEventListener('click', () => {
      b.parentElement.querySelectorAll('.mfr_chip').forEach((x) => x.classList.remove('is-selected'));
      b.classList.add('is-selected'); sync();
    }));
    sec.querySelectorAll('[data-multi] .mfr_chip').forEach((b) => b.addEventListener('click', () => {
      b.classList.toggle('is-selected'); sync();
    }));

    go(1);
    global.__setDemoState = (st) => go(parseInt(st, 10) || 2);
    return { destroy: () => {} };
  }
  global.initMultiStepFormReceipt = initMultiStepFormReceipt;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initMultiStepFormReceipt(document));
  else initMultiStepFormReceipt(document);
})(window);
