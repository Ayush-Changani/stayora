const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', href: 'dashboard.html', icon: 'layout-dashboard' },
  { key: 'categories', label: 'Categories', href: 'categories.html', icon: 'tags' },
  { key: 'rooms', label: 'Rooms', href: 'rooms.html', icon: 'bed-double' },
  { key: 'bookings', label: 'Bookings', href: 'bookings.html', icon: 'calendar-check', badge: 'pendingBookings' },
  { key: 'enquiries', label: 'Enquiries', href: 'enquiries.html', icon: 'mail', badge: 'pendingEnquiries' }
];

let activeKey = null;
let currentTitle = 'Dashboard';

function initLayout(key, title) {
  activeKey = key;
  currentTitle = title;
  renderSidebar();
  renderHeader();
  bindLayout();
  if (window.lucide) lucide.createIcons();
}

function renderSidebar() {
  const el = document.getElementById('sidebar');
  if (!el) return;
  const wasCollapsed = el.classList.contains('collapsed');
  const wasMobileOpen = el.classList.contains('mobile-open');
  const stats = DB.stats();

  el.innerHTML = `
    <div class="sidebar-inner">
      <div class="brand">
        <div class="brand-mark">S</div>
        <div>
          <div class="brand-name">stayora</div>
          <div class="brand-sub">Hotel Management</div>
        </div>
      </div>
      <div class="hotel-card">
        <div class="hotel-name">Hotel Grand Vista</div>
        <div class="hotel-loc">Rajkot, Gujarat</div>
      </div>
      <nav class="nav">
        <div class="nav-label">Workspace</div>
        ${NAV_ITEMS.map(item => {
          const badgeCount = item.badge ? stats[item.badge] : 0;
          return `<a class="nav-item ${item.key === activeKey ? 'active' : ''}" href="${item.href}">
            <i data-lucide="${item.icon}"></i>
            <span class="nav-text">${item.label}</span>
            ${badgeCount ? `<span class="nav-badge">${badgeCount}</span>` : ''}
          </a>`;
        }).join('')}
        <div class="nav-label">General</div>
        <a class="nav-item" href="#"><i data-lucide="life-buoy"></i><span class="nav-text">Help &amp; support</span></a>
      </nav>
      <div class="sidebar-footer">
        <div class="avatar">AD</div>
        <div>
          <div class="footer-name">Admin User</div>
          <div class="footer-role">Hotel administrator</div>
        </div>
      </div>
    </div>
  `;

  if (wasCollapsed) el.classList.add('collapsed');
  if (wasMobileOpen) el.classList.add('mobile-open');
}

function renderHeader() {
  const el = document.getElementById('header');
  if (!el) return;
  const s = DB.stats();
  const hasPending = (s.pendingBookings + s.pendingEnquiries) > 0;

  el.innerHTML = `
    <button class="icon-btn" id="sidebarToggle" aria-label="Toggle sidebar"><i data-lucide="menu"></i></button>
    <div class="breadcrumb">
      <span>Workspace</span>
      <i data-lucide="chevron-right"></i>
      <span class="crumb-current">${escapeHtml(currentTitle)}</span>
    </div>
    <div class="header-right">
      <button class="icon-btn" id="resetDemoBtn" title="Reset demo data"><i data-lucide="rotate-ccw"></i></button>
      <span class="header-date">${fmtHeaderDate()}</span>
      <button class="icon-btn" aria-label="Notifications">
        <i data-lucide="bell"></i>
        ${hasPending ? '<span class="notif-dot"></span>' : ''}
      </button>
      <div class="avatar">AD</div>
    </div>
  `;
}

function fmtHeaderDate() {
  const d = new Date(DEMO_TODAY + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
}

function bindLayout() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  const toggle = document.getElementById('sidebarToggle');

  if (toggle) {
    toggle.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        sidebar.classList.toggle('mobile-open');
        backdrop.classList.toggle('show');
      } else {
        sidebar.classList.toggle('collapsed');
      }
    });
  }
  if (backdrop) {
    backdrop.addEventListener('click', () => {
      sidebar.classList.remove('mobile-open');
      backdrop.classList.remove('show');
    });
  }

  const resetBtn = document.getElementById('resetDemoBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      openConfirm({
        title: 'Reset demo data?',
        message: 'This will restore all categories, rooms, bookings and enquiries to their original demo state.',
        confirmLabel: 'Reset data',
        danger: true,
        onConfirm: () => {
          DB.reset();
          location.reload();
        }
      });
    });
  }
}

function refreshLayout() {
  renderSidebar();
  if (window.lucide) lucide.createIcons();
}