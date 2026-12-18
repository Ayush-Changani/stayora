function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function fmtCurrency(n) { return '₹' + Number(n).toLocaleString('en-IN'); }

function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function fmtDateShort(iso) {
  if (!iso) return '—';
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
}

function initials(name) {
  return String(name || '').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

const BADGE_MAP = {
  'Pending': 'warning', 'Confirmed': 'success', 'Completed': 'info',
  'Rejected': 'error', 'Cancelled': 'neutral', 'Approved': 'success',
  'Available': 'success', 'Maintenance': 'warning', 'Inactive': 'error',
  'Active': 'success', 'Yes': 'success', 'No': 'neutral'
};

function statusBadge(status) {
  const type = BADGE_MAP[status] || 'neutral';
  return `<span class="badge ${type}"><span class="dot"></span>${escapeHtml(status)}</span>`;
}

function emptyState(title, sub = '') {
  return `<div class="empty-state">
    <i data-lucide="inbox"></i>
    <div class="empty-title">${escapeHtml(title)}</div>
    ${sub ? `<div class="empty-sub">${escapeHtml(sub)}</div>` : ''}
  </div>`;
}

/* ---------- Overlays ---------- */
function ensureOverlays() {
  if (document.getElementById('modalRoot')) return;
  const div = document.createElement('div');
  div.id = 'modalRoot';
  div.innerHTML = `
    <div class="modal-overlay" id="modalOverlay"><div class="modal" id="modalBox"></div></div>
    <div class="drawer-overlay" id="drawerOverlay"></div>
    <div class="drawer" id="drawerBox"></div>
    <div class="toast-container" id="toastContainer"></div>
  `;
  document.body.appendChild(div);

  div.querySelector('#modalOverlay').addEventListener('click', e => {
    if (e.target.id === 'modalOverlay') closeModal();
  });
  div.querySelector('#drawerOverlay').addEventListener('click', closeDrawer);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closeDrawer(); }
  });
}

function openModal(html) {
  ensureOverlays();
  document.getElementById('modalBox').innerHTML = html;
  document.getElementById('modalOverlay').classList.add('open');
  if (window.lucide) lucide.createIcons();
}

function closeModal() {
  const o = document.getElementById('modalOverlay');
  if (o) o.classList.remove('open');
}

function openDrawer(html) {
  ensureOverlays();
  const box = document.getElementById('drawerBox');
  box.innerHTML = html;
  box.classList.add('open');
  document.getElementById('drawerOverlay').classList.add('open');
  if (window.lucide) lucide.createIcons();
}

function closeDrawer() {
  const box = document.getElementById('drawerBox');
  const ov = document.getElementById('drawerOverlay');
  if (box) box.classList.remove('open');
  if (ov) ov.classList.remove('open');
}

function openConfirm({ title, message, confirmLabel = 'Confirm', danger = false, onConfirm }) {
  openModal(`
    <div class="modal-head">
      <h3>${escapeHtml(title)}</h3>
      <button class="icon-btn" onclick="closeModal()"><i data-lucide="x"></i></button>
    </div>
    <div class="modal-body">
      <p class="modal-text">${message}</p>
    </div>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="confirmActionBtn">${escapeHtml(confirmLabel)}</button>
    </div>
  `);
  document.getElementById('confirmActionBtn').addEventListener('click', () => {
    closeModal();
    if (onConfirm) onConfirm();
  });
}

/* ---------- Toast ---------- */
function toast(message, type = 'success') {
  ensureOverlays();
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  const icon = type === 'error' ? 'alert-circle' : type === 'info' ? 'info' : 'check-circle-2';
  el.innerHTML = `<i data-lucide="${icon}"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(el);
  if (window.lucide) lucide.createIcons();
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => el.remove(), 250);
  }, 2600);
}

/* ---------- Validation helpers ---------- */
function setFieldError(input, message) {
  const field = input.closest('.field');
  if (!field) return;
  input.classList.add('invalid');
  const err = field.querySelector('.field-error');
  if (err) { err.textContent = message; err.classList.add('show'); }
}

function clearFieldError(input) {
  const field = input.closest('.field');
  if (!field) return;
  input.classList.remove('invalid');
  const err = field.querySelector('.field-error');
  if (err) { err.classList.remove('show'); }
}

/* ---------- Stat card helper ---------- */
function statCardHTML({ label, value, desc, icon, tint = 'neutral', animate = false }) {
  return `
    <div class="stat-card ${tint}">
      <div class="stat-top">
        <span class="stat-label">${escapeHtml(label)}</span>
        <span class="stat-icon"><i data-lucide="${icon}"></i></span>
      </div>
      <div class="stat-value" ${animate ? `data-count="${value}"` : ''}>${animate ? 0 : value}</div>
      <div class="stat-desc">${escapeHtml(desc)}</div>
    </div>
  `;
}

function animateCounter(el, target, duration = 900) {
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

function initStatCounters(root = document) {
  root.querySelectorAll('.stat-value[data-count]').forEach(el => {
    animateCounter(el, parseInt(el.dataset.count, 10));
  });
}

/* ---------- CSV ---------- */
function exportCSV(filename, rows) {
  const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function debounce(fn, ms = 150) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

function paginateList(list, page, pageSize = 5) {
  const totalRows = list.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const start = (currentPage - 1) * pageSize;
  return {
    items: list.slice(start, start + pageSize),
    currentPage,
    totalPages,
    totalRows,
    start: totalRows ? start + 1 : 0,
    end: Math.min(start + pageSize, totalRows)
  };
}

function renderTablePagination(containerId, pagination, onPageChange) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (!pagination.totalRows) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <div class="pagination-info">
      Showing ${pagination.start}-${pagination.end} of ${pagination.totalRows}
    </div>
    <div class="pagination-actions">
      <button class="pagination-btn" data-page="${pagination.currentPage - 1}" ${pagination.currentPage === 1 ? 'disabled' : ''}>
        <i data-lucide="chevron-left"></i> Previous
      </button>
      <span class="pagination-page">Page ${pagination.currentPage} of ${pagination.totalPages}</span>
      <button class="pagination-btn" data-page="${pagination.currentPage + 1}" ${pagination.currentPage === pagination.totalPages ? 'disabled' : ''}>
        Next <i data-lucide="chevron-right"></i>
      </button>
    </div>
  `;

  container.onclick = e => {
    const button = e.target.closest('[data-page]');
    if (!button || button.disabled) return;
    onPageChange(parseInt(button.dataset.page, 10));
  };
  if (window.lucide) lucide.createIcons();
}