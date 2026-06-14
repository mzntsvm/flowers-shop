(function(){
    "use strict";

    // ========== КОНФИГУРАЦИЯ API ==========
    const API_CONFIG = {
      baseUrl: 'https://flowers-shop-h9ns.onrender.com/api',
      endpoints: {
        products: '/products',
        categories: '/categories',
        orders: '/orders',
        users: '/users'
      }
    };
    const categories = [
  { id: 1, name: "Букеты из роз", icon: 'fa-fan' },
  { id: 2, name: "Корзины с цветами", icon: 'fa-fan' },
  { id: 3, name: "Коробки с цветами", icon: 'fa-fan' },
  { id: 4, name: "Букеты цветов", icon: 'fa-fan' },
  { id: 5, name: "Композиции из мыльных роз", icon: 'fa-fan' },
  { id: 6, name: "Корзины с фруктами и цветами", icon: 'fa-fan' },
  { id: 7, name: "Мишки из роз", icon: 'fa-fan' },
  { id: 8, name: "Сладкие подарки", icon: 'fa-fan' },
  { id: 9, name: "Шарики гелиевые", icon: 'fa-fan' },
  { id: 10, name: "Подарки", icon: 'fa-fan' }
];

    class ApiService {
      constructor(config) {
        this.baseUrl = config.baseUrl;
        this.endpoints = config.endpoints;
        this.useLocalData = false;
      }

      async request(endpoint, options = {}) {
        if (false) return this.getLocalData(endpoint);
        try {
          const response = await fetch(`${this.baseUrl}${endpoint}`, {
            headers: { 'Content-Type': 'application/json', ...options.headers },
            ...options
          });
          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
          return await response.json();
        } catch (error) {
          console.error('API Error:', error);
          showToast('Ошибка загрузки данных', 'error');
          return this.getLocalData(endpoint);
        }
      }

      getLocalData(endpoint) {
        if (endpoint.includes('products')) return Promise.resolve({ success: true, data: allProducts });
        if (endpoint.includes('categories')) return Promise.resolve({ success: true, data: categories });
        return Promise.resolve({ success: true, data: [] });
      }

      async getProducts() { return this.request(this.endpoints.products); }
      async getCategories() { return this.request(this.endpoints.categories); }
      
      async createOrder(orderData) {
        return this.request(this.endpoints.orders, { 
          method: 'POST', 
          body: JSON.stringify(orderData) 
        });
      }
      
      async registerUser(userData) {
        return this.request(this.endpoints.users, {
          method: 'POST',
          body: JSON.stringify(userData)
        });
      }
    }

    const api = new ApiService(API_CONFIG);

    // ========== УТИЛИТЫ ==========
    function showToast(message, type = 'success') {
      const toast = document.createElement('div');
      toast.className = `toast-notification ${type}`;
      toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i><span>${message}</span>`;
      document.body.appendChild(toast);
      setTimeout(() => { 
        toast.style.animation = 'slideInRight 0.3s ease reverse'; 
        setTimeout(() => toast.remove(), 300); 
      }, 3000);
    }

    function formatPrice(price) {
      return new Intl.NumberFormat('ru-RU').format(price);
    }

    const allProducts = [
      { id: 1, name: "Корзина «Эйфория»", category_id: 2, price: 15000, description: "Масштабная композиция из розовых и красных роз в белой корзине.", tags: ["roses", "basket", "packaging"], image: "images/1.jpeg", imgIcon: "🧺", popularity: 95, flowers: [{ id: 1, name: "Роза микс", quantity: 31 }] },
      { id: 2, name: "Букет «Контраст»", category_id: 4, price: 3500, description: "Белые хризантемы и красные розы в яркой красной упаковке.", tags: ["roses", "flowers", "packaging"], image: "images/2.jpeg", imgIcon: "🌹", popularity: 90, flowers: [{ id: 3, name: "Роза красная", quantity: 5 }, { id: 13, name: "Хризантема", quantity: 4 }] },
      { id: 3, name: "Классика с гипсофилой", category_id: 1, price: 3000, description: "Красные розы с воздушной гипсофилой в прозрачной пленке.", tags: ["roses", "flowers", "greenery"], image: "images/3.jpeg", imgIcon: "🌹", popularity: 85, flowers: [{ id: 3, name: "Роза красная", quantity: 7 }] },
      { id: 4, name: "Букет «Любимой»", category_id: 1, price: 5500, description: "Алые розы в крафте с деревянным топпером.", tags: ["roses", "flowers", "packaging", "gift"], image: "images/4.jpeg", imgIcon: "🌹", popularity: 95, flowers: [{ id: 3, name: "Роза красная", quantity: 15 }] },
      { id: 5, name: "Солнечный день", category_id: 4, price: 3000, description: "Желтые хризантемы и белые альстромерии.", tags: ["flowers"], image: "images/5.jpeg", imgIcon: "🌼", popularity: 88, flowers: [{ id: 13, name: "Хризантема ", quantity: 4 }, { id: 13, name: "Альстромерия", quantity: 3 }] },
      { id: 6, name: "Цветочный микс в коробке", category_id: 3, price: 2500, description: "Шляпная коробочка с разноцветным наполнением.", tags: ["flowers", "packaging", "box"], image: "images/6.jpeg", imgIcon: "📦", popularity: 82, flowers: [{ id: 13, name: "Микс", quantity: 1 }] },
      { id: 7, name: "Хризантемы - (газетный стиль)", category_id: 4, price: 4000, description: "Разноцветные хризантемы в стильной газетной бумаге.", tags: ["flowers", "packaging"], image: "images/7.jpeg", imgIcon: "🌼", popularity: 85, flowers: [{ id: 13, name: "Хризантема кустовая", quantity: 11 }] },
      { id: 8, name: "Розовая нежность в коробке", category_id: 3, price: 4000, description: "Розовые розы в круглой белой коробке с зеленью.", tags: ["roses", "packaging", "box", "greenery"], image: "images/8.jpeg", imgIcon: "🌸", popularity: 78, flowers: [{ id: 1, name: "Микс", quantity: 1 }] },
      { id: 9, name: "Кустовое изобилие", category_id: 1, price: 9000, description: "Огромный микс из кустовых роз (кремовые и винные).", tags: ["rose-bush", "roses", "flowers"], image: "images/9.jpeg", imgIcon: "🌹", popularity: 75, flowers: [{ id: 5, name: "Роза кустовая", quantity: 21 }] },
      { id: 10, name: "Алый шелк", category_id: 1, price: 6500, description: "Красные розы в белой сетчатой упаковке.", tags: ["roses", "flowers", "packaging"], image: "images/10.jpeg", imgIcon: "🌹", popularity: 70, flowers: [{ id: 3, name: "Роза красная", quantity: 15 }] },
      { id: 11, name: "Шик и блеск", category_id: 1, price: 6000, description: "Красные розы с декоративными листьями пальмы.", tags: ["roses", "flowers", "greenery"], image: "images/11.jpeg", imgIcon: "🌹", popularity: 85, flowers: [{ id: 3, name: "Роза красная", quantity: 15 }] },
      { id: 12, name: "Розовое созвездие", category_id: 2, price: 10000, description: "Шикарная корзина с кустовыми розами.", tags: ["roses", "basket", "packaging"], image: "images/12.jpeg", imgIcon: "🧺", popularity: 80, flowers: [{ id: 1, name: "Роза розовая", quantity: 15 }] },
      { id: 13, name: "Pink Boom", category_id: 2, price: 20000, description: "Элитная корзина c архидеями и кустовыми розами.", tags: ["flowers", "basket", "packaging"], image: "images/13.jpeg", imgIcon: "🌱", popularity: 88, flowers: [{ id: 15, name: "Орхидея", quantity: 7 }, { id: 15, name: "Кустовая роза", quantity: 25 }, { id: 15, name: "Альстромерии", quantity: 11 }] },
      { id: 14, name: "Сердце Raffaello", category_id: 3, price: 3500, description: "Коробочка-сердце с нежными розами и конфетами.", tags: ["roses", "packaging", "box", "gift"], image: "images/14.jpeg", imgIcon: "💝", popularity: 75, flowers: [{ id: 5, name: "Роза кустовая", quantity: 3 }, { id: 15, name: "Raffaello", quantity: 7 }] },
      { id: 15, name: "Романтический вечер", category_id: 1, price: 4500, description: "Красные розы в пышной розовой упаковке.", tags: ["roses", "flowers", "packaging"], image: "images/15.jpeg", imgIcon: "🌹", popularity: 82, flowers: [{ id: 3, name: "Роза красная", quantity: 11 }] },
      { id: 16, name: "Корзина Гербер", category_id: 2, price: 12500, description: "Яркая корзина с разноцветными герберами.", tags: ["flowers", "basket", "packaging"], image: "images/16.jpeg", imgIcon: "🧺", popularity: 95, flowers: [{ id: 21, name: "Гербера микс", quantity: 25 }] },
      { id: 17, name: "Сердце «Признание»", category_id: 3, price: 4900, description: "Красная коробка-сердце с белыми цветами и сладостями.", tags: ["flowers", "packaging", "box", "gift"], image: "images/17.jpeg", imgIcon: "❤️", popularity: 88, flowers: [{ id: 13, name: "Кустовая роза", quantity: 1 }, { id: 13, name: "Raffaello", quantity: 9 }] },
      { id: 18, name: "Белые Лилии", category_id: 4, price: 2500, description: "Элегантный букет из крупной белой лилии.", tags: ["flowers", "lilies"], image: "images/18.jpeg", imgIcon: "🌸", popularity: 85, flowers: [{ id: 11, name: "Лилия белая", quantity: 1 }] }
    ];

    const filterTagsList = [
      { id: 'flowers', name: 'Цветы', icon: 'fa-fan' },
      { id: 'greenery', name: 'Зелень', icon: 'fa-fan' },
      { id: 'rose-bush', name: 'Роза кустовая', icon: 'fa-fan' },
      { id: 'roses', name: 'Розы', icon: 'fa-fan' },
      { id: 'packaging', name: 'Упаковки', icon: 'fa-fan' },
      { id: 'basket', name: 'Корзины', icon: 'fa-fan' },
      { id: 'box', name: 'Коробки', icon: 'fa-fan' },
      { id: 'gift', name: 'Подарки', icon: 'fa-fan' },
      { id: 'lilies', name: 'Лилии', icon: 'fa-fan' }
    ];

    const bouquetComponents = {
      flowers: [
        { id: 1, name: 'Роза красная', price: 250, icon: '🌹', type: 'flower' },
        { id: 2, name: 'Роза розовая', price: 230, icon: '🌹', type: 'flower' },
        { id: 7, name: 'Пион коралловый', price: 450, icon: '🌺', type: 'flower' },
        { id: 9, name: 'Тюльпан', price: 150, icon: '🌷', type: 'flower' },
        { id: 11, name: 'Лилия белая', price: 350, icon: '🌸', type: 'flower' },
        { id: 13, name: 'Хризантема', price: 180, icon: '🌼', type: 'flower' }
      ],
      greenery: [
        { id: 18, name: 'Папоротник', price: 120, icon: '🌿', type: 'green' },
        { id: 19, name: 'Эвкалипт', price: 150, icon: '🌱', type: 'green' },
        { id: 2, name: 'Гипсофила', price: 200, icon: '🌸', type: 'green' }
      ],
      packaging: [
        { id: 20, name: 'Крафтовая бумага', price: 300, icon: '📦', type: 'pack' },
        { id: 21, name: 'Коробка', price: 500, icon: '🎁', type: 'pack' },
        { id: 22, name: 'Лента', price: 100, icon: '🎀', type: 'pack' }
      ]
    };

    let cart = JSON.parse(localStorage.getItem('flowerCart')) || [];
    let activeCategory = 0;
    let activeFilterTags = new Set();
    let currentSort = 'popularity';
    let searchQuery = '';
    let products = [...allProducts];
    let selectedComponents = { flowers: {}, greenery: {}, packaging: {} };
    
    // Загрузка фото из localStorage (base64)
    const savedPhotos = JSON.parse(localStorage.getItem('flowerPhotos') || '{}');

    (async function loadFromAPI() {
        try {
            const res = await fetch('https://flowers-shop-h9ns.onrender.com/api/products?limit=200');
            const data = await res.json();
            if (data.success && data.data.length > 0) {
                products = data.data.map(item => {
                    const local = allProducts.find(p => p.id === item.id);
                    // Пробуем фото из базы, потом из localStorage, потом локальное
                    let img = null;
                    if (item.photos && item.photos[0]) {
                        img = item.photos[0].replace('http://', 'https://');
                    } else if (savedPhotos[item.id]) {
                        img = savedPhotos[item.id];
                    } else if (local) {
                        img = local.image;
                    }
                    if (!img) img = `images/${item.id}.jpeg`;
                    return {
                        ...item,
                        price: Number(item.price),
                        image: img,
                        imgIcon: local ? local.imgIcon : '💐',
                        tags: local ? local.tags : [],
                        popularity: local ? local.popularity : 0,
                        flowers: local ? local.flowers : []
                    };
                });
                renderProducts();
            }
        } catch(e) { console.log('API load error:', e); }
    })();

    const grid = document.getElementById('productGrid');
    const sortSelect = document.getElementById('sortSelect');
    const cartModal = document.getElementById('cartModal');
    const cartContent = document.getElementById('cartContent');
    const cartCountSpan = document.getElementById('cartCount');
    const navLinks = document.querySelectorAll('.nav-links a');
    const pages = document.querySelectorAll('.page');
    const constructorModal = document.getElementById('constructorModal');
    const constructorContent = document.getElementById('constructorContent');

    window.navigateTo = function(pageId) {
      navLinks.forEach(l => l.classList.remove('active'));
      pages.forEach(p => p.classList.remove('active'));
      const targetPage = document.getElementById(pageId + 'Page');
      if (targetPage) {
        targetPage.classList.add('active');
        const activeLink = Array.from(navLinks).find(l => l.dataset.page === pageId);
        if (activeLink) activeLink.classList.add('active');
      }
    };

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        if (page === 'catalog' || page === 'contacts' || page === 'about') {
          navigateTo(page);
        }
      });
    });

    function saveCart() { localStorage.setItem('flowerCart', JSON.stringify(cart)); updateCartCount(); }
    function updateCartCount() { const count = cart.reduce((sum, item) => sum + item.quantity, 0); cartCountSpan.textContent = count; }

    function addToCart(product) {
      const existingItem = cart.find(item => String(item.id) === String(product.id));
      if (existingItem) {
        cart = cart.filter(item => String(item.id) !== String(product.id));
        saveCart();
        updateCartButton(product.id);
        showToast(`❌ "${product.name}" удалён из корзины`);
      } else {
        cart.push({ ...product, quantity: 1 });
        saveCart();
        updateCartButton(product.id);
        showToast(`✅ "${product.name}" добавлен в корзину`);
      }
    }

    function removeFromCart(productId) {
      cart = cart.filter(item => String(item.id) !== String(productId));
      saveCart(); renderCart(); updateCartButton(productId);
      showToast('Товар удалён из корзины');
    }

    function updateQuantity(productId, delta) {
      const item = cart.find(item => String(item.id) === String(productId));
      if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) { removeFromCart(productId); } else { saveCart(); renderCart(); }
      }
    }

    function validateForm(name, phone, address) {
      let isValid = true;
      document.querySelectorAll('.error-message').forEach(el => el.remove());
      ['customerName', 'customerPhone', 'customerAddress'].forEach(fieldId => {
        const el = document.getElementById(fieldId); if (el) el.classList.remove('error');
      });
      const nameRegex = /^[а-яА-ЯёЁa-zA-Z]+$/;
      if (!name || name.length < 2) { showError('customerName', 'Введите имя (минимум 2 буквы)'); isValid = false; }
      else if (!nameRegex.test(name)) { showError('customerName', 'Имя должно содержать только буквы'); isValid = false; }
      if (!phone) { showError('customerPhone', 'Введите номер телефона'); isValid = false; }
      else {
        let cleanPhone = phone.replace(/\D/g, '');
        if (cleanPhone.startsWith('8')) cleanPhone = '7' + cleanPhone.slice(1);
        if (!cleanPhone.startsWith('7')) cleanPhone = '7' + cleanPhone;
        if (cleanPhone.length !== 11) { showError('customerPhone', 'Номер должен содержать 11 цифр'); isValid = false; }
      }
      if (!address || address.length < 5) { showError('customerAddress', 'Введите полный адрес доставки'); isValid = false; }
      return isValid;
    }

    function showError(fieldId, message) {
      const field = document.getElementById(fieldId);
      if (!field) return;
      field.classList.add('error');
      const errorDiv = document.createElement('div');
      errorDiv.className = 'error-message';
      errorDiv.textContent = message;
      field.parentNode.appendChild(errorDiv);
    }

    function renderCart() {
      if (cart.length === 0) {
        cartContent.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-bag" style="font-size: 48px; opacity: 0.2; margin-bottom: 16px;"></i><p>Ваша корзина пуста</p></div>`;
        return;
      }
      let total = 0;
      let html = '<div class="cart-items">';
      cart.forEach(item => {
        total += item.price * item.quantity;
        html += `<div class="cart-item"><div class="cart-item-img"><img src="${item.image || ''}" style="width:100%; height:100%; object-fit:cover; border-radius:20px;" onerror="this.parentElement.innerHTML='${item.imgIcon || '💐'}'"></div><div class="cart-item-info"><div class="cart-item-title">${item.name}</div><div class="cart-item-price">${formatPrice(item.price)} ₽</div></div><div class="cart-item-controls"><button class="quantity-btn" onclick="window.updateCartQuantity('${item.id}', -1)">−</button><span class="cart-item-quantity">${item.quantity}</span><button class="quantity-btn" onclick="window.updateCartQuantity('${item.id}', 1)">+</button><i class="fas fa-trash-can remove-item" onclick="window.removeCartItem('${item.id}')"></i></div></div>`;
      });
      html += `</div><div class="cart-summary"><div class="cart-total"><span>Итого:</span><span>${formatPrice(total)} ₽</span></div><div class="checkout-form"><h3>Оформление доставки</h3><div class="form-group"><label>Ваше имя</label><input type="text" id="customerName" placeholder="Иван"></div><div class="form-group"><label>Номер телефона</label><input type="tel" id="customerPhone" placeholder="+7 (___) ___-__-__"></div><div class="form-group"><label>Адрес доставки</label><input type="text" id="customerAddress" placeholder="Город, улица, дом"></div><button class="checkout-btn" onclick="window.submitOrder()">Оформить заказ</button></div></div>`;
      cartContent.innerHTML = html;
        if (typeof $('#customerPhone').inputmask === 'function') {
  $('#customerPhone').inputmask({
    mask: '+7 (999) 999-99-99',
    showMaskOnHover: false,
    showMaskOnFocus: true,
    clearIncomplete: false
  });
}
        if (typeof $('#customerAddress').suggestions === 'function') {
  $('#customerAddress').suggestions({
    token: '2771cc3e7bb93f8b29ec8d8a332856fa939cc530',
    type: 'ADDRESS',
    count: 5,
    locations: { city: 'Прохладный' },
    onSelect: function(suggestion) {
      $('#customerAddress').val(suggestion.value);
    }
  });
}
    }

    window.updateCartQuantity = (id, delta) => updateQuantity(id, delta);
    window.removeCartItem = (id) => removeFromCart(id);

    window.submitOrder = async () => {
      const name = $('#customerName').val()?.trim() || '';
      const phone = $('#customerPhone').val()?.trim() || '';
      const address = $('#customerAddress').val()?.trim() || '';
      if (!validateForm(name, phone, address)) return;
      if (cart.length === 0) { showToast('Корзина пуста', 'error'); return; }
      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const orderData = {
        users_id: null,
        customer_name: name,
        customer_phone: phone,
        address: address,
        items: cart.map(item => ({ products_id: isNaN(parseInt(item.id)) ? null : parseInt(item.id), price: Number(item.price), quantity: item.quantity || 1 })),
        total: total,
        orders_status_id: 1
      };
      try {
        const result = await api.createOrder(orderData);
        if (result.success) {
          showToast(`✅ Заказ оформлен! Спасибо!`);
          cart = []; saveCart();
          cartModal.classList.remove('active');
        }
      } catch (error) {
        showToast('Ошибка при оформлении заказа', 'error');
      }
    };

    function filterAndSortProducts() {
      let filtered = activeCategory === 0 ? [...products] : products.filter(p => p.category_id === activeCategory);
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
      }
      if (activeFilterTags.size > 0) {
        filtered = filtered.filter(p => { for (let tag of activeFilterTags) { if (!p.tags.includes(tag)) return false; } return true; });
      }
      switch(currentSort) {
        case 'price_asc': filtered.sort((a,b) => a.price - b.price); break;
        case 'price_desc': filtered.sort((a,b) => b.price - a.price); break;
        case 'name_asc': filtered.sort((a,b) => a.name.localeCompare(b.name)); break;
        case 'name_desc': filtered.sort((a,b) => b.name.localeCompare(a.name)); break;
        default: filtered.sort((a,b) => (b.popularity || 0) - (a.popularity || 0));
      }
      return filtered;
    }

    function renderProducts() {
      const filtered = filterAndSortProducts();
      document.getElementById('pageTitleText').textContent = searchQuery.trim() !== '' ? `ПОИСК: "${searchQuery}"` : activeCategory === 0 ? 'ВСЕ ЦВЕТЫ' : categories.find(c => c.id === activeCategory)?.name.toUpperCase() || 'КАТАЛОГ';
      
      const backBtn = document.getElementById('backToAllBtn');
      if (searchQuery.trim() !== '') {
        if (backBtn) backBtn.style.display = 'inline-flex';
      } else {
        if (backBtn) backBtn.style.display = 'none';
      }
      
      if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:60px; color:#8b7355;"><i class="fas fa-search" style="font-size:48px; opacity:0.3;"></i><p>Ничего не найдено</p></div>`;
        return;
      }
      grid.innerHTML = filtered.map(prod => `<div class="product-card"><div class="product-img"><img src="${prod.image}" alt="${prod.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span style=\\'font-size:56px;\\'>${prod.imgIcon}</span>'"></div><div class="product-cat">${getCatName(prod.category_id)}</div><div class="product-title">${prod.name}</div><div class="product-description">${prod.description.substring(0, 60)}...</div><div class="product-price">${formatPrice(prod.price)} <small>₽</small></div><div class="product-actions"><button class="btn-add-cart" data-id="${prod.id}"><i class="fas fa-cart-plus"></i> В корзину</button><button class="btn-detail" data-id="${prod.id}"><i class="fas fa-info"></i></button></div></div>`).join('');
      document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', () => { const id = parseInt(btn.dataset.id); const product = products.find(p => p.id === id); if (product) addToCart(product); });
      });
      document.querySelectorAll('.btn-detail').forEach(btn => {
        btn.addEventListener('click', () => { const id = parseInt(btn.dataset.id); showProductDetail(id); });
      });
    }

    function showProductDetail(productId) {
      const product = products.find(p => p.id === productId);
      if (!product) return;
      const modal = document.getElementById('productModal');
      document.getElementById('modalProductTitle').textContent = product.name;
      document.getElementById('productDetailContent').innerHTML = `
        <div style="text-align:center; margin-bottom:20px;">
          <img src="${product.image}" style="width:100%; max-height:300px; object-fit:cover; border-radius:12px; margin-bottom:16px;" onerror="this.style.display='none'">
          <div style="font-size:28px; font-weight:700; color:#2d1b13;">${formatPrice(product.price)} ₽</div>
          <div style="color:#8b7355; margin:12px 0;">${product.description || ''}</div>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="btn-add-cart" onclick="window.addToCartFromModal(${product.id})" style="flex:1;"><i class="fas fa-cart-plus"></i> В корзину</button>
          <button class="btn-detail" onclick="closeProductModal()">Закрыть</button>
        </div>`;
      modal.classList.add('active');
    }

    function getCatName(categoryId) { const cat = categories.find(c => c.id === categoryId); return cat ? cat.name : 'Другое'; }

    window.addToCartFromModal = (productId) => { const product = products.find(p => p.id === productId); if (product) addToCart(product); closeProductModal(); };
    window.closeProductModal = () => { document.getElementById('productModal').classList.remove('active'); };

    function renderConstructor() {
      let total = 0;
      let html = '<div class="constructor-grid">';
      
      html += '<div class="constructor-section"><h3 style="margin-bottom:16px;"><i class="fas fa-fan"></i> Цветы</h3>';
      bouquetComponents.flowers.forEach(f => {
        const qty = selectedComponents.flowers[f.id] || 0;
        total += f.price * qty;
        html += `<div class="constructor-item"><div class="constructor-item-info"><div class="constructor-item-name">${f.icon} ${f.name}</div><div class="constructor-item-price">${formatPrice(f.price)} ₽ / шт</div></div><div class="constructor-item-controls"><button class="quantity-btn" onclick="window.updateComponent('flower',${f.id}, -1)">−</button><span class="constructor-quantity">${qty}</span><button class="quantity-btn" onclick="window.updateComponent('flower',${f.id}, 1)">+</button></div></div>`;
      });
      html += '</div>';
      
      html += '<div class="constructor-section"><h3 style="margin-bottom:16px;"><i class="fas fa-leaf"></i> Зелень</h3>';
      bouquetComponents.greenery.forEach(g => {
        const qty = selectedComponents.greenery[g.id] || 0;
        total += g.price * qty;
        html += `<div class="constructor-item"><div class="constructor-item-info"><div class="constructor-item-name">${g.icon} ${g.name}</div><div class="constructor-item-price">${formatPrice(g.price)} ₽ / шт</div></div><div class="constructor-item-controls"><button class="quantity-btn" onclick="window.updateComponent('green',${g.id}, -1)">−</button><span class="constructor-quantity">${qty}</span><button class="quantity-btn" onclick="window.updateComponent('green',${g.id}, 1)">+</button></div></div>`;
      });
      html += '</div>';
      
      html += '<div class="constructor-section" style="grid-column: span 2;"><h3 style="margin-bottom:16px;"><i class="fas fa-gift"></i> Упаковка</h3>';
      bouquetComponents.packaging.forEach(p => {
        const qty = selectedComponents.packaging[p.id] || 0;
        total += p.price * qty;
        html += `<div class="constructor-item"><div class="constructor-item-info"><div class="constructor-item-name">${p.icon} ${p.name}</div><div class="constructor-item-price">${formatPrice(p.price)} ₽</div></div><div class="constructor-item-controls"><button class="quantity-btn" onclick="window.updateComponent('pack',${p.id}, -1)">−</button><span class="constructor-quantity">${qty}</span><button class="quantity-btn" onclick="window.updateComponent('pack',${p.id}, 1)">+</button></div></div>`;
      });
      html += '</div></div>';
      
      html += `<div class="constructor-total"><span>Итого букет:</span><span>${formatPrice(total)} ₽</span></div><button class="checkout-btn" onclick="window.addCustomBouquetToCart()"><i class="fas fa-cart-plus"></i> Добавить в корзину</button>`;
      constructorContent.innerHTML = html;
    }

    window.updateComponent = (type, id, delta) => {
      let target;
      if (type === 'flower') target = selectedComponents.flowers;
      else if (type === 'green') target = selectedComponents.greenery;
      else target = selectedComponents.packaging;
      
      const current = target[id] || 0;
      const newVal = current + delta;
      if (newVal < 0) return;
      if (newVal === 0) delete target[id];
      else target[id] = newVal;
      renderConstructor();
    };

    window.addCustomBouquetToCart = () => {
      let total = 0; let description = [];
      ['flowers', 'greenery', 'packaging'].forEach(cat => {
        Object.entries(selectedComponents[cat]).forEach(([id, qty]) => {
          let comp = null;
          if (cat === 'flowers') comp = bouquetComponents.flowers.find(c => c.id === parseInt(id));
          else if (cat === 'greenery') comp = bouquetComponents.greenery.find(c => c.id === parseInt(id));
          else comp = bouquetComponents.packaging.find(c => c.id === parseInt(id));
          if (comp) { total += comp.price * qty; description.push(`${comp.name} x${qty}`); }
        });
      });
      if (total === 0) { showToast('Выберите компонент', 'error'); return; }
      addToCart({ id: 'custom_' + Date.now(), name: 'Кастомный букет', price: total, image: null, imgIcon: '💐', description: description.join(', '), quantity: 1, category_id: 8 });
      selectedComponents = { flowers: {}, greenery: {}, packaging: {} };
      renderConstructor();
      constructorModal.classList.remove('active');
    };

    function updateCartButton(productId) {
      document.querySelectorAll('.btn-add-cart').forEach(btn => {
        if (parseInt(btn.dataset.id) === parseInt(productId)) {
          const inCart = cart.some(item => String(item.id) === String(productId));
          btn.innerHTML = inCart ? '<i class="fas fa-check"></i> В корзине' : '<i class="fas fa-cart-plus"></i> В корзину';
          btn.style.background = inCart ? '#2d1b13' : 'linear-gradient(135deg, #c75b5b, #a83e3e)';
        }
      });
    }

    function initUI() {
      const categoryTabs = document.getElementById('categoryTabs');
      if (categoryTabs) {
        let tabsHtml = `<div class="cat-tab ${0 === activeCategory ? 'active' : ''}" data-cat="0"><i class="fas fa-border-all"></i> Все цветы</div>`;
        tabsHtml += categories.map(cat => `<div class="cat-tab" data-cat="${cat.id}"><i class="fas ${cat.icon}"></i> ${cat.name}</div>`).join('');
        categoryTabs.innerHTML = tabsHtml;
        document.querySelectorAll('.cat-tab').forEach(tab => {
          tab.addEventListener('click', () => {
            activeCategory = parseInt(tab.dataset.cat, 10);
            document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            searchQuery = '';
            renderProducts();
          });
        });
      }

      if (sortSelect) sortSelect.addEventListener('change', (e) => { currentSort = e.target.value; renderProducts(); });

      const cartIcon = document.getElementById('cartIcon');
      const closeCartModal = document.getElementById('closeCartModal');
      if (cartIcon) cartIcon.addEventListener('click', () => { renderCart(); cartModal.classList.add('active'); });
      if (closeCartModal) closeCartModal.addEventListener('click', () => { cartModal.classList.remove('active'); });
      if (cartModal) cartModal.addEventListener('click', (e) => { if (e.target === cartModal) cartModal.classList.remove('active'); });

      const constructorIcon = document.getElementById('constructorIcon');
      const closeConstructorModal = document.getElementById('closeConstructorModal');
      if (constructorIcon) constructorIcon.addEventListener('click', () => { renderConstructor(); constructorModal.classList.add('active'); });
      if (closeConstructorModal) closeConstructorModal.addEventListener('click', () => { constructorModal.classList.remove('active'); });
      if (constructorModal) constructorModal.addEventListener('click', (e) => { if (e.target === constructorModal) constructorModal.classList.remove('active'); });

      const searchIcon = document.getElementById('searchIcon');
      const searchOverlay = document.getElementById('searchOverlay');
      const closeSearchOverlay = document.getElementById('closeSearchOverlay');
      const searchOverlayInput = document.getElementById('searchOverlayInput');

      if (searchIcon && searchOverlay) {
        searchIcon.addEventListener('click', () => {
          searchOverlay.style.display = 'flex';
          if (searchOverlayInput) searchOverlayInput.focus();
        });
      }
      if (closeSearchOverlay) {
        closeSearchOverlay.addEventListener('click', () => { searchOverlay.style.display = 'none'; });
      }
      if (searchOverlayInput) {
        searchOverlayInput.addEventListener('input', (e) => { searchQuery = e.target.value; renderProducts(); });
        searchOverlayInput.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') { searchOverlay.style.display = 'none'; searchQuery = ''; renderProducts(); }
        });
      }

      const backToAllBtn = document.getElementById('backToAllBtn');
      if (backToAllBtn) {
        backToAllBtn.addEventListener('click', () => {
          searchQuery = '';
          activeCategory = 0;
          document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
          const allTab = document.querySelector('.cat-tab[data-cat="0"]');
          if (allTab) allTab.classList.add('active');
          if (searchOverlay) searchOverlay.style.display = 'none';
          renderProducts();
        });
      }
    }

    initUI();
    renderProducts();
    updateCartCount();
  })();
