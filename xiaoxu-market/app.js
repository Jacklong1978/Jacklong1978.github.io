(function () {
  'use strict';
  const catalog = window.XiaoxuCatalog;
  if (!catalog) return;
  const state = { category: '', mode: 'all', query: '', quote: new Set(), favorites: new Set() };
  const grid = document.getElementById('product-grid');
  const count = document.getElementById('product-count');
  const searchInput = document.getElementById('search-input');
  const toast = document.getElementById('toast');
  let toastTimer;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  function getVisibleProducts() {
    const items = catalog.filterProducts(catalog.products, { query: state.query, category: state.category, mode: state.mode });
    if (document.getElementById('search-type').value === 'supplier' && state.query) {
      return items.filter(function (item) { return item.supplier.toLocaleLowerCase().includes(state.query.toLocaleLowerCase()); });
    }
    return items;
  }
  function renderProducts() {
    const items = getVisibleProducts();
    count.textContent = '找到 ' + items.length + ' 件商品';
    if (!items.length) {
      grid.innerHTML = '<div class="empty-state">暂时没有找到匹配商品。试试其他关键词或清除筛选条件。</div>';
      return;
    }
    grid.innerHTML = items.map(function (item) {
      const isFavorite = state.favorites.has(item.id);
      return '<article class="product-card">' +
        '<div class="product-visual tone-' + escapeHtml(item.tone) + '">' +
          '<span class="product-badge">' + escapeHtml(item.badge) + '</span>' +
          '<button class="favorite ' + (isFavorite ? 'active' : '') + '" type="button" data-action="favorite" data-id="' + escapeHtml(item.id) + '" aria-label="' + (isFavorite ? '取消收藏' : '收藏商品') + '">' + (isFavorite ? '♥' : '♡') + '</button>' +
          '<span class="product-emoji" aria-hidden="true">' + escapeHtml(item.icon) + '</span></div>' +
        '<div class="product-info"><div class="product-name">' + escapeHtml(item.name) + '</div>' +
          '<div class="supplier-name">' + escapeHtml(item.supplier) + '</div>' +
          '<div class="product-meta">' + item.tags.map(function (tag) { return '<span class="tag">' + escapeHtml(tag) + '</span>'; }).join('') + '</div>' +
          '<div class="product-bottom"><div class="price">' + escapeHtml(item.price) + ' <small>/ ' + escapeHtml(item.unit) + '</small></div><div class="moq">起订量：' + escapeHtml(item.moq) + '</div></div>' +
          '<div class="card-actions"><button class="btn-detail" type="button" data-action="detail" data-id="' + escapeHtml(item.id) + '">查看详情</button><button class="btn-quote" type="button" data-action="quote" data-id="' + escapeHtml(item.id) + '">加入询价单</button></div>' +
        '</div></article>';
    }).join('');
  }
  function openDialog(id) {
    const dialog = document.getElementById(id);
    if (dialog && !dialog.open) dialog.showModal();
  }
  function closeDialog(id) {
    const dialog = document.getElementById(id);
    if (dialog && dialog.open) dialog.close();
  }
  function updateQuoteList() {
    const selected = catalog.products.filter(function (item) { return state.quote.has(item.id); });
    const list = document.getElementById('quote-items');
    const box = document.getElementById('quote-list');
    list.innerHTML = selected.map(function (item) { return '<li>' + escapeHtml(item.name) + ' · ' + escapeHtml(item.moq) + '</li>'; }).join('');
    box.firstChild.textContent = selected.length ? '已选择 ' + selected.length + ' 件商品：' : '尚未添加商品。你也可以直接填写采购需求。';
    document.getElementById('quote-product').value = selected.map(function (item) { return item.name; }).join('、');
  }
  function showDetails(id) {
    const item = catalog.products.find(function (product) { return product.id === id; });
    if (!item) return;
    document.getElementById('detail-content').innerHTML =
      '<div class="detail-top"><div class="detail-picture tone-' + escapeHtml(item.tone) + '">' + escapeHtml(item.icon) + '</div><div class="detail-copy"><h4>' + escapeHtml(item.name) + '</h4><p>' + escapeHtml(item.summary) + '</p><div class="detail-price">' + escapeHtml(item.price) + ' <small>/ ' + escapeHtml(item.unit) + '</small></div></div></div>' +
      '<div class="detail-row"><span>商品分类</span><span>' + escapeHtml(item.category) + '</span></div>' +
      '<div class="detail-row"><span>供应商</span><span>' + escapeHtml(item.supplier) + '</span></div>' +
      '<div class="detail-row"><span>起订量</span><span>' + escapeHtml(item.moq) + '</span></div>' +
      '<div class="detail-row"><span>商品标签</span><span>' + item.tags.map(escapeHtml).join('、') + '</span></div>' +
      '<div class="modal-actions"><button class="btn btn-outline" type="button" data-close="detail-dialog">关闭</button><button class="btn btn-primary" type="button" data-action="quote" data-id="' + escapeHtml(item.id) + '">加入询价单</button></div>';
    openDialog('detail-dialog');
  }
  function applyCategory(category) {
    state.category = category;
    document.querySelectorAll('[data-category]').forEach(function (button) {
      button.classList.toggle('active', button.dataset.category === category && category !== '');
    });
    renderProducts();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  document.getElementById('search-form').addEventListener('submit', function (event) {
    event.preventDefault();
    state.query = searchInput.value.trim();
    renderProducts();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  searchInput.addEventListener('input', function () { state.query = searchInput.value.trim(); renderProducts(); });
  document.getElementById('category-grid').addEventListener('click', function (event) {
    const button = event.target.closest('[data-category]');
    if (button) applyCategory(button.dataset.category);
  });
  document.querySelectorAll('[data-mode]').forEach(function (button) {
    button.addEventListener('click', function () {
      state.mode = button.dataset.mode;
      document.querySelectorAll('[data-mode]').forEach(function (tab) { tab.classList.toggle('active', tab === button); });
      renderProducts();
    });
  });
  document.querySelectorAll('[data-hot]').forEach(function (button) {
    button.addEventListener('click', function () {
      searchInput.value = button.dataset.hot;
      state.query = button.dataset.hot;
      state.category = '';
      renderProducts();
      document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  document.addEventListener('click', function (event) {
    const closeButton = event.target.closest('[data-close]');
    if (closeButton) { closeDialog(closeButton.dataset.close); return; }
    const openAuth = event.target.closest('[data-open-auth]');
    if (openAuth) { event.preventDefault(); openDialog('auth-dialog'); return; }
    const openQuote = event.target.closest('[data-open-quote]');
    if (openQuote) { updateQuoteList(); openDialog('quote-dialog'); return; }
    const action = event.target.closest('[data-action]');
    if (!action) return;
    const id = action.dataset.id;
    if (action.dataset.action === 'detail') showDetails(id);
    if (action.dataset.action === 'quote') { state.quote.add(id); updateQuoteList(); showToast('已加入询价清单'); }
    if (action.dataset.action === 'favorite') {
      if (state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
      renderProducts();
      showToast(state.favorites.has(id) ? '已收藏商品' : '已取消收藏');
    }
  });
  document.querySelectorAll('[data-auth-tab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      const selected = tab.dataset.authTab;
      document.querySelectorAll('[data-auth-tab]').forEach(function (item) {
        const active = item === tab;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('[data-auth-panel]').forEach(function (panel) { panel.hidden = panel.dataset.authPanel !== selected; });
    });
  });
  document.getElementById('quote-form').addEventListener('submit', function (event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    event.currentTarget.reset();
    state.quote.clear();
    updateQuoteList();
    closeDialog('quote-dialog');
    showToast('演示提交完成：内容未发送、未保存');
  });
  const nav = document.getElementById('main-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  menuToggle.addEventListener('click', function () {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });
  });
  renderProducts();
})();