initLayout('dashboard', 'Dashboard');
renderDashboard();

function renderDashboard() {
  const content = document.getElementById('content');
  const s = DB.stats();

  content.innerHTML = `
    <div class="page-head">
      <div>
        <div class="eyebrow">OVERVIEW</div>
        <h1 class="page-title">Good morning, Admin</h1>
        <p class="page-sub">Here's what's happening at your hotel today.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-ghost" id="refreshBtn"><i data-lucide="refresh-cw"></i> Refresh data</button>
      </div>
    </div>

    <div class="stat-grid" id="statGrid">
      ${statCardHTML({ label: 'Total Rooms', value: s.totalRooms, desc: 'Registered physical rooms', icon: 'bed-double', tint: 'sage', animate: true })}
      ${statCardHTML({ label: 'Available Rooms', value: s.availableRooms, desc: 'Ready for new reservations', icon: 'check-circle-2', tint: 'sage', animate: true })}
      ${statCardHTML({ label: 'Maintenance Rooms', value: s.maintenanceRooms, desc: 'Temporarily unavailable', icon: 'wrench', tint: 'amber', animate: true })}
      ${statCardHTML({ label: 'Total Bookings', value: s.totalBookings, desc: 'All reservation requests', icon: 'calendar-check', tint: 'neutral', animate: true })}
      ${statCardHTML({ label: 'Pending Bookings', value: s.pendingBookings, desc: 'Awaiting admin confirmation', icon: 'clock', tint: 'amber', animate: true })}
      ${statCardHTML({ label: 'Confirmed Bookings', value: s.confirmedBookings, desc: 'Room assigned', icon: 'badge-check', tint: 'sage', animate: true })}
      ${statCardHTML({ label: 'Total Enquiries', value: s.totalEnquiries, desc: 'All guest messages', icon: 'mail', tint: 'neutral', animate: true })}
      ${statCardHTML({ label: 'Pending Enquiries', value: s.pendingEnquiries, desc: 'Need your attention', icon: 'inbox', tint: 'terracotta', animate: true })}
    </div>

    <div class="dash-grid">
      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Booking overview</h2>
            <p class="card-sub">Bookings received over the last 7 months</p>
          </div>
        </div>
        <div id="bookingChart"></div>
      </section>

      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Room availability</h2>
            <p class="card-sub">Current room status breakdown</p>
          </div>
          <a class="link" href="rooms.html">View rooms <i data-lucide="arrow-right"></i></a>
        </div>
        <div id="availabilityDonut"></div>
      </section>
    </div>

    <div class="dash-grid two">
      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Recent bookings</h2>
            <p class="card-sub">Latest guest reservations</p>
          </div>
          <a class="link" href="bookings.html">View all <i data-lucide="arrow-right"></i></a>
        </div>
        <div id="recentBookings"></div>
      </section>

      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Recent enquiries</h2>
            <p class="card-sub">Latest messages from guests</p>
          </div>
          <a class="link" href="enquiries.html">View all <i data-lucide="arrow-right"></i></a>
        </div>
        <div id="recentEnquiries"></div>
      </section>
    </div>
  `;

  initStatCounters(content);
  renderBookingChart();
  renderAvailabilityDonut(s);
  renderRecentBookings();
  renderRecentEnquiries();

  document.getElementById('refreshBtn').addEventListener('click', () => {
    renderDashboard();
    toast('Dashboard refreshed');
  });

  if (window.lucide) lucide.createIcons();
}

function renderBookingChart() {
  const data = DB.bookingsByMonth();
  const max = Math.max(1, ...data.map(d => d.count));
  const W = 600, H = 240;
  const padL = 40, padR = 12, padT = 20, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const slot = plotW / data.length;
  const barW = Math.min(34, slot * 0.5);

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(f => {
    const y = padT + plotH - f * plotH;
    const val = Math.round(f * max);
    return `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#EDEEE9" stroke-width="1"></line>
      <text x="${padL - 10}" y="${y + 4}" text-anchor="end" class="chart-axis">${val}</text>
    `;
  }).join('');

  const bars = data.map((d, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const h = (d.count / max) * plotH;
    const y = padT + plotH - h;
    return `
      <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="6" fill="#71856B"></rect>
      <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" class="chart-value">${d.count}</text>
      <text x="${x + barW / 2}" y="${H - 12}" text-anchor="middle" class="chart-label">${d.label}</text>
    `;
  }).join('');

  document.getElementById('bookingChart').innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" class="chart-svg" preserveAspectRatio="xMidYMid meet">
      ${gridLines}
      ${bars}
    </svg>
  `;
}

function renderAvailabilityDonut(s) {
  const segments = [
    { label: 'Available', value: s.availableRooms, color: '#71856B' },
    { label: 'Maintenance', value: s.maintenanceRooms, color: '#B38A50' },
    { label: 'Inactive', value: s.inactiveRooms, color: '#C6C8C1' }
  ];
  const total = segments.reduce((a, b) => a + b.value, 0) || 1;
  const r = 62;
  const c = 2 * Math.PI * r;
  let offset = 0;

  const circles = segments.map(seg => {
    const len = (seg.value / total) * c;
    const el = `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${seg.color}" stroke-width="20"
      stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}"
      transform="rotate(-90 90 90)"></circle>`;
    offset += len;
    return el;
  }).join('');

  const pct = Math.round((s.availableRooms / total) * 100);

  document.getElementById('availabilityDonut').innerHTML = `
    <div class="donut-wrap">
      <svg viewBox="0 0 180 180" class="donut-svg">
        <circle cx="90" cy="90" r="${r}" fill="none" stroke="#F1F0EB" stroke-width="20"></circle>
        ${circles}
        <text x="90" y="86" text-anchor="middle" class="donut-value">${pct}%</text>
        <text x="90" y="106" text-anchor="middle" class="donut-label">Available</text>
      </svg>
      <div class="donut-legend">
        ${segments.map(seg => `
          <div class="legend-row">
            <span class="legend-dot" style="background:${seg.color}"></span>
            <span class="legend-name">${seg.label}</span>
            <span class="legend-value">${seg.value}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderRecentBookings() {
  const list = [...DB.bookings()]
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .slice(0, 4);
  const el = document.getElementById('recentBookings');
  if (!list.length) { el.innerHTML = emptyState('No bookings yet'); return; }

  el.innerHTML = `<div class="mini-list">` + list.map(b => `
    <a class="mini-row" href="bookings.html">
      <div class="mini-main">
        <div class="mini-title">${escapeHtml(b.guestName)}</div>
        <div class="mini-sub">${escapeHtml(b.reference)} · ${fmtDate(b.checkIn)}</div>
      </div>
      ${statusBadge(b.status)}
    </a>
  `).join('') + `</div>`;
}

function renderRecentEnquiries() {
  const list = [...DB.enquiries()]
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 4);
  const el = document.getElementById('recentEnquiries');
  if (!list.length) { el.innerHTML = emptyState('No enquiries yet'); return; }

  el.innerHTML = `<div class="mini-list">` + list.map(e => `
    <a class="mini-row" href="enquiries.html">
      <div class="mini-main">
        <div class="mini-title">${escapeHtml(e.subject)}</div>
        <div class="mini-sub">${escapeHtml(e.name)} · ${fmtDate(e.date)}</div>
      </div>
      ${statusBadge(e.status)}
    </a>
  `).join('') + `</div>`;
}