initLayout('categories', 'Categories');

let catFilters = { q: '', status: 'all' };
let catPage = 1;
renderCategories();

function renderCategories() {
  const content = document.getElementById('content');
  const all = DB.categories();
  const activeCount = all.filter(c => c.active).length;
  const inactiveCount = all.filter(c => !c.active).length;
  const totalRooms = all.reduce((sum, c) => sum + DB.roomCountForCategory(c.id), 0);

  content.innerHTML = `
    <div class="page-head">
      <div>
        <div class="eyebrow">INVENTORY</div>
        <h1 class="page-title">Room Categories</h1>
        <p class="page-sub">Organise room types and control what is available for booking.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" id="addCategoryBtn"><i data-lucide="plus"></i> Add category</button>
      </div>
    </div>
    <div class="stat-grid">
      ${statCardHTML({ label: 'Total categories', value: all.length, desc: 'Room types configured', icon: 'tags', tint: 'neutral' })}
      ${statCardHTML({ label: 'Active', value: activeCount, desc: 'Available for new bookings', icon: 'check-circle-2', tint: 'sage' })}
      ${statCardHTML({ label: 'Inactive', value: inactiveCount, desc: 'Hidden from new bookings', icon: 'ban', tint: 'terracotta' })}
      ${statCardHTML({ label: 'Rooms assigned', value: totalRooms, desc: 'Physical rooms across categories', icon: 'bed-double', tint: 'amber' })}
    </div>

    <div class="toolbar">
      <div class="search-box">
        <i data-lucide="search"></i>
        <input id="catSearch" class="input search-input" placeholder="Search categories..." value="${escapeHtml(catFilters.q)}" />
      </div>
      <select id="catStatusFilter" class="select filter-select">
        <option value="all">All statuses</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
      <div class="toolbar-count" id="catCount"></div>
    </div>

    <div class="table-wrap">
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Category</th><th>Description</th><th>Rooms</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody id="catTableBody"></tbody>
        </table>
      </div>
      <div class="pagination" id="catPagination"></div>
    </div>
  `;

  document.getElementById('catStatusFilter').value = catFilters.status;

  document.getElementById('addCategoryBtn').addEventListener('click', () => openCategoryForm());
  document.getElementById('catSearch').addEventListener('input', debounce(e => {
    catFilters.q = e.target.value;
    catPage = 1;
    renderCatRows();
  }, 120));
  document.getElementById('catStatusFilter').addEventListener('change', e => {
    catFilters.status = e.target.value;
    catPage = 1;
    renderCatRows();
  });

  renderCatRows();
  if (window.lucide) lucide.createIcons();
}

function renderCatRows() {
  const tbody = document.getElementById('catTableBody');
  if (!tbody) return;
  const q = catFilters.q.trim().toLowerCase();
  let list = DB.categories().slice();

  if (q) list = list.filter(c => (c.name + ' ' + (c.description || '')).toLowerCase().includes(q));
  if (catFilters.status !== 'all') {
    list = list.filter(c => catFilters.status === 'active' ? c.active : !c.active);
  }
  const pagination = paginateList(list, catPage);
  catPage = pagination.currentPage;

  const countEl = document.getElementById('catCount');
  if (countEl) countEl.textContent = list.length + (list.length === 1 ? ' category' : ' categories');

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="5">${emptyState('No categories found', 'Try adjusting your search or filters.')}</td></tr>`;
    renderTablePagination('catPagination', pagination, () => {});
    if (window.lucide) lucide.createIcons();
    return;
  }

  tbody.innerHTML = pagination.items.map(c => {
    const roomCount = DB.roomCountForCategory(c.id);
    return `
      <tr>
        <td>
          <div class="cell-main">${escapeHtml(c.name)}</div>
          <div class="cell-sub">${escapeHtml(c.id)}</div>
        </td>
        <td class="cell-desc">${escapeHtml(c.description || '—')}</td>
        <td><span class="count-pill">${roomCount} room${roomCount === 1 ? '' : 's'}</span></td>
        <td>${statusBadge(c.active ? 'Active' : 'Inactive')}</td>
        <td>
          <div class="row-actions">
            <button class="btn btn-ghost btn-sm" data-action="edit" data-id="${c.id}">Edit</button>
            <button class="btn btn-ghost btn-sm" data-action="toggle" data-id="${c.id}">${c.active ? 'Deactivate' : 'Activate'}</button>
            <button class="btn btn-danger btn-sm" data-action="delete" data-id="${c.id}"><i data-lucide="trash-2"></i></button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  renderTablePagination('catPagination', pagination, page => {
    catPage = page;
    renderCatRows();
  });

  tbody.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;

    if (action === 'edit') {
      openCategoryForm(id);
    } else if (action === 'toggle') {
      const c = DB.category(id);
      const newActive = !c.active;
      DB.setCategoryActive(id, newActive);
      toast(newActive ? 'Category activated' : 'Category deactivated');
      renderCategories();
    } else if (action === 'delete') {
      handleDeleteCategory(id);
    }
  });

  if (window.lucide) lucide.createIcons();
}

function handleDeleteCategory(id) {
  const c = DB.category(id);
  if (!c) return;
  const rooms = DB.roomCountForCategory(id);
  const bookings = DB.bookingCountForCategory(id);

  if (rooms > 0 || bookings > 0) {
    openModal(`
      <div class="modal-head">
        <h3>Category cannot be deleted</h3>
        <button class="icon-btn" onclick="closeModal()"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">
        <p class="modal-text"><strong>${escapeHtml(c.name)}</strong> is linked to ${rooms} room${rooms === 1 ? '' : 's'} and ${bookings} booking${bookings === 1 ? '' : 's'}. It cannot be removed while records still reference it.</p>
        <p class="modal-text">You can deactivate the category instead to hide it from new bookings.</p>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" id="deactivateBtn">Deactivate category</button>
      </div>
    `);
    document.getElementById('deactivateBtn').addEventListener('click', () => {
      DB.setCategoryActive(id, false);
      closeModal();
      toast('Category deactivated');
      renderCategories();
    });
    if (window.lucide) lucide.createIcons();
    return;
  }

  openConfirm({
    title: 'Delete category?',
    message: `Are you sure you want to permanently delete <strong>${escapeHtml(c.name)}</strong>? This action cannot be undone.`,
    confirmLabel: 'Delete category',
    danger: true,
    onConfirm: () => {
      DB.deleteCategory(id);
      toast('Category deleted');
      renderCategories();
    }
  });
}

function openCategoryForm(id) {
  const c = id ? DB.category(id) : null;

  openModal(`
    <div class="modal-head">
      <h3>${c ? 'Edit category' : 'Add category'}</h3>
      <button class="icon-btn" onclick="closeModal()"><i data-lucide="x"></i></button>
    </div>
    <form class="modal-body" id="categoryForm" novalidate onsubmit="event.preventDefault()">
      <div class="field">
        <label>Category Name <span class="req">*</span></label>
        <input class="input" name="name" value="${c ? escapeHtml(c.name) : ''}" placeholder="e.g. Deluxe" />
        <div class="field-error"></div>
      </div>
      <div class="field">
        <label>Description</label>
        <textarea class="textarea" name="description" rows="3" placeholder="Short description of the room type">${c ? escapeHtml(c.description || '') : ''}</textarea>
      </div>
      <label class="checkbox-row">
        <input type="checkbox" name="active" ${!c || c.active ? 'checked' : ''} />
        <span>Active — available for new bookings</span>
      </label>
    </form>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" id="saveCategoryBtn">${c ? 'Save changes' : 'Create category'}</button>
    </div>
  `);

  const form = document.getElementById('categoryForm');
  const f = form.elements;
  const nameInput = f['name'];

  const validateName = () => {
    const val = nameInput.value.trim();
    if (!val) { setFieldError(nameInput, 'Category name is required.'); return false; }
    if (val.length < 2) { setFieldError(nameInput, 'Name must be at least 2 characters.'); return false; }
    const dup = DB.categories().some(x => x.name.toLowerCase() === val.toLowerCase() && x.id !== id);
    if (dup) { setFieldError(nameInput, 'A category with this name already exists.'); return false; }
    clearFieldError(nameInput);
    return true;
  };

  nameInput.addEventListener('blur', validateName);
  nameInput.addEventListener('input', () => clearFieldError(nameInput));

  document.getElementById('saveCategoryBtn').addEventListener('click', () => {
    if (!validateName()) return;
    const data = {
      name: nameInput.value.trim(),
      description: f['description'].value.trim(),
      active: f['active'].checked
    };
    DB.saveCategory(data, id);
    closeModal();
    toast(id ? 'Category updated' : 'Category created');
    renderCategories();
  });

  if (window.lucide) lucide.createIcons();
}