initLayout('rooms', 'Rooms');

let roomFilters = { q: '', status: 'all', category: 'all' };
let roomPage = 1;
renderRooms();

function renderRooms() {
  const content = document.getElementById('content');
  const s = DB.stats();
  const cats = DB.categories();

  content.innerHTML = `
    <div class="page-head">
      <div>
        <div class="eyebrow">INVENTORY</div>
        <h1 class="page-title">Rooms</h1>
        <p class="page-sub">Manage physical rooms, pricing and availability.</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" id="addRoomBtn"><i data-lucide="plus"></i> Add room</button>
      </div>
    </div>
    <div class="stat-grid">
      ${statCardHTML({ label: 'Total rooms', value: s.totalRooms, desc: 'Across all categories', icon: 'bed-double', tint: 'neutral' })}
      ${statCardHTML({ label: 'Available', value: s.availableRooms, desc: 'Operational and ready', icon: 'check-circle-2', tint: 'sage' })}
      ${statCardHTML({ label: 'Maintenance', value: s.maintenanceRooms, desc: 'Temporarily unavailable', icon: 'wrench', tint: 'amber' })}
      ${statCardHTML({ label: 'Inactive', value: s.inactiveRooms, desc: 'Not published for booking', icon: 'ban', tint: 'terracotta' })}
    </div>

    <div class="toolbar">
      <div class="search-box">
        <i data-lucide="search"></i>
        <input id="roomSearch" class="input search-input" placeholder="Search room number..." value="${escapeHtml(roomFilters.q)}" />
      </div>
      <select id="roomStatusFilter" class="select filter-select">
        <option value="all">All statuses</option>
        <option value="Available">Available</option>
        <option value="Maintenance">Maintenance</option>
        <option value="Inactive">Inactive</option>
      </select>
      <select id="roomCategoryFilter" class="select filter-select">
        <option value="all">All categories</option>
        ${cats.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}
      </select>
      <div class="toolbar-count" id="roomCount"></div>
    </div>

    <div class="table-wrap">
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Room</th><th>Category</th><th>Floor</th><th>Price / night</th>
              <th>Capacity</th><th>Status</th><th>Published</th><th>Actions</th>
            </tr>
          </thead>
          <tbody id="roomTableBody"></tbody>
        </table>
      </div>
      <div class="pagination" id="roomPagination"></div>
    </div>
  `;

  document.getElementById('roomStatusFilter').value = roomFilters.status;
  document.getElementById('roomCategoryFilter').value = roomFilters.category;

  document.getElementById('addRoomBtn').addEventListener('click', () => openRoomForm());
  document.getElementById('roomSearch').addEventListener('input', debounce(e => {
    roomFilters.q = e.target.value;
    roomPage = 1;
    renderRoomRows();
  }, 120));
  document.getElementById('roomStatusFilter').addEventListener('change', e => {
    roomFilters.status = e.target.value;
    roomPage = 1;
    renderRoomRows();
  });
  document.getElementById('roomCategoryFilter').addEventListener('change', e => {
    roomFilters.category = e.target.value;
    roomPage = 1;
    renderRoomRows();
  });

  renderRoomRows();
  if (window.lucide) lucide.createIcons();
}

function renderRoomRows() {
  const tbody = document.getElementById('roomTableBody');
  if (!tbody) return;
  const q = roomFilters.q.trim().toLowerCase();
  let list = DB.rooms().slice();

  if (q) list = list.filter(r => r.number.toLowerCase().includes(q));
  if (roomFilters.status !== 'all') list = list.filter(r => r.status === roomFilters.status);
  if (roomFilters.category !== 'all') list = list.filter(r => r.categoryId === roomFilters.category);

  list.sort((a, b) => String(a.number).localeCompare(String(b.number), undefined, { numeric: true }));
  const pagination = paginateList(list, roomPage);
  roomPage = pagination.currentPage;

  const countEl = document.getElementById('roomCount');
  if (countEl) countEl.textContent = list.length + (list.length === 1 ? ' room' : ' rooms');

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="8">${emptyState('No rooms found', 'Try adjusting your search or filters.')}</td></tr>`;
    renderTablePagination('roomPagination', pagination, () => {});
    if (window.lucide) lucide.createIcons();
    return;
  }

  tbody.innerHTML = pagination.items.map(r => {
    const cat = DB.category(r.categoryId);
    const capacity = `${r.maxAdults} adult${r.maxAdults === 1 ? '' : 's'}${r.maxChildren ? `, ${r.maxChildren} child${r.maxChildren === 1 ? '' : 'ren'}` : ''}`;
    return `
      <tr>
        <td>
          <div class="room-cell">
            <button class="room-thumb" data-action="image" data-id="${r.id}" title="Open room image">
              ${r.imageUrl
                ? `<img src="${escapeHtml(r.imageUrl)}" alt="Room ${escapeHtml(r.number)}" />`
                : '<span class="room-thumb-placeholder"><i data-lucide="image"></i></span>'}
            </button>
            <div>
              <div class="cell-main">Room ${escapeHtml(r.number)}</div>
              <div class="cell-sub">ID #${escapeHtml(r.id.toUpperCase())}</div>
            </div>
          </div>
        </td>
        <td>${escapeHtml(cat ? cat.name : '—')}</td>
        <td>Floor ${r.floor}</td>
        <td>${fmtCurrency(r.price)}</td>
        <td>${capacity}</td>
        <td>${statusBadge(r.status)}</td>
        <td>${statusBadge(r.published ? 'Yes' : 'No')}</td>
        <td>
          <div class="row-actions">
            <button class="icon-btn sm" data-action="view" data-id="${r.id}" title="View details"><i data-lucide="eye"></i></button>
            <button class="btn btn-ghost btn-sm" data-action="edit" data-id="${r.id}">Edit</button>
            <button class="btn btn-ghost btn-sm" data-action="toggle" data-id="${r.id}">${r.published ? 'Unpublish' : 'Publish'}</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  renderTablePagination('roomPagination', pagination, page => {
    roomPage = page;
    renderRoomRows();
  });

  tbody.onclick = e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;

    if (action === 'image') openRoomImage(id);
    else if (action === 'view') openRoomDetails(id);
    else if (action === 'edit') openRoomForm(id);
    else if (action === 'toggle') {
      DB.toggleRoomPublished(id);
      toast('Room publish status updated');
      renderRooms();
    }
  };

  if (window.lucide) lucide.createIcons();
}

function openRoomDetails(id) {
  const r = DB.room(id);
  if (!r) return;
  const cat = DB.category(r.categoryId);
  const related = DB.bookings()
    .filter(b => b.assignedRoomId === r.id)
    .sort((a, b) => String(b.checkIn).localeCompare(String(a.checkIn)));

  openDrawer(`
    <div class="drawer-head">
      <div>
        <div class="eyebrow">ROOM</div>
        <h3>Room ${escapeHtml(r.number)}</h3>
      </div>
      <button class="icon-btn" onclick="closeDrawer()"><i data-lucide="x"></i></button>
    </div>
    <div class="drawer-body">
      <div class="detail-grid">
        <div class="detail-item"><label>Category</label><div>${escapeHtml(cat ? cat.name : '—')}</div></div>
        <div class="detail-item"><label>Floor</label><div>Floor ${r.floor}</div></div>
        <div class="detail-item"><label>Price / night</label><div>${fmtCurrency(r.price)}</div></div>
        <div class="detail-item"><label>Capacity</label><div>${r.maxAdults} adults${r.maxChildren ? ', ' + r.maxChildren + ' children' : ''}</div></div>
        <div class="detail-item"><label>Operational status</label><div>${statusBadge(r.status)}</div></div>
        <div class="detail-item"><label>Published</label><div>${statusBadge(r.published ? 'Yes' : 'No')}</div></div>
      </div>
      <div>
        <h4 class="drawer-section-title">Assigned bookings</h4>
        ${related.length ? `<div class="mini-list">${related.map(b => `
          <div class="mini-row">
            <div class="mini-main">
              <div class="mini-title">${escapeHtml(b.guestName)}</div>
              <div class="mini-sub">${escapeHtml(b.reference)} · ${fmtDate(b.checkIn)} → ${fmtDate(b.checkOut)}</div>
            </div>
            ${statusBadge(b.status)}
          </div>
        `).join('')}</div>` : emptyState('No bookings assigned yet')}
      </div>
    </div>
  `);
}

function openRoomImage(id) {
  const r = DB.room(id);
  if (!r || !r.imageUrl) return;

  openModal(`
    <div class="modal-head">
      <h3>Room ${escapeHtml(r.number)} image</h3>
      <button class="icon-btn" onclick="closeModal()"><i data-lucide="x"></i></button>
    </div>
    <div class="image-viewer-body">
      <img src="${escapeHtml(r.imageUrl)}" alt="Room ${escapeHtml(r.number)}" />
    </div>
  `);
}

function openRoomForm(id) {
  const r = id ? DB.room(id) : null;
  const cats = DB.categories();
  const initialImageSource = r && r.imageUrl && r.imageUrl.startsWith('data:image/') ? 'upload' : 'url';

  openModal(`
    <div class="modal-head">
      <h3>${r ? 'Edit room' : 'Add room'}</h3>
      <button class="icon-btn" onclick="closeModal()"><i data-lucide="x"></i></button>
    </div>
    <form class="modal-body" id="roomForm" novalidate onsubmit="event.preventDefault()">
      <div class="form-row">
        <div class="field">
          <label>Room Number <span class="req">*</span></label>
          <input class="input" name="number" value="${r ? escapeHtml(r.number) : ''}" placeholder="e.g. 105" />
          <div class="field-error"></div>
        </div>
        <div class="field">
          <label>Floor <span class="req">*</span></label>
          <input class="input" name="floor" type="number" min="1" value="${r ? r.floor : 1}" />
          <div class="field-error"></div>
        </div>
      </div>
      <div class="field">
        <label>Room Category <span class="req">*</span></label>
        <select class="select" name="categoryId">
          <option value="">Select a category</option>
          ${cats.map(c => `<option value="${c.id}" ${r && r.categoryId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}${c.active ? '' : ' (inactive)'}</option>`).join('')}
        </select>
        <div class="field-error"></div>
      </div>
      <div class="field">
        <label>Room Image <span class="req">*</span></label>
        <div class="image-source-options">
          <label class="image-source-option">
            <input type="radio" name="imageSource" value="url" ${initialImageSource === 'url' ? 'checked' : ''} />
            <span>Image URL</span>
          </label>
          <label class="image-source-option">
            <input type="radio" name="imageSource" value="upload" ${initialImageSource === 'upload' ? 'checked' : ''} />
            <span>Upload file</span>
          </label>
        </div>
        <div id="roomImageUrlField" class="image-source-field" ${initialImageSource === 'upload' ? 'hidden' : ''}>
          <input class="input" id="roomImageUrl" name="imageUrl" type="url" value="${initialImageSource === 'url' && r && r.imageUrl ? escapeHtml(r.imageUrl) : ''}" placeholder="https://example.com/room.jpg" />
          <div class="field-error"></div>
        </div>
        <div id="roomImageUploadField" class="image-source-field" ${initialImageSource === 'url' ? 'hidden' : ''}>
          <input class="input file-input" id="roomImageFile" name="imageFile" type="file" accept="image/*" />
          <div class="field-error"></div>
          <div class="field-help">Choose a JPG, PNG, WEBP or other image file (max 2 MB).</div>
        </div>
      </div>
      <div class="form-row">
        <div class="field">
          <label>Price per night (₹) <span class="req">*</span></label>
          <input class="input" name="price" type="number" min="1" value="${r ? r.price : ''}" placeholder="3200" />
          <div class="field-error"></div>
        </div>
        <div class="field">
          <label>Operational Status <span class="req">*</span></label>
          <select class="select" name="status">
            ${['Available', 'Maintenance', 'Inactive'].map(s => `<option value="${s}" ${r && r.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
          <div class="field-error"></div>
        </div>
      </div>
      <div class="form-row">
        <div class="field">
          <label>Max Adults <span class="req">*</span></label>
          <input class="input" name="maxAdults" type="number" min="1" value="${r ? r.maxAdults : 2}" />
          <div class="field-error"></div>
        </div>
        <div class="field">
          <label>Max Children</label>
          <input class="input" name="maxChildren" type="number" min="0" value="${r ? r.maxChildren : 0}" />
          <div class="field-error"></div>
        </div>
      </div>
      <label class="checkbox-row">
        <input type="checkbox" name="published" ${!r || r.published ? 'checked' : ''} />
        <span>Published — visible on the public website</span>
      </label>
      <div class="room-card-preview">
        <div class="room-card-preview-label">Card preview</div>
        <div class="room-card-preview-content">
          <div class="room-card-preview-image">
            <img id="roomImagePreview" alt="Room preview" ${r && r.imageUrl ? `src="${escapeHtml(r.imageUrl)}"` : 'hidden'} />
            <div id="roomImagePlaceholder" class="room-image-placeholder" ${r && r.imageUrl ? 'hidden' : ''}>
              <i data-lucide="image"></i>
              <span>Room image preview</span>
            </div>
          </div>
          <div class="room-card-preview-details">
            <div class="room-card-preview-title" id="roomPreviewTitle">Room ${r ? escapeHtml(r.number) : 'preview'}</div>
            <div class="room-card-preview-status" id="roomPreviewStatus">${r ? statusBadge(r.status) : statusBadge('Available')}</div>
            <div class="room-card-preview-meta">
              <span id="roomPreviewCategory">${r ? escapeHtml(DB.category(r.categoryId)?.name || 'Room category') : 'Room category'}</span>
              <strong id="roomPreviewPrice">${r ? fmtCurrency(r.price) : '₹0'} / night</strong>
            </div>
          </div>
        </div>
      </div>
    </form>
    <div class="modal-foot">
      <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" id="saveRoomBtn">${r ? 'Save changes' : 'Create room'}</button>
    </div>
  `);

  const form = document.getElementById('roomForm');
  const f = form.elements;
  let uploadedImageDataUrl = initialImageSource === 'upload' && r && r.imageUrl ? r.imageUrl : '';
  let fileReadPending = false;

  function getImageSource() {
    return form.querySelector('input[name="imageSource"]:checked').value;
  }

  const validators = {
    number: () => {
      const el = f['number']; const v = el.value.trim();
      if (!v) { setFieldError(el, 'Room number is required.'); return false; }
      if (DB.rooms().some(x => x.number.toLowerCase() === v.toLowerCase() && x.id !== id)) {
        setFieldError(el, 'A room with this number already exists.'); return false;
      }
      clearFieldError(el); return true;
    },
    floor: () => {
      const el = f['floor']; const v = parseInt(el.value, 10);
      if (!el.value.trim() || isNaN(v) || v < 1) { setFieldError(el, 'Enter a valid floor number (1 or more).'); return false; }
      clearFieldError(el); return true;
    },
    categoryId: () => {
      const el = f['categoryId'];
      if (!el.value) { setFieldError(el, 'Please select a category.'); return false; }
      clearFieldError(el); return true;
    },
    imageUrl: () => {
      if (getImageSource() !== 'url') return true;
      const el = f['imageUrl']; const v = el.value.trim();
      if (!v) { setFieldError(el, 'Room image URL is required.'); return false; }
      try {
        const url = new URL(v);
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Invalid protocol');
      } catch (_) {
        setFieldError(el, 'Enter a valid http or https image URL.');
        return false;
      }
      clearFieldError(el); return true;
    },
    imageFile: () => {
      if (getImageSource() !== 'upload') return true;
      const el = f['imageFile'];
      if (fileReadPending) {
        setFieldError(el, 'Please wait for the image to finish loading.');
        return false;
      }
      if (!uploadedImageDataUrl) {
        setFieldError(el, 'Please choose an image file.');
        return false;
      }
      clearFieldError(el); return true;
    },
    price: () => {
      const el = f['price']; const v = parseInt(el.value, 10);
      if (!el.value.trim() || isNaN(v) || v <= 0) { setFieldError(el, 'Price must be greater than zero.'); return false; }
      clearFieldError(el); return true;
    },
    maxAdults: () => {
      const el = f['maxAdults']; const v = parseInt(el.value, 10);
      if (!el.value.trim() || isNaN(v) || v < 1) { setFieldError(el, 'At least 1 adult capacity is required.'); return false; }
      clearFieldError(el); return true;
    },
    maxChildren: () => {
      const el = f['maxChildren'];
      const v = el.value.trim() === '' ? 0 : parseInt(el.value, 10);
      if (isNaN(v) || v < 0) { setFieldError(el, 'Children capacity must be 0 or more.'); return false; }
      clearFieldError(el); return true;
    }
  };

  Object.keys(validators).forEach(name => {
    const el = f[name];
    if (!el) return;
    el.addEventListener('blur', validators[name]);
    el.addEventListener('input', () => clearFieldError(el));
    el.addEventListener('change', () => clearFieldError(el));
  });

  document.getElementById('saveRoomBtn').addEventListener('click', () => {
    let ok = true;
    Object.values(validators).forEach(v => { if (!v()) ok = false; });
    if (!ok) return;

    const data = {
      number: f['number'].value.trim(),
      floor: parseInt(f['floor'].value, 10),
      categoryId: f['categoryId'].value,
      price: parseInt(f['price'].value, 10),
      status: f['status'].value,
      maxAdults: parseInt(f['maxAdults'].value, 10),
      maxChildren: f['maxChildren'].value.trim() === '' ? 0 : parseInt(f['maxChildren'].value, 10),
      published: f['published'].checked,
      imageUrl: getImageSource() === 'url' ? f['imageUrl'].value.trim() : uploadedImageDataUrl
    };
    DB.saveRoom(data, id);
    closeModal();
    toast(id ? 'Room updated' : 'Room created');
    renderRooms();
  });

  const previewImage = document.getElementById('roomImagePreview');
  const previewPlaceholder = document.getElementById('roomImagePlaceholder');
  const previewTitle = document.getElementById('roomPreviewTitle');
  const previewStatus = document.getElementById('roomPreviewStatus');
  const previewCategory = document.getElementById('roomPreviewCategory');
  const previewPrice = document.getElementById('roomPreviewPrice');
  const urlField = document.getElementById('roomImageUrlField');
  const uploadField = document.getElementById('roomImageUploadField');

  function updateRoomPreview() {
    const number = f['number'].value.trim();
    const category = f['categoryId'].selectedOptions[0];
    const price = parseInt(f['price'].value, 10);
    const source = getImageSource();
    const imageUrl = source === 'url' ? f['imageUrl'].value.trim() : uploadedImageDataUrl;

    urlField.hidden = source !== 'url';
    uploadField.hidden = source !== 'upload';

    previewTitle.textContent = number ? `Room ${number}` : 'Room preview';
    previewStatus.innerHTML = statusBadge(f['status'].value);
    previewCategory.textContent = category && category.value ? category.textContent.replace(' (inactive)', '') : 'Room category';
    previewPrice.textContent = `${Number.isFinite(price) && price > 0 ? fmtCurrency(price) : '₹0'} / night`;

    previewImage.onerror = () => {
      previewImage.hidden = true;
      previewPlaceholder.hidden = false;
    };
    previewImage.onload = () => {
      previewImage.hidden = false;
      previewPlaceholder.hidden = true;
    };

    if (imageUrl) {
      previewImage.src = imageUrl;
    } else {
      previewImage.removeAttribute('src');
      previewImage.hidden = true;
      previewPlaceholder.hidden = false;
    }
  }

  ['number', 'categoryId', 'price', 'status', 'imageUrl'].forEach(name => {
    f[name].addEventListener('input', updateRoomPreview);
    f[name].addEventListener('change', updateRoomPreview);
  });

  form.querySelectorAll('input[name="imageSource"]').forEach(input => {
    input.addEventListener('change', () => {
      clearFieldError(f['imageUrl']);
      clearFieldError(f['imageFile']);
      updateRoomPreview();
    });
  });

  f['imageFile'].addEventListener('change', () => {
    const file = f['imageFile'].files[0];
    clearFieldError(f['imageFile']);
    uploadedImageDataUrl = '';

    if (!file) {
      updateRoomPreview();
      return;
    }
    if (!file.type.startsWith('image/')) {
      setFieldError(f['imageFile'], 'Please choose a valid image file.');
      updateRoomPreview();
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setFieldError(f['imageFile'], 'Image file must be 2 MB or smaller.');
      updateRoomPreview();
      return;
    }

    fileReadPending = true;
    const reader = new FileReader();
    reader.onload = () => {
      uploadedImageDataUrl = String(reader.result || '');
      fileReadPending = false;
      clearFieldError(f['imageFile']);
      updateRoomPreview();
    };
    reader.onerror = () => {
      fileReadPending = false;
      setFieldError(f['imageFile'], 'Could not read this image file.');
      updateRoomPreview();
    };
    reader.readAsDataURL(file);
  });
  updateRoomPreview();

  if (window.lucide) lucide.createIcons();
}