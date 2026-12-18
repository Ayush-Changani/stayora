/* =========================================================
   STAYORA — shared site behaviour
   ========================================================= */
(function () {
  'use strict';

  /* ---------- NAV CONFIG ---------- */
  const NAV_ITEMS = [
    { label: 'Home', href: 'index.html', key: 'home' },
    { label: 'Rooms', href: 'rooms.html', key: 'rooms' },
    { label: 'Experiences', href: 'experiences.html', key: 'experiences' },
    { label: 'Facilities', href: 'facilities.html', key: 'facilities' },
    { label: 'Gallery', href: 'gallery.html', key: 'gallery' },
    { label: 'Contact Us', href: 'contact.html', key: 'contact' }
  ];

  /* ---------- HEADER ---------- */
  function renderHeader() {
    const host = document.getElementById('site-header');
    if (!host) return;
    const active = document.body.dataset.page || 'home';

    host.innerHTML = `
      <div class="site-header" id="siteHeader">
        <div class="nav-inner">
          <a href="index.html" class="nav-logo">
            <span class="logo-mark">S</span>
            <span class="logo-name">Stayora</span>
          </a>
          <nav class="nav-links" id="navLinks" aria-label="Primary">
            ${NAV_ITEMS.map(item => `
              <a href="${item.href}" class="nav-link ${item.key === active ? 'active' : ''}">${item.label}</a>
            `).join('')}
          </nav>
          <div class="nav-actions">
            <a href="booking.html" class="nav-book">Book Your Stay</a>
            <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </div>
    `;

    const header = document.getElementById('siteHeader');
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    const onScroll = () => {
      if (window.scrollY > 40) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    toggle && toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    links && links.addEventListener('click', e => {
      if (e.target.closest('a') && window.innerWidth <= 1024) {
        links.classList.remove('open');
        toggle && toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- FOOTER ---------- */
  function renderFooter() {
    const host = document.getElementById('site-footer');
    if (!host) return;
    host.innerHTML = `
      <footer class="footer">
        <div class="container footer-inner">
          <div class="footer-brand">
            <div class="footer-logo">
              <span class="logo-mark">S</span>
              <span class="logo-name">Stayora</span>
            </div>
            <p class="footer-tagline">A quiet luxury retreat where the ocean sets the pace and every stay is shaped around you.</p>
          </div>
          <div class="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><a href="rooms.html">Rooms</a></li>
              <li><a href="experiences.html">Experiences</a></li>
              <li><a href="facilities.html">Facilities</a></li>
              <li><a href="gallery.html">Gallery</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:hello@stayora.example">hello@stayora.example</a></li>
              <li><a href="tel:+910000000000">+91 00000 00000</a></li>
              <li>Stayora Resort, Island Coast</li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Follow</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Pinterest</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="container footer-bottom-inner">
            <span>© <span id="year"></span> Stayora Resort. All rights reserved.</span>
            <div class="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms &amp; Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    `;
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- PAGE LOADER ---------- */
  function initLoader() {
    const loader = document.getElementById('pageLoader');
    if (!loader) return;
    if (document.readyState === 'complete') {
      setTimeout(() => loader.classList.add('hidden'), 200);
    } else {
      window.addEventListener('load', () => setTimeout(() => loader.classList.add('hidden'), 200));
    }
    setTimeout(() => loader.classList.add('hidden'), 2200);
  }

  /* ---------- IMAGE SKELETONS ---------- */
  function wireImageWrappers(root = document) {
    root.querySelectorAll('.image-wrapper').forEach(wrapper => {
      const img = wrapper.querySelector('img');
      if (!img) return;
      if (img.complete && img.naturalWidth > 0) wrapper.classList.add('is-loaded');
      else {
        img.addEventListener('load', () => wrapper.classList.add('is-loaded'), { once: true });
        img.addEventListener('error', () => wrapper.classList.add('is-error'), { once: true });
      }
    });
  }

  /* ---------- SCROLL ANIMATIONS ---------- */
  function initScrollAnimations() {
    const els = document.querySelectorAll('.animate-on-scroll');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in-view'));
      return;
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => obs.observe(el));
  }

  /* ---------- ROOM CARD ---------- */
  function roomCardHTML(room) {
    return `
      <article class="room-card animate-on-scroll">
        <div class="room-card-media image-wrapper">
          <div class="image-skeleton" aria-hidden="true"></div>
          <img src="${room.images[0]}" alt="${room.name} at Stayora Resort" loading="lazy" decoding="async" />
        </div>
        <div class="room-card-body">
          <h3 class="room-card-name">${room.name}</h3>
          <p class="room-card-desc">${room.short}</p>
          <div class="room-card-meta">
            <span>${room.capacity}</span>
          </div>
          <div class="room-card-foot">
            <div class="room-card-price">₹${room.price.toLocaleString('en-IN')}<span>/ night</span></div>
            <div class="room-card-actions">
              <a href="room.html?room=${room.id}" class="room-card-link">Details</a>
                  <a href="booking.html?room=${room.id}" class="room-card-book">Book</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- GALLERY ITEM ---------- */
  function galleryItemHTML(item, idx) {
    return `
      <div class="gallery-item image-wrapper ${item.cls || ''} animate-on-scroll" data-index="${idx}" data-cat="${item.cat}" role="button" tabindex="0" aria-label="Open image ${idx + 1}: ${item.alt}">
        <div class="image-skeleton" aria-hidden="true"></div>
        <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" />
      </div>
    `;
  }

  /* ---------- LIGHTBOX ---------- */
  let lightboxIdx = 0;
  let lightboxItems = [];

  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    const img = document.getElementById('lightboxImage');
    const caption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    function open(idx, items) {
      lightboxItems = items;
      lightboxIdx = idx;
      update();
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
    function update() {
      const it = lightboxItems[lightboxIdx];
      if (!it) return;
      img.src = it.src.replace('w=900', 'w=1600').replace('w=1200', 'w=1600').replace('w=1400', 'w=1600');
      img.alt = it.alt;
      caption.textContent = it.alt;
    }
    function step(dir) {
      lightboxIdx = (lightboxIdx + dir + lightboxItems.length) % lightboxItems.length;
      update();
    }

    closeBtn && closeBtn.addEventListener('click', close);
    prevBtn && prevBtn.addEventListener('click', () => step(-1));
    nextBtn && nextBtn.addEventListener('click', () => step(1));
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    });

    window.__stayoraLightbox = { open };
  }

  function bindGalleryItems(container, items) {
    if (!container) return;
    container.addEventListener('click', e => {
      const item = e.target.closest('.gallery-item');
      if (item && window.__stayoraLightbox) {
        window.__stayoraLightbox.open(parseInt(item.dataset.index, 10), items);
      }
    });
    container.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const item = e.target.closest('.gallery-item');
        if (item) { e.preventDefault(); window.__stayoraLightbox && window.__stayoraLightbox.open(parseInt(item.dataset.index, 10), items); }
      }
    });
  }

  /* ---------- ROOM MODAL (shared) ---------- */
  function openRoomModal(room) {
    const modal = document.getElementById('roomModal');
    if (!modal) return;
    const body = document.getElementById('roomModalBody');
    body.innerHTML = `
      <div class="modal-media">
        <img src="${room.images[0]}" alt="${room.name}" />
        <div class="modal-media-side">
          <img src="${room.images[1]}" alt="${room.name} detail" />
          <img src="${room.images[2]}" alt="${room.name} interior" />
        </div>
      </div>
      <div class="modal-content">
        <h3 class="modal-title">${room.name}</h3>
        <p class="modal-desc">${room.short}</p>
        <div class="modal-facts">
          <div><div class="modal-fact-label">Capacity</div><div class="modal-fact-value">${room.capacity}</div></div>
          <div><div class="modal-fact-label">Beds</div><div class="modal-fact-value">${room.beds}</div></div>
          <div><div class="modal-fact-label">Size</div><div class="modal-fact-value">${room.size}</div></div>
        </div>
        <div class="modal-amenities">${room.amenities.map(a => `<span class="amenity-chip">${a}</span>`).join('')}</div>
        <div class="modal-foot">
          <div class="modal-price">₹${room.price.toLocaleString('en-IN')}<span>/ night</span></div>
          <a href="booking.html?room=${room.id}" class="modal-book-btn">Book This Room</a>
        </div>
      </div>
    `;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeRoomModal() {
    const modal = document.getElementById('roomModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initRoomModal() {
    const modal = document.getElementById('roomModal');
    if (!modal) return;
    const closeBtn = document.getElementById('roomModalClose');
    closeBtn && closeBtn.addEventListener('click', closeRoomModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeRoomModal(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeRoomModal();
    });
  }

  /* ---------- BOOKING BAR (home) ---------- */
  function initBookingBar() {
    const form = document.getElementById('bookingForm');
    if (!form) return;
    const checkBtn = document.getElementById('checkBtn');
    const bookingError = document.getElementById('bookingError');
    const bookingResult = document.getElementById('bookingResult');
    const categorySelect = document.getElementById('category');
    if (categorySelect) {
      categorySelect.innerHTML = '<option value="">Any category</option>' +
        DB.categories().filter(c => c.active).map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    }

    function todayISO(offset = 0) {
      const d = new Date(); d.setDate(d.getDate() + offset);
      return d.toISOString().split('T')[0];
    }

    const checkIn = document.getElementById('checkIn');
    const checkOut = document.getElementById('checkOut');
    const today = todayISO(0);
    checkIn.min = today; checkOut.min = today;
    checkIn.addEventListener('change', () => {
      if (!checkIn.value) return;
      const next = new Date(checkIn.value);
      next.setDate(next.getDate() + 1);
      const minOut = next.toISOString().split('T')[0];
      checkOut.min = minOut;
      if (checkOut.value && checkOut.value <= checkIn.value) checkOut.value = minOut;
    });

    function validate() {
      let ok = true; let msg = '';
      checkIn.classList.remove('invalid'); checkOut.classList.remove('invalid');
      if (!checkIn.value) { checkIn.classList.add('invalid'); ok = false; msg = msg || 'Please choose a check-in date.'; }
      if (!checkOut.value) { checkOut.classList.add('invalid'); ok = false; msg = msg || 'Please choose a check-out date.'; }
      else if (checkIn.value && checkOut.value <= checkIn.value) { checkOut.classList.add('invalid'); ok = false; msg = msg || 'Check-out must be after check-in.'; }
      bookingError.textContent = ok ? '' : msg;
      return ok;
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validate()) return;
      const category = document.getElementById('category').value;
      const nights = Math.max(1, Math.round((new Date(checkOut.value) - new Date(checkIn.value)) / 86400000));

      checkBtn.disabled = true;
      checkBtn.classList.add('loading');
      checkBtn.querySelector('.bf-submit-text').textContent = 'Checking Availability';
      bookingResult.innerHTML = '';

      setTimeout(() => {
        const rooms = DB.publicRooms();
        const filtered = category ? rooms.filter(r => r.categoryId === category) : rooms;
        if (!filtered.length) {
          bookingResult.innerHTML = '<div class="demo-note">No rooms are currently available for this selection.</div>';
          checkBtn.disabled = false;
          checkBtn.classList.remove('loading');
          checkBtn.querySelector('.bf-submit-text').textContent = 'Check Availability';
          return;
        }
        bookingResult.innerHTML = `
          <div class="demo-note">Demo data — connect your backend for live availability.</div>
          <div class="avail-grid">
            ${filtered.map(r => `
              <div class="avail-card">
                <div class="avail-card-name">${r.name}</div>
                <div class="avail-card-sub">${r.capacity}</div>
                <div class="avail-card-price">₹${(r.price * nights).toLocaleString('en-IN')}<span>for ${nights} night${nights > 1 ? 's' : ''}</span></div>
                <a href="booking.html?room=${r.id}&checkIn=${checkIn.value}&checkOut=${checkOut.value}&adults=${document.getElementById('adults').value}&children=${document.getElementById('children').value}" class="avail-card-btn">Continue to Booking</a>
              </div>
            `).join('')}
          </div>
        `;
        checkBtn.disabled = false;
        checkBtn.classList.remove('loading');
        checkBtn.querySelector('.bf-submit-text').textContent = 'Check Availability';
      }, 800);
    });
  }

  /* ---------- INIT ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    initLoader();
    initScrollAnimations();
    initRoomModal();
    initLightbox();
    wireImageWrappers(document);
    initBookingBar();
  });
})();