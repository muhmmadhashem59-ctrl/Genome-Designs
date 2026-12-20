/* Testimonial Stream (testimonial-stream) — Decoded from references/custom/8d5d5a76f4024f688a782f9d6033630f.mp4 | GSAP + Webflow Compatible */
'use strict';
(function (global) {
  var ITEMS = [
    {
      type: 'photo', side: 'left', photoIdx: 0, offsetX: '3vw', rot: -1.6, speed: 1.08
    },
    {
      type: 'quote', side: 'right', tone: 'olive', offsetX: '-2vw', rot: 1.2, speed: 0.94,
      quote: '“They turned a complex product narrative into something calm, unmistakable, and effortlessly tactile.”',
      author: 'Camille Laurent', role: 'VP of Brand, Maison Verre'
    },
    {
      type: 'photo', side: 'left', photoIdx: 4, offsetX: '9vw', rot: 1.4, speed: 1.15
    },
    {
      type: 'quote', side: 'right', tone: 'sage', offsetX: '-6vw', rot: -1.3, speed: 0.96,
      quote: '“Our team had never seen motion specs implemented with this level of craft. Every frame feels deliberate.”',
      author: 'Henrik Solberg', role: 'Founder, Nordkapp Studio'
    },
    {
      type: 'photo', side: 'left', photoIdx: 9, offsetX: '1vw', rot: -1.1, speed: 1.12
    },
    {
      type: 'quote', side: 'right', tone: 'olive', offsetX: '-3vw', rot: 1.5, speed: 0.92,
      quote: '“From typography rhythm to scroll physics, the new site immediately elevated how enterprise buyers perceive us.”',
      author: 'Nadia Al-Mansoor', role: 'Creative Director, Qantara'
    },
    {
      type: 'photo', side: 'left', photoIdx: 12, offsetX: '7vw', rot: 1.8, speed: 1.06
    },
    {
      type: 'quote', side: 'right', tone: 'sage', offsetX: '-4vw', rot: -1.0, speed: 0.98,
      quote: '“Fast turnaround, zero bloat, and a Webflow handoff our designers actually enjoy maintaining.”',
      author: 'Daniel Park', role: 'Design Systems Lead, Mono'
    }
  ];

  function initTestimonialStream(root) {
    root = root || document.querySelector('[data-anm-testimonial-stream]');
    if (!root) return null;

    var streamEl = root.querySelector('[data-anm-ts-stream]');
    var heroEl = root.querySelector('[data-anm-ts-hero]');
    var assets = (global.DemoAssets && global.DemoAssets.PHOTOS) ? Object.values(global.DemoAssets.PHOTOS) : [];

    streamEl.innerHTML = '';
    var cards = [];

    ITEMS.forEach(function (item, idx) {
      var row = document.createElement('div');
      row.className = 'ts_row ' + (item.side === 'left' ? 'ts_row--left' : 'ts_row--right');

      // Subtle seeded organic jitter so every visit feels fresh without colliding
      var jitterX = ((idx * 37) % 19) - 9;
      var card;

      if (item.type === 'photo') {
        card = document.createElement('figure');
        card.className = 'ts_photo_card';
        card.style.margin = '0';
        var img = document.createElement('img');
        if (assets.length) img.src = assets[item.photoIdx % assets.length];
        img.alt = 'Client showcase ' + (idx + 1);
        card.appendChild(img);
      } else {
        card = document.createElement('blockquote');
        card.className = 'ts_quote_card ts_quote_card--' + item.tone;
        card.style.margin = '0';
        card.innerHTML =
          '<p class="ts_quote_text">' + item.quote + '</p>' +
          '<footer class="ts_quote_meta"><strong>' + item.author + '</strong><span>' + item.role + '</span></footer>';
      }

      card.style.transform = 'translateX(calc(' + item.offsetX + ' + ' + jitterX + 'px)) rotate(' + item.rot + 'deg)';
      row.appendChild(card);
      streamEl.appendChild(row);
      cards.push({ el: card, item: item });
    });

    if (global.gsap && global.ScrollTrigger) {
      global.gsap.registerPlugin(global.ScrollTrigger);

      // Gentle scale/opacity recede on sticky headline as stream climbs over it
      global.gsap.to(heroEl, {
        scale: 0.92,
        opacity: 0.42,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: '65% top',
          scrub: true
        }
      });

      // Organic parallax speed variance per card
      cards.forEach(function (entry) {
        var shift = (entry.item.speed - 1.0) * 280;
        global.gsap.fromTo(entry.el,
          { y: 60 - shift * 0.5 },
          {
            y: -60 - shift,
            ease: 'none',
            scrollTrigger: {
              trigger: entry.el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        );
      });
    }

    return { destroy: function () {} };
  }

  global.initTestimonialStream = initTestimonialStream;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initTestimonialStream(); });
  } else {
    initTestimonialStream();
  }
})(window);
