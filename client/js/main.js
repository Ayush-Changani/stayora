/* =========================================================
   Azure Haven Resort — Landing Page Interactions
   Static demo — swap DATA and booking logic for Supabase later
   ========================================================= */

(function () {
  'use strict';

  /* ---------------- DATA (demo only) ---------------- */
  const DEMO = {
    rooms: [
      {
        id: 'deluxe',
        name: 'Deluxe Room',
        desc: 'An elegant room with garden and ocean-facing balconies, designed for quiet comfort and warm light.',
        price: 7800,
        images: [
          'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&q=80'
        ],
        capacity: '2 Adults · 1 Child',
        beds: '1 King Bed',
        amenities: ['Ocean View', 'Private Balcony', 'Air Conditioning', 'Rain Shower', 'Wi-Fi', 'Breakfast Included']
      },
      {
        id: 'suite',
        name: 'Premium Suite',
        desc: 'A generous suite with a separate living area, a deep soaking tub and a private terrace overlooking the sea.',
        price: 14500,
        images: [
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'
        ],
        capacity: '3 Adults · 2 Children',
        beds: '1 King Bed + Sofa Bed',
        amenities: ['Panoramic View', 'Private Terrace', 'Living Room', 'Soaking Tub', 'Butler Service', 'Minibar']
      },
      {
        id: 'villa',
        name: 'Royal Villa',
        desc: 'A standalone villa with a plunge pool, an outdoor shower and a private garden — crafted for slow, celebrated stays.',
        price: 28000,
        images: [
          'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1587985064135-0366536eab42?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80'
        ],
        capacity: '4 Adults · 2 Children',
        beds: '2 King Beds',
        amenities: ['Private Pool', 'Outdoor Shower', 'Private Garden', 'Dining Pavilion', 'Butler Service', 'Airport Transfer']
      }
    ],

    gallery: [
      { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80', alt: 'Golden sand beach at low tide', cls: 'g1' },
      { src: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80', alt: 'Beach waves at sunset', cls: 'g2' },
      { src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80', alt: 'Palm trees along a resort walkway', cls: 'g3' },
      { src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80', alt: 'Infinity pool overlooking the ocean', cls: 'g4' },
      { src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80', alt: 'Luxury resort suite interior', cls: 'g5' }
    ],

    reviews: [
      {
        name: 'Ananya Rao',
        meta: 'Stayed in Royal Villa · March 2026',
        rating: 5,
        text: 'A truly restorative week. The villa felt like a private home by the sea, and the team anticipated everything before we asked.'
      },
      {
        name: 'Rohan Mehta',
        meta: 'Stayed in Premium Suite · January 2026',
        rating: 5,
        text: 'The light, the quiet, the food — everything about Azure Haven feels considered. We are already planning our return.'
      },
      {
        name: 'Priya Nair',
        meta: 'Stayed in Deluxe Room · December 2025',
        rating: 4,
        text: 'Beautifully designed and wonderfully calm. The sunset cruise was the highlight of our trip — do not miss it.'
      }
    ]
  };

  /* ---------------- PAGE LOADER ---------------- */
  const loader = document.getElementById('pageLoader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('hidden'), 250);
  });
  // safety — always hide after 2.5s
  setTimeout(() => loader && loader.classList.add('hidden'), 2500);

  /* ---------------- IMAGE SKELETON ---------------- */
  function wireImageWrappers(root = document) {
    root.querySelectorAll('.image-wrapper').forEach(wrapper => {
      const img = wrapper.querySelector('img');
      if (!img) return;
      if (img.complete && img.naturalWidth > 0) {
        wrapper.classList.add('is-loaded');
      } else {
        img.addEventListener('load', () => wrapper.classList.add('is-loaded'), { once: true });
        img.addEventListener('error', () => wrapper.classList.add('is-error'), { once: true });
      }
    });
  }

  /* ---------------- NAV ---------------- */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  function onScrollNav() {
    if (!nav) return;
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }
  if (navLinks) {
    navLinks.addEventListener('click', e => {
      if (e.target.closest('a') && window.innerWidth <= 1024) {
        navLinks.classList.remove('open');
        navToggle && navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------- ACTIVE NAV LINK ---------------- */
  const sections = ['home', 'rooms', 'experiences', 'facilities', 'gallery', 'reviews']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(s => navObserver.observe(s));
  }

  /* ---------------- SCROLL ANIMATIONS ---------------- */
  const animEls = document.querySelectorAll('.animate-on-scroll');
  if (animEls.length && 'IntersectionObserver' in window) {
    const animObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          animObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    animEls.forEach(el => animObserver.observe(el));
  } else {
    animEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------------- RENDER ROOMS ---------------- */
  const roomsGrid = document.getElementById('roomsGrid');
  function renderRooms() {
    if (!roomsGrid) return;

    // First show skeleton
    roomsGrid.innerHTML = DEMO.rooms.map(() => `
      <article class="room-card skeleton">
        <div class="room-card-media"></div>
        <div class="room-card-body">
          <div class="sk-line w-60"></div>
          <div class="sk-line w-90"></div>
          <div class="sk-line w-75"></div>
        </div>
      </article>
    `).join('');

    // Then render real cards after short delay (simulates async load)
    setTimeout(() => {
      roomsGrid.innerHTML = DEMO.rooms.map(r => `
        <article class="room-card animate-on-scroll">
          <div class="room-card-media image-wrapper">
            <div class="image-skeleton" aria-hidden="true"></div>
            <img src="${r.images[0]}" alt="${r.name} at Azure Haven Resort" loading="lazy" decoding="async" />
          </div>
          <div class="room-card-body">
            <h3 class="room-card-name">${r.name}</h3>
            <p class="room-card-desc">${r.desc}</p>
            <div class="room-card-foot">
              <div class="room-card-price">₹${r.price.toLocaleString('en-IN')}<span>/ night</span></div>
              <a href="#" class="room-card-link" data-room="${r.id}">
                View Details
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            </div>
          </div>
        </article>
      `).join('');

      wireImageWrappers(roomsGrid);
      // animate-in cards
      roomsGrid.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
        el.classList.add('delay-' + Math.min(i + 1, 3));
        const obs = new IntersectionObserver(entries => {
          entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
          });
        }, { threshold: 0.1 });
        obs.observe(el);
      });

      roomsGrid.addEventListener('click', onRoomCardClick);
    }, 300);
  }

  function onRoomCardClick(e) {
    const link = e.target.closest('[data-room]');
    if (!link) return;
    e.preventDefault();
    openRoomModal(link.dataset.room);
  }

  /* ---------------- ROOM MODAL ---------------- */
  const roomModal = document.getElementById('roomModal');
  const roomModalBody = document.getElementById('roomModalBody');
  const roomModalClose = document.getElementById('roomModalClose');

  function openRoomModal(id) {
    const room = DEMO.rooms.find(r => r.id === id);
    if (!room || !roomModal) return;

    roomModalBody.innerHTML = `
      <div class="modal-media">
        <img src="${room.images[0]}" alt="${room.name}" />
        <div class="modal-media-side">
          <img src="${room.images[1]}" alt="${room.name} detail" />
          <img src="${room.images[2]}" alt="${room.name} interior" />
        </div>
      </div>
      <div class="modal-content">
        <h3 class="modal-title" id="roomModalTitle">${room.name}</h3>
        <p class="modal-desc">${room.desc}</p>

        <div class="modal-facts">
          <div>
            <div class="modal-fact-label">Capacity</div>
            <div class="modal-fact-value">${room.capacity}</div>
          </div>
          <div>
            <div class="modal-fact-label">Beds</div>
            <div class="modal-fact-value">${room.beds}</div>
          </div>
          <div>
            <div class="modal-fact-label">Best For</div>
            <div class="modal-fact-value">${room.id === 'villa' ? 'Families & groups' : room.id === 'suite' ? 'Couples' : 'Solo & couples'}</div>
          </div>
        </div>

        <div class="modal-amenities">
          ${room.amenities.map(a => `<span class="amenity-chip">${a}</span>`).join('')}
        </div>

        <div class="modal-foot">
          <div class="modal-price">₹${room.price.toLocaleString('en-IN')}<span>/ night</span></div>
          <button class="modal-book-btn" data-book="${room.id}">Book This Room</button>
        </div>
      </div>
    `;

    roomModal.classList.add('open');
    roomModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const bookBtn = roomModal.querySelector('[data-book]');
    bookBtn && bookBtn.addEventListener('click', () => {
      closeRoomModal();
      // carry into booking flow
      const cat = document.getElementById('category');
      if (cat) cat.value = room.id;
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => document.getElementById('checkIn').focus(), 700);
    });
  }

  function closeRoomModal() {
    if (!roomModal) return;
    roomModal.classList.remove('open');
    roomModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  roomModalClose && roomModalClose.addEventListener('click', closeRoomModal);
  roomModal && roomModal.addEventListener('click', e => {
    if (e.target === roomModal) closeRoomModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && roomModal && roomModal.classList.contains('open')) closeRoomModal();
  });

  /* ---------------- RENDER GALLERY ---------------- */
  const galleryGrid = document.getElementById('galleryGrid');
  function renderGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = DEMO.gallery.map((g, i) => `
      <div class="gallery-item image-wrapper ${g.cls} animate-on-scroll delay-${(i % 3) + 1}" data-index="${i}" role="button" tabindex="0" aria-label="Open image ${i + 1}: ${g.alt}">
        <div class="image-skeleton" aria-hidden="true"></div>
        <img src="${g.src}" alt="${g.alt}" loading="lazy" decoding="async" />
      </div>
    `).join('');

    wireImageWrappers(galleryGrid);

    galleryGrid.querySelectorAll('.animate-on-scroll').forEach(el => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
        });
      }, { threshold: 0.1 });
      obs.observe(el);
    });

    galleryGrid.addEventListener('click', e => {
      const item = e.target.closest('.gallery-item');
      if (item) openLightbox(parseInt(item.dataset.index, 10));
    });
    galleryGrid.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const item = e.target.closest('.gallery-item');
        if (item) { e.preventDefault(); openLightbox(parseInt(item.dataset.index, 10)); }
      }
    });
  }

  /* ---------------- LIGHTBOX ---------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let lightboxIndex = 0;

  function openLightbox(i) {
    lightboxIndex = i;
    updateLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function updateLightbox() {
    const g = DEMO.gallery[lightboxIndex];
    lightboxImage.src = g.src.replace('w=900', 'w=1600').replace('w=1200', 'w=1600').replace('w=1400', 'w=1600');
    lightboxImage.alt = g.alt;
    lightboxCaption.textContent = g.alt;
  }
  function stepLightbox(dir) {
    lightboxIndex = (lightboxIndex + dir + DEMO.gallery.length) % DEMO.gallery.length;
    updateLightbox();
  }

  lightboxClose && lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev && lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  lightboxNext && lightboxNext.addEventListener('click', () => stepLightbox(1));
  lightbox && lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* ---------------- RENDER REVIEWS ---------------- */
  const reviewsGrid = document.getElementById('reviewsGrid');
  function renderReviews() {
    if (!reviewsGrid) return;
    reviewsGrid.innerHTML = DEMO.reviews.map((r, i) => `
      <article class="review-card animate-on-scroll delay-${(i % 3) + 1}">
        <div class="review-stars" aria-label="${r.rating} out of 5 stars">
          ${Array.from({ length: 5 }).map((_, idx) => `
            <svg viewBox="0 0 24 24" fill="${idx < r.rating ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          `).join('')}
        </div>
        <p class="review-text">“${r.text}”</p>
        <div class="review-author">
          <div class="review-avatar" aria-hidden="true">${r.name.split(' ').map(w => w[0]).slice(0, 2).join('')}</div>
          <div>
            <div class="review-name">${r.name}</div>
            <div class="review-meta">${r.meta}</div>
          </div>
        </div>
      </article>
    `).join('');

    reviewsGrid.querySelectorAll('.animate-on-scroll').forEach(el => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
        });
      }, { threshold: 0.1 });
      obs.observe(el);
    });
  }

  /* ---------------- BOOKING FORM ---------------- */
  const form = document.getElementById('bookingForm');
  const checkBtn = document.getElementById('checkBtn');
  const bookingError = document.getElementById('bookingError');
  const bookingResult = document.getElementById('bookingResult');

  function todayISO(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().split('T')[0];
  }

  function setupDateLimits() {
    const checkIn = document.getElementById('checkIn');
    const checkOut = document.getElementById('checkOut');
    if (!checkIn || !checkOut) return;
    const today = todayISO(0);
    checkIn.min = today;
    checkOut.min = today;
    checkIn.addEventListener('change', () => {
      const val = checkIn.value;
      if (val) {
        const next = new Date(val);
        next.setDate(next.getDate() + 1);
        const minOut = next.toISOString().split('T')[0];
        checkOut.min = minOut;
        if (checkOut.value && checkOut.value <= val) checkOut.value = minOut;
      }
    });
  }

  function setInvalid(el, invalid) {
    if (!el) return;
    el.classList.toggle('invalid', !!invalid);
  }

  function validateBooking() {
    const checkIn = document.getElementById('checkIn');
    const checkOut = document.getElementById('checkOut');
    const adults = document.getElementById('adults');
    const children = document.getElementById('children');
    let ok = true;
    let message = '';

    if (!checkIn.value) { setInvalid(checkIn, true); ok = false; if (!message) message = 'Please choose a check-in date.'; }
    else setInvalid(checkIn, false);

    if (!checkOut.value) { setInvalid(checkOut, true); ok = false; if (!message) message = 'Please choose a check-out date.'; }
    else if (checkIn.value && checkOut.value <= checkIn.value) {
      setInvalid(checkOut, true); ok = false;
      if (!message) message = 'Check-out must be after check-in.';
    } else setInvalid(checkOut, false);

    if (parseInt(adults.value, 10) < 1) { ok = false; if (!message) message = 'At least one adult is required.'; }
    if (parseInt(children.value, 10) < 0) { ok = false; }

    bookingError.textContent = ok ? '' : message;
    return ok;
  }

  function wireBooking() {
    if (!form) return;
    setupDateLimits();

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validateBooking()) return;

      const checkIn = document.getElementById('checkIn').value;
      const checkOut = document.getElementById('checkOut').value;
      const category = document.getElementById('category').value;

      // loading state
      checkBtn.disabled = true;
      checkBtn.classList.add('loading');
      checkBtn.querySelector('.bf-submit-text').textContent = 'Checking Availability';
      bookingResult.innerHTML = '';

      setTimeout(() => {
        // Fake availability (demo only — never claim real-time inventory)
        const filtered = category
          ? DEMO.rooms.filter(r => r.id === category)
          : DEMO.rooms;

        const nights = Math.max(1, Math.round(
          (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
        ));

        bookingResult.innerHTML = `
          <div class="demo-note">Demo data — connect your backend for live availability.</div>
          <div class="avail-grid">
            ${filtered.map(r => `
              <div class="avail-card">
                <div class="avail-card-name">${r.name}</div>
                <div class="avail-card-sub">${r.capacity}</div>
                <div class="avail-card-price">₹${(r.price * nights).toLocaleString('en-IN')}<span>for ${nights} night${nights > 1 ? 's' : ''}</span></div>
                <a href="#" class="avail-card-btn" data-room="${r.id}">View Room</a>
              </div>
            `).join('')}
          </div>
        `;

        bookingResult.querySelectorAll('[data-room]').forEach(btn => {
          btn.addEventListener('click', ev => {
            ev.preventDefault();
            openRoomModal(btn.dataset.room);
          });
        });

        // reset button
        checkBtn.disabled = false;
        checkBtn.classList.remove('loading');
        checkBtn.querySelector('.bf-submit-text').textContent = 'Check Availability';
      }, 850);
    });
  }

  /* ---------------- INIT ---------------- */
  function init() {
    // footer year
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();

    wireImageWrappers(document);
    renderRooms();
    renderGallery();
    renderReviews();
    wireBooking();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();