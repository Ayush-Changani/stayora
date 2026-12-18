initLayout('enquiries', 'Enquiries');

let enquiryFilters = { q: '', status: 'all' };
let enquiryPage = 1;
renderEnquiries();

function renderEnquiries() {
  const content = document.getElementById('content');
  const all = DB.enquiries();
  const pending = all.filter(e => e.status === 'Pending').length;
  const approved = all.filter(e => e.status === 'Approved').length;
  const rejected = all.filter(e => e.status === 'Rejected').length;

  content.innerHTML = `
    <div class="page-head">
      <div>
        <div class="eyebrow">GUEST COMMUNICATION</div>
        <h1 class="page-title">Enquiries</h1>
        <p class="page-sub">Read and track messages sent through your website.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-ghost" id="exportEnquiriesBtn"><i data-lucide="download"></i> Export CSV</button>
      </div>
    </div>
    <div class="stat-grid">
      ${statCardHTML({ label: 'Total enquiries', value: all.length, desc: 'All guest messages', icon: 'mail', tint: 'neutral' })}
      ${statCardHTML({ label: 'Pending', value: pending, desc: 'Not yet reviewed', icon: 'clock', tint: 'amber' })}
      ${statCardHTML({ label: 'Approved', value: approved, desc: 'Successfully handled', icon: 'check-circle-2', tint: 'sage' })}
      ${statCardHTML({ label: 'Rejected', value: rejected, desc: 'Declined enquiries', icon: 'x-circle', tint: 'terracotta' })}
    </div>

    <div class="toolbar">
      <div class="search-box">
        <i data-lucide="search"></i>
        <input id="enquirySearch" class="input search-input" placeholder="Search name, email or subject..." value="${escapeHtml(enquiryFilters.q)}" />
      </div>
      <select id="enquiryStatusFilter" class="select filter-select">
        <option value="all">All statuses</option>
        ${['Pending', 'Approved', 'Rejected'].map(s => `<option value="${s}">${s}</option>`).join('')}
      </select>
      <div class="toolbar-count" id="enquiryCount"></div>
    </div>

    <div class="table-wrap">
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Guest</th><th>Subject</th><th>Contact</th><th>Received</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody id="enquiryTableBody"></tbody>
        </table>
      </div>
      <div class="pagination" id="enquiryPagination"></div>
    </div>
  `;

  document.getElementById('enquiryStatusFilter').value = enquiryFilters.status;

  document.getElementById('enquirySearch').addEventListener('input', debounce(e => {
    enquiryFilters.q = e.target.value;
    enquiryPage = 1;
    renderEnquiryRows();
  }, 120));
  document.getElementById('enquiryStatusFilter').addEventListener('change', e => {
    enquiryFilters.status = e.target.value;
    enquiryPage = 1;
    renderEnquiryRows();
  });

  document.getElementById('exportEnquiriesBtn').addEventListener('click', () => {
    const rows = [['Name', 'Email', 'Phone', 'Subject', 'Message', 'Received', 'Status', 'Admin note']];
    getFilteredEnquiries().forEach(e => {
      rows.push([e.name, e.email, e.phone, e.subject, e.message, e.date, e.status, e.adminNote]);
    });
    exportCSV('enquiries.csv', rows);
    toast('Enquiries exported');
  });

  renderEnquiryRows();
  if (window.lucide) lucide.createIcons();
}

function getFilteredEnquiries() {
  const q = enquiryFilters.q.trim().toLowerCase();
  let list = DB.enquiries().slice();

  if (q) {
    list = list.filter(e =>
      e.name.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.subject.toLowerCase().includes(q)
    );
  }
  if (enquiryFilters.status !== 'all') list = list.filter(e => e.status === enquiryFilters.status);

  list.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return list;
}

function renderEnquiryRows() {
  const tbody = document.getElementById('enquiryTableBody');
  if (!tbody) return;
  const list = getFilteredEnquiries();
  const pagination = paginateList(list, enquiryPage);
  enquiryPage = pagination.currentPage;

  const countEl = document.getElementById('enquiryCount');
  if (countEl) countEl.textContent = list.length + (list.length === 1 ? ' enquiry' : ' enquiries');

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="6">${emptyState('No enquiries found', 'Try adjusting your search or filters.')}</td></tr>`;
    renderTablePagination('enquiryPagination', pagination, () => {});
    if (window.lucide) lucide.createIcons();
    return;
  }

  tbody.innerHTML = pagination.items.map(e => {
    const actions = e.status === 'Pending'
      ? `<button class="btn btn-ghost btn-sm" data-action="view" data-id="${e.id}">View</button>
         <button class="btn btn-primary btn-sm" data-action="approve" data-id="${e.id}">Approve</button>
         <button class="btn btn-danger btn-sm" data-action="reject" data-id="${e.id}">Reject</button>`
      : `<button class="btn btn-ghost btn-sm" data-action="view" data-id="${e.id}">View</button>`;

    return `
      <tr>
        <td>
          <div class="cell-main">${escapeHtml(e.name)}</div>
          <div class="cell-sub">${escapeHtml(e.email)}</div>
        </td>
        <td class="cell-desc">${escapeHtml(e.subject)}</td>
        <td>${escapeHtml(e.phone)}</td>
        <td>${fmtDate(e.date)}</td>
        <td>${statusBadge(e.status)}</td>
        <td><div class="row-actions">${actions}</div></td>
      </tr>
    `;
  }).join('');

  renderTablePagination('enquiryPagination', pagination, page => {
    enquiryPage = page;
    renderEnquiryRows();
  });

  tbody.addEventListener('click', ev => {
    const btn = ev.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;

    if (action === 'view') openEnquiryDetails(id);
    else if (action === 'approve') confirmEnquiryStatus(id, 'Approved');
    else if (action === 'reject') confirmEnquiryStatus(id, 'Rejected');
  });

  if (window.lucide) lucide.createIcons();
}

function confirmEnquiryStatus(id, status) {
  const e = DB.enquiry(id);
  if (!e) return;
  const isApprove = status === 'Approved';

  openConfirm({
    title: isApprove ? 'Approve enquiry?' : 'Reject enquiry?',
    message: `Mark the enquiry from <strong>${escapeHtml(e.name)}</strong> — “${escapeHtml(e.subject)}” — as <strong>${status}</strong>?`,
    confirmLabel: isApprove ? 'Approve enquiry' : 'Reject enquiry',
    danger: !isApprove,
    onConfirm: () => {
      DB.setEnquiryStatus(id, status);
      toast(isApprove ? 'Enquiry approved' : 'Enquiry rejected');
      renderEnquiries();
      refreshLayout();
    }
  });
}

function openEnquiryDetails(id) {
  const e = DB.enquiry(id);
  if (!e) return;

  openDrawer(`
    <div class="drawer-head">
      <div>
        <div class="eyebrow">ENQUIRY</div>
        <h3>${escapeHtml(e.subject)}</h3>
      </div>
      <button class="icon-btn" onclick="closeDrawer()"><i data-lucide="x"></i></button>
    </div>
    <div class="drawer-body">
      <div class="detail-grid">
        <div class="detail-item"><label>Guest</label><div>${escapeHtml(e.name)}</div></div>
        <div class="detail-item"><label>Status</label><div>${statusBadge(e.status)}</div></div>
        <div class="detail-item"><label>Email</label><div>${escapeHtml(e.email)}</div></div>
        <div class="detail-item"><label>Phone</label><div>${escapeHtml(e.phone)}</div></div>
        <div class="detail-item"><label>Received</label><div>${fmtDate(e.date)}</div></div>
      </div>

      <div>
        <h4 class="drawer-section-title">Message</h4>
        <div class="message-box">${escapeHtml(e.message)}</div>
      </div>

      <div>
        <h4 class="drawer-section-title">Internal admin note</h4>
        <textarea class="textarea" id="adminNote" rows="3" placeholder="Add an internal note — not visible to guests">${escapeHtml(e.adminNote || '')}</textarea>
        <div class="row-actions" style="margin-top:10px">
          <button class="btn btn-ghost btn-sm" id="saveNoteBtn">Save note</button>
        </div>
      </div>

      ${e.status === 'Pending' ? `
        <div class="row-actions">
          <button class="btn btn-primary" data-action="approve" data-id="${e.id}"><i data-lucide="check"></i> Approve enquiry</button>
          <button class="btn btn-danger" data-action="reject" data-id="${e.id}"><i data-lucide="x"></i> Reject enquiry</button>
        </div>
      ` : ''}
    </div>
  `);

  document.getElementById('saveNoteBtn').addEventListener('click', () => {
    const note = document.getElementById('adminNote').value.trim();
    DB.setEnquiryNote(id, note);
    toast('Note saved');
  });

  const box = document.getElementById('drawerBox');
  box.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      closeDrawer();
      confirmEnquiryStatus(id, action === 'approve' ? 'Approved' : 'Rejected');
    });
  });
}