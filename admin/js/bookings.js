initLayout('bookings', 'Bookings');

let bookingFilters = { q: '', status: 'all', category: 'all', checkIn: '' };
let bookingPage = 1;
renderBookings();

function renderBookings() {
  const content = document.getElementById('content');
  const s = DB.stats();
  const cats = DB.categories();

  content.innerHTML = `
    <div class="page-head">
      <div>
        <div class="eyebrow">RESERVATIONS</div>
        <h1 class="page-title">Bookings</h1>
        <p class="page-sub">Review guest requests and manage confirmed reservations.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-ghost" id="exportBookingsBtn"><i data-lucide="download"></i> Export CSV</button>
      </div>
    </div>
    <div class="stat-grid">
      ${statCardHTML({ label: 'Total bookings', value: s.totalBookings, desc: 'All reservation requests', icon: 'calendar-check', tint: 'neutral' })}
      ${statCardHTML({ label: 'Pending', value: s.pendingBookings, desc: 'Awaiting confirmation', icon: 'clock', tint: 'amber' })}
      ${statCardHTML({ label: 'Confirmed', value: s.confirmedBookings, desc: 'Room assigned', icon: 'badge-check', tint: 'sage' })}
      ${statCardHTML({ label: 'Completed', value: DB.bookings().filter(b => b.status === 'Completed').length, desc: 'Past stays', icon: 'check-circle-2', tint: 'neutral' })}
    </div>

    <div class="toolbar">
      <div class="search-box">
        <i data-lucide="search"></i>
        <input id="bookingSearch" class="input search-input" placeholder="Search guest or booking ID..." value="${escapeHtml(bookingFilters.q)}" />
      </div>
      <select id="bookingStatusFilter" class="select filter-select">
        <option value="all">All statuses</option>
        ${['Pending', 'Confirmed', 'Rejected', 'Cancelled', 'Completed'].map(s => `<option value="${s}">${s}</option>`).join('')}
      </select>
      <select id="bookingCategoryFilter" class="select filter-select">
        <option value="all">All categories</option>
        ${cats.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}
      </select>
      <input id="bookingDateFilter" class="input filter-date" type="date" value="${bookingFilters.checkIn}" title="Filter by check-in date" />
      <div class="toolbar-count" id="bookingCount"></div>
    </div>

    <div class="table-wrap">
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Booking</th><th>Guest</th><th>Stay dates</th><th>Guests</th>
              <th>Room category</th><th>Assigned room</th><th>Amount</th>
              <th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody id="bookingTableBody"></tbody>
        </table>
      </div>
      <div class="pagination" id="bookingPagination"></div>
    </div>
  `;

  document.getElementById('bookingStatusFilter').value = bookingFilters.status;
  document.getElementById('bookingCategoryFilter').value = bookingFilters.category;

  document.getElementById('bookingSearch').addEventListener('input', debounce(e => {
    bookingFilters.q = e.target.value;
    bookingPage = 1;
    renderBookingRows();
  }, 120));
  document.getElementById('bookingStatusFilter').addEventListener('change', e => {
    bookingFilters.status = e.target.value;
    bookingPage = 1;
    renderBookingRows();
  });
  document.getElementById('bookingCategoryFilter').addEventListener('change', e => {
    bookingFilters.category = e.target.value;
    bookingPage = 1;
    renderBookingRows();
  });
  document.getElementById('bookingDateFilter').addEventListener('change', e => {
    bookingFilters.checkIn = e.target.value;
    bookingPage = 1;
    renderBookingRows();
  });

  document.getElementById('exportBookingsBtn').addEventListener('click', () => {
    const rows = [['Reference', 'Guest', 'Phone', 'Email', 'Category', 'Check-in', 'Check-out', 'Adults', 'Children', 'Assigned room', 'Amount', 'Status']];
    getFilteredBookings().forEach(b => {
      const cat = DB.category(b.categoryId);
      const room = b.assignedRoomId ? DB.room(b.assignedRoomId) : null;
      rows.push([
        b.reference, b.guestName, b.guestPhone, b.guestEmail,
        cat ? cat.name : '', b.checkIn, b.checkOut, b.adults, b.children,
        room ? room.number : '', b.amount, b.status
      ]);
    });
    exportCSV('bookings.csv', rows);
    toast('Bookings exported');
  });

  renderBookingRows();
  if (window.lucide) lucide.createIcons();
}

function getFilteredBookings() {
  const q = bookingFilters.q.trim().toLowerCase();
  let list = DB.bookings().slice();

  if (q) {
    list = list.filter(b =>
      b.reference.toLowerCase().includes(q) ||
      b.guestName.toLowerCase().includes(q)
    );
  }
  if (bookingFilters.status !== 'all') list = list.filter(b => b.status === bookingFilters.status);
  if (bookingFilters.category !== 'all') list = list.filter(b => b.categoryId === bookingFilters.category);
  if (bookingFilters.checkIn) list = list.filter(b => b.checkIn === bookingFilters.checkIn);

  list.sort((a, b) => String(b.reference).localeCompare(String(a.reference)));
  return list;
}

function renderBookingRows() {
  const tbody = document.getElementById('bookingTableBody');
  if (!tbody) return;
  const list = getFilteredBookings();
  const pagination = paginateList(list, bookingPage);
  bookingPage = pagination.currentPage;

  const countEl = document.getElementById('bookingCount');
  if (countEl) countEl.textContent = list.length + (list.length === 1 ? ' booking' : ' bookings');

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="9">${emptyState('No bookings found', 'Try adjusting your search or filters.')}</td></tr>`;
    renderTablePagination('bookingPagination', pagination, () => {});
    if (window.lucide) lucide.createIcons();
    return;
  }

  tbody.innerHTML = pagination.items.map(b => {
    const cat = DB.category(b.categoryId);
    const room = b.assignedRoomId ? DB.room(b.assignedRoomId) : null;
    const guests = `${b.adults} adult${b.adults === 1 ? '' : 's'}${b.children ? `, ${b.children} child${b.children === 1 ? '' : 'ren'}` : ''}`;
    const actions = b.status === 'Pending'
      ? `<button class="btn btn-ghost btn-sm" data-action="view" data-id="${b.id}">View</button>
         <button class="btn btn-primary btn-sm" data-action="approve" data-id="${b.id}">Approve</button>
         <button class="btn btn-danger btn-sm" data-action="reject" data-id="${b.id}">Reject</button>`
      : `<button class="btn btn-ghost btn-sm" data-action="view" data-id="${b.id}">View</button>`;

    return `
      <tr>
        <td>
          <div class="cell-main">${escapeHtml(b.reference)}</div>
          <div class="cell-sub">${fmtDateShort(b.createdAt)}</div>
        </td>
        <td>
          <div class="cell-main">${escapeHtml(b.guestName)}</div>
          <div class="cell-sub">${escapeHtml(b.guestPhone)}</div>
        </td>
        <td>
          <div class="cell-main">${fmtDate(b.checkIn)}</div>
          <div class="cell-sub">to ${fmtDate(b.checkOut)}</div>
        </td>
        <td>${guests}</td>
        <td>${escapeHtml(cat ? cat.name : '—')}</td>
        <td>${room ? `Room ${escapeHtml(room.number)}` : '<span style="color:var(--text-2)">Not assigned</span>'}</td>
        <td>${fmtCurrency(b.amount)}</td>
        <td>${statusBadge(b.status)}</td>
        <td><div class="row-actions">${actions}</div></td>
      </tr>
    `;
  }).join('');

  renderTablePagination('bookingPagination', pagination, page => {
    bookingPage = page;
    renderBookingRows();
  });

  tbody.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;

    if (action === 'view') openBookingDetails(id);
    else if (action === 'approve') openApproveModal(id);
    else if (action === 'reject') openRejectModal(id);
  });

  if (window.lucide) lucide.createIcons();
}

function openBookingDetails(id) {
  const b = DB.booking(id);
  if (!b) return;
  const cat = DB.category(b.categoryId);
  const room = b.assignedRoomId ? DB.room(b.assignedRoomId) : null;

  openDrawer(`
    <div class="drawer-head">
      <div>
        <div class="eyebrow">BOOKING</div>
        <h3>${escapeHtml(b.reference)}</h3>
      </div>
      <button class="icon-btn" onclick="closeDrawer()"><i data-lucide="x"></i></button>
    </div>
    <div class="drawer-body">
      <div class="detail-grid">
        <div class="detail-item"><label>Guest</label><div>${escapeHtml(b.guestName)}</div></div>
        <div class="detail-item"><label>Status</label><div>${statusBadge(b.status)}</div></div>
        <div class="detail-item"><label>Phone</label><div>${escapeHtml(b.guestPhone)}</div></div>
        <div class="detail-item"><label>Email</label><div>${escapeHtml(b.guestEmail)}</div></div>
        <div class="detail-item"><label>Category</label><div>${escapeHtml(cat ? cat.name : '—')}</div></div>
        <div class="detail-item"><label>Assigned room</label><div>${room ? 'Room ' + escapeHtml(room.number) : 'Not assigned'}</div></div>
        <div class="detail-item"><label>Check-in</label><div>${fmtDate(b.checkIn)}</div></div>
        <div class="detail-item"><label>Check-out</label><div>${fmtDate(b.checkOut)}</div></div>
        <div class="detail-item"><label>Guests</label><div>${b.adults} adults${b.children ? ', ' + b.children + ' children' : ''}</div></div>
        <div class="detail-item"><label>Amount</label><div>${fmtCurrency(b.amount)}</div></div>
      </div>
      ${b.rejectionNote ? `<div>
        <h4 class="drawer-section-title">Rejection note</h4>
        <div class="message-box">${escapeHtml(b.rejectionNote)}</div>
      </div>` : ''}
      ${b.status === 'Pending' ? `
        <div class="row-actions">
          <button class="btn btn-primary" data-action="approve" data-id="${b.id}"><i data-lucide="check"></i> Approve booking</button>
          <button class="btn btn-danger" data-action="reject" data-id="${b.id}"><i data-lucide="x"></i> Reject booking</button>
        </div>
      ` : ''}
    </div>
  `);

  const box = document.getElementById('drawerBox');
  box.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      if (action === 'approve') { closeDrawer(); openApproveModal(id); }
      else if (action === 'reject') { closeDrawer(); openRejectModal(id); }
    });
  });
}

function openApproveModal(id) {
  const b = DB.booking(id);
  if (!b) return;
  const eligible = DB.eligibleRoomsFor(b);
  const cat = DB.category(b.categoryId);

  openModal(`
    <div class="modal-head">
      <h3>Approve booking</h3>
      <button class="icon-btn" onclick="closeModal()"><i data-lucide="x"></i></button>
    </div>
    <div class="modal-body">
      <div class="summary-box">
        <div class="summary-row"><span>Guest</span><strong>${escapeHtml(b.guestName)}</strong></div>
        <div class="summary-row"><span>Reference</span><strong>${escapeHtml(b.reference)}</strong></div>
        <div class="summary-row"><span>Category</span><strong>${escapeHtml(cat ? cat.name : '—')}</strong></div>
        <div class="summary-row"><span>Stay</span><strong>${fmtDate(b.checkIn)} → ${fmtDate(b.checkOut)}</strong></div>
        <div class="summary-row"><span>Guests</span><strong>${b.adults} adults${b.children ? ', ' + b.children + ' children' : ''}</strong></div>
      </div>
      <div class="field">
        <label>Assign a physical room <span class="req">*</span></label>
        <div id="roomOptions"></div>
        <div class="field-error" id="roomError"></div>
      </div>
      ${eligible.length === 0 ? `<div class="notice">No eligible rooms are currently available for these dates and guest count. Free up a room or reject the request.</div>` : ''}
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" id="confirmApproveBtn" ${eligible.length === 0 ? 'disabled' : ''}>Confirm booking</button>
    </div>
  `);

  const optionsEl = document.getElementById('roomOptions');
  if (eligible.length) {
    optionsEl.innerHTML = eligible.map(r => {
      const rc = DB.category(r.categoryId);
      return `
        <label class="room-option">
          <input type="radio" name="roomChoice" value="${r.id}" />
          <div class="room-option-body">
            <div class="room-option-title">Room ${escapeHtml(r.number)} <span class="room-option-cat">${escapeHtml(rc ? rc.name : '')}</span></div>
            <div class="room-option-sub">Floor ${r.floor} · ${fmtCurrency(r.price)}/night · ${r.maxAdults} adults${r.maxChildren ? ', ' + r.maxChildren + ' children' : ''}</div>
          </div>
        </label>
      `;
    }).join('');
  }

  document.getElementById('confirmApproveBtn').addEventListener('click', () => {
    const selected = document.querySelector('input[name="roomChoice"]:checked');
    if (!selected) {
      const err = document.getElementById('roomError');
      err.textContent = 'Please select a room to assign.';
      err.classList.add('show');
      return;
    }
    const room = DB.room(selected.value);
    if (!DB.isRoomEligible(room, b)) {
      toast('That room is no longer available. Please choose another.', 'error');
      return;
    }
    DB.approveBooking(b.id, room.id);
    closeModal();
    toast('Booking confirmed and room assigned');
    renderBookings();
    refreshLayout();
  });

  if (window.lucide) lucide.createIcons();
}

function openRejectModal(id) {
  const b = DB.booking(id);
  if (!b) return;

  openModal(`
    <div class="modal-head">
      <h3>Reject booking</h3>
      <button class="icon-btn" onclick="closeModal()"><i data-lucide="x"></i></button>
    </div>
    <div class="modal-body">
      <p class="modal-text">You are about to reject the booking request from <strong>${escapeHtml(b.guestName)}</strong> (${escapeHtml(b.reference)}).</p>
      <div class="field">
        <label>Rejection note <span class="optional">(optional)</span></label>
        <textarea class="textarea" id="rejectNote" rows="3" placeholder="Reason for rejection — visible to admins only"></textarea>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn btn-danger" id="confirmRejectBtn">Reject booking</button>
    </div>
  `);

  document.getElementById('confirmRejectBtn').addEventListener('click', () => {
    const note = document.getElementById('rejectNote').value.trim();
    DB.rejectBooking(b.id, note);
    closeModal();
    toast('Booking rejected');
    renderBookings();
    refreshLayout();
  });

  if (window.lucide) lucide.createIcons();
}