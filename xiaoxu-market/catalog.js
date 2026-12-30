(function (root) {
  'use strict';
  const products = [
    { id: 'p01', name: '智能工业控制柜', category: '工业设备', supplier: '泉州启航自动化设备有限公司', price: '¥2,800', unit: '台起', moq: '1 台', tags: ['工厂直供', '支持定制'], badge: '工厂直供', icon: '⚙️', tone: 'steel', stock: false, factory: true, isNew: false, summary: '适用于生产线自动化控制，支持按项目需求配置。' },
    { id: 'p02', name: '无线蓝牙耳机', category: '电子数码', supplier: '深圳声屿电子科技有限公司', price: '¥18.90', unit: '件起', moq: '100 件', tags: ['现货', 'OEM/ODM'], badge: '现货优选', icon: '🎧', tone: 'audio', stock: true, factory: true, isNew: true, summary: '轻量化设计，适合品牌定制与批量采购。' },
    { id: 'p03', name: '简约陶瓷餐具套装', category: '家居日用', supplier: '德化白瓷工艺厂', price: '¥36', unit: '套起', moq: '50 套', tags: ['源头工厂', '可贴牌'], badge: '源头工厂', icon: '🍽️', tone: 'ceramic', stock: false, factory: true, isNew: false, summary: '日用白瓷系列，可提供礼盒包装与品牌定制。' },
    { id: 'p04', name: '户外轻量双肩包', category: '运动户外', supplier: '厦门户外用品制造有限公司', price: '¥42', unit: '个起', moq: '30 个', tags: ['热销款', '多色可选'], badge: '热销推荐', icon: '🎒', tone: 'outdoor', stock: true, factory: true, isNew: false, summary: '适合户外、通勤及渠道零售，支持多色批量供货。' },
    { id: 'p05', name: '环保牛皮纸包装盒', category: '包装材料', supplier: '晋江森禾包装制品有限公司', price: '¥0.85', unit: '个起', moq: '1,000 个', tags: ['环保材料', '来图定制'], badge: '支持定制', icon: '📦', tone: 'paper', stock: false, factory: true, isNew: true, summary: '可按尺寸、印刷及结构需求定制，适合电商品牌。' },
    { id: 'p06', name: '女士针织休闲上衣', category: '服装配饰', supplier: '广州简衣服饰有限公司', price: '¥29', unit: '件起', moq: '80 件', tags: ['新品上架', '支持混批'], badge: '新品上架', icon: '👚', tone: 'fashion', stock: true, factory: false, isNew: true, summary: '基础款针织上衣，可咨询尺码、颜色与混批规则。' },
    { id: 'p07', name: 'LED 线性照明灯具', category: '电工电气', supplier: '中山明朗照明科技有限公司', price: '¥16.50', unit: '支起', moq: '100 支', tags: ['节能照明', '工程采购'], badge: '工程优选', icon: '💡', tone: 'light', stock: true, factory: true, isNew: false, summary: '适用于商业空间与工程项目，可按规格询价。' },
    { id: 'p08', name: '便携式咖啡手冲壶', category: '家居日用', supplier: '宁波日常器物有限公司', price: '¥58', unit: '个起', moq: '20 个', tags: ['新品上架', '礼品采购'], badge: '新品上架', icon: '☕', tone: 'coffee', stock: false, factory: false, isNew: true, summary: '不锈钢壶身与细口设计，适合礼品及家居渠道。' }
  ];
  function filterProducts(items, options) {
    const opts = options || {};
    const query = String(opts.query || '').trim().toLocaleLowerCase();
    const category = String(opts.category || '').trim();
    const mode = String(opts.mode || 'all');
    return items.filter(function (item) {
      const searchable = [item.name, item.category, item.supplier].concat(item.tags || []).join(' ').toLocaleLowerCase();
      const matchesQuery = !query || searchable.includes(query);
      const matchesCategory = !category || item.category === category;
      const matchesMode = mode === 'all' || (mode === 'stock' && item.stock) || (mode === 'factory' && item.factory) || (mode === 'new' && item.isNew);
      return matchesQuery && matchesCategory && matchesMode;
    });
  }
  const api = { products: products, filterProducts: filterProducts };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.XiaoxuCatalog = api;
})(typeof window !== 'undefined' ? window : globalThis);
