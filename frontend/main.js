(function(){
    "use strict";

    // ========== КОНФИГУРАЦИЯ API ==========
    const API_CONFIG = {
      baseUrl: '/api',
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
        if (false) {
          const orders = JSON.parse(localStorage.getItem('flowerOrders')) || [];
          const newOrder = {
            id: orders.length + 1,
            users_id: orderData.users_id || 1,
            orders_status_id: 1,
            address: orderData.address,
            datetime: Math.floor(Date.now() / 1000),
            items: orderData.items,
            total: orderData.total,
            customer_name: orderData.customer_name,
            customer_phone: orderData.customer_phone,
            created_at: new Date().toISOString()
          };
          orders.push(newOrder);
          localStorage.setItem('flowerOrders', JSON.stringify(orders));
          
          console.log('Order created (local):', newOrder);
          return Promise.resolve({ 
            success: true, 
            message: 'Заказ успешно создан', 
            orderId: 'ORD-' + newOrder.id,
            order: newOrder
          });
        }
        return this.request(this.endpoints.orders, { 
          method: 'POST', 
          body: JSON.stringify(orderData) 
        });
      }
      
      async registerUser(userData) {
        if (false) {
          const users = JSON.parse(localStorage.getItem('flowerUsers')) || [];
          const newUser = {
            id: users.length + 1,
            ...userData,
            created_at: Math.floor(Date.now() / 1000)
          };
          users.push(newUser);
          localStorage.setItem('flowerUsers', JSON.stringify(users));
          return Promise.resolve({ success: true, user: newUser });
        }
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
      { 
        id: 1, 
        name: "Корзина «Эйфория»", 
        category_id: 2, 
        price: 15000, 
        description: "Масштабная композиция из розовых и красных роз в белой корзине.",
        tags: ["roses", "basket", "packaging"], 
        image: "images/1.jpeg",
        imgIcon: "🧺", 
        popularity: 95,
        flowers: [{ id: 1, name: "Роза микс", quantity: 31 }]
      },
      { 
        id: 2, 
        name: "Букет «Контраст»", 
        category_id: 4, 
        price: 3500, 
        description: "Белые хризантемы и красные розы в яркой красной упаковке.",
        tags: ["roses", "flowers", "packaging"], 
        image: "images/2.jpeg",
        imgIcon: "🌹", 
        popularity: 90,
        flowers: [{ id: 3, name: "Роза красная", quantity: 5 }, { id: 13, name: "Хризантема", quantity: 4 }]
      },
      { 
        id: 3, 
        name: "Классика с гипсофилой", 
        category_id: 1, 
        price: 3000, 
        description: "Красные розы с воздушной гипсофилой в прозрачной пленке.",
        tags: ["roses", "flowers", "greenery"], 
        image: "images/3.jpeg",
        imgIcon: "🌹", 
        popularity: 85,
        flowers: [{ id: 3, name: "Роза красная", quantity: 7 }]
      },
      { 
        id: 4, 
        name: "Букет «Любимой»", 
        category_id: 1, 
        price: 5500, 
        description: "Алые розы в крафте с деревянным топпером.",
        tags: ["roses", "flowers", "packaging", "gift"], 
        image: "images/4.jpeg",
        imgIcon: "🌹", 
        popularity: 95,
        flowers: [{ id: 3, name: "Роза красная", quantity: 15 }]
      },
      { 
        id: 5, 
        name: "Солнечный день", 
        category_id: 4, 
        price: 3000, 
        description: "Желтые хризантемы и белые альстромерии.",
        tags: ["flowers"], 
        image: "images/5.jpeg",
        imgIcon: "🌼", 
        popularity: 88,
        flowers: [{ id: 13, name: "Хризантема ", quantity: 4 } , { id: 13, name: "Альстромерия", quantity: 3 }]
      },
      { 
        id: 6, 
        name: "Цветочный микс в коробке", 
        category_id: 3, 
        price: 2500, 
        description: "Шляпная коробочка с разноцветным наполнением.",
        tags: ["flowers", "packaging", "box"], 
        image: "images/6.jpeg",
        imgIcon: "📦", 
        popularity: 82,
        flowers: [{ id: 13, name: "Микс", quantity: 1 }]
      },
      { 
        id: 7, 
        name: "Хризантемы - (газетный стиль)", 
        category_id: 4, 
        price: 4000, 
        description: "Разноцветные хризантемы в стильной газетной бумаге.",
        tags: ["flowers", "packaging"], 
        image: "images/7.jpeg",
        imgIcon: "🌼", 
        popularity: 85,
        flowers: [{ id: 13, name: "Хризантема кустовая", quantity: 11 }]
      },
      { 
        id: 8, 
        name: "Розовая нежность в коробке", 
        category_id: 3, 
        price: 4000, 
        description: "Розовые розы в круглой белой коробке с зеленью.",
        tags: ["roses", "packaging", "box", "greenery"], 
        image: "images/8.jpeg",
        imgIcon: "🌸", 
        popularity: 78,
        flowers: [{ id: 1, name: "Микс", quantity: 1 }]
      },
      { 
        id: 9, 
        name: "Кустовое изобилие", 
        category_id: 1, 
        price: 9000, 
        description: "Огромный микс из кустовых роз (кремовые и винные).",
        tags: ["rose-bush", "roses", "flowers"], 
        image: "images/9.jpeg",
        imgIcon: "🌹", 
        popularity: 75,
        flowers: [{ id: 5, name: "Роза кустовая", quantity: 21 }]
      },
      { 
        id: 10, 
        name: "Алый шелк", 
        category_id: 1, 
        price: 6500, 
        description: "Красные розы в белой сетчатой упаковке.",
        tags: ["roses", "flowers", "packaging"], 
        image: "images/10.jpeg",
        imgIcon: "🌹", 
        popularity: 70,
        flowers: [{ id: 3, name: "Роза красная", quantity: 15 }]
      },
      { 
        id: 11, 
        name: "Шик и блеск", 
        category_id: 1, 
        price: 6000, 
        description: "Красные розы с декоративными листьями пальмы.",
        tags: ["roses", "flowers", "greenery"], 
        image: "images/11.jpeg",
        imgIcon: "🌹", 
        popularity: 85,
        flowers: [{ id: 3, name: "Роза красная", quantity: 15 }]
      },
      { 
        id: 12, 
        name: "Розовое созвездие", 
        category_id: 2, 
        price: 10000, 
        description: "Шикарная корзина с кустовыми розами.",
        tags: ["roses", "basket", "packaging"], 
        image: "images/12.jpeg",
        imgIcon: "🧺", 
        popularity: 80,
        flowers: [{ id: 1, name: "Роза розовая", quantity: 15 }]
      },
      { 
        id: 13, 
        name: "Pink Boom", 
        category_id: 2, 
        price: 20000, 
        description: "Элитная корзина c архидеями и кустовыми розами.",
        tags: ["flowers", "basket", "packaging"], 
        image: "images/13.jpeg",
        imgIcon: "🌱", 
        popularity: 88,
        flowers: [{ id: 15, name: "Орхидея", quantity: 7 }, { id: 15, name: "Кустовая роза", quantity: 25 }, { id: 15, name: "Альстромерии", quantity: 11 }]
      },
      { 
        id: 14, 
        name: "Сердце Raffaello", 
        category_id: 3, 
        price: 3500, 
        description: "Коробочка-сердце с нежными розами и конфетами.",
        tags: ["roses", "packaging", "box", "gift"], 
        image: "images/14.jpeg",
        imgIcon: "💝", 
        popularity: 75,
        flowers: [{ id: 5, name: "Роза кустовая", quantity: 3 } , { id: 15, name: "Raffaello", quantity: 7 }]
      },
      { 
        id: 15, 
        name: "Романтический вечер", 
        category_id: 1, 
        price: 4500, 
        description: "Красные розы в пышной розовой упаковке.",
        tags: ["roses", "flowers", "packaging"], 
        image: "images/15.jpeg",
        imgIcon: "🌹", 
        popularity: 82,
        flowers: [{ id: 3, name: "Роза красная", quantity: 11 }]
      },
      { 
        id: 16, 
        name: "Корзина Гербер", 
        category_id: 2, 
        price: 12500, 
        description: "Яркая корзина с разноцветными герберами.",
        tags: ["flowers", "basket", "packaging"], 
        image: "images/16.jpeg",
        imgIcon: "🧺", 
        popularity: 95,
        flowers: [{ id: 21, name: "Гербера микс", quantity: 25 }]
      },
      { 
        id: 17, 
        name: "Сердце «Признание»", 
        category_id: 3, 
        price: 4900, 
        description: "Красная коробка-сердце с белыми цветами и сладостями.",
        tags: ["flowers", "packaging", "box", "gift"], 
        image: "images/17.jpeg",
        imgIcon: "❤️", 
        popularity: 88,
        flowers: [{ id: 13, name: "Кустовая роза", quantity: 1 }, { id: 13, name: "Raffaello", quantity: 9 }]
      },
      { 
        id: 18, 
        name: "Белые Лилии", 
        category_id: 4, 
        price: 2500, 
        description: "Элегантный букет из крупной белой лилии.",
        tags: ["flowers", "lilies"], 
        image: "images/18.jpeg",
        imgIcon: "🌸", 
        popularity: 85,
        flowers: [{ id: 11, name: "Лилия белая", quantity: 1 }]
      }
    ];

    // РАСШИРЕННЫЙ СПИСОК ТЕГОВ ДЛЯ ФИЛЬТРАЦИИ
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

    // ========== СОСТОЯНИЕ ==========
    let cart = JSON.parse(localStorage.getItem('flowerCart')) || [];
    let activeCategory = 0;
    let activeFilterTags = new Set();
    let currentSort = 'popularity';
    let searchQuery = '';
    let products = [...allProducts];
// Загружаем данные из API и объединяем
(async function loadFromAPI() {
    try {
        const res = await fetch('/api/products?limit=200');
        const data = await res.json();
        if (data.success && data.data.length > 0) {
            products = data.data.map(item => {
                const local = allProducts.find(p => p.id === item.id);
                return {
                    ...item,
                    price: Number(item.price),
                    image: (item.photos && item.photos[0]) ? item.photos[0] : (local ? local.image : null),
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

    // ========== НАВИГАЦИЯ ==========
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

    // ========== КОРЗИНА ==========
    function saveCart() { 
      localStorage.setItem('flowerCart', JSON.stringify(cart)); 
      updateCartCount(); 
    }
    
    function updateCartCount() { 
      const count = cart.reduce((sum, item) => sum + item.quantity, 0);
      cartCountSpan.textContent = count; 
    }

    function addToCart(product) {
    const existingItem = cart.find(item => String(item.id) === String(product.id));
    if (existingItem) {
        // Если товар уже в корзине — удаляем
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
    saveCart(); 
    renderCart();
    updateCartButton(productId);
    showToast('Товар удалён из корзины');
}
    function updateQuantity(productId, delta) {
      const item = cart.find(item => String(item.id) === String(productId));
      if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
          removeFromCart(productId);
        } else { 
          saveCart(); 
          renderCart(); 
        }
      }
    }

    // ========== ВАЛИДАЦИЯ ==========
    function validateForm(name, phone, address) {
      let isValid = true;
      document.querySelectorAll('.error-message').forEach(el => el.remove());
      ['customerName', 'customerPhone', 'customerAddress'].forEach(fieldId => {
        const el = document.getElementById(fieldId); 
        if (el) el.classList.remove('error');
      });

      const nameRegex = /^[а-яА-ЯёЁa-zA-Z]+$/;
      if (!name || name.length < 2) {
        showError('customerName', 'Введите имя (минимум 2 буквы)');
        isValid = false;
      } else if (!nameRegex.test(name)) {
        showError('customerName', 'Имя должно содержать только буквы (без пробелов и цифр)');
        isValid = false;
      }

      if (!phone) {
        showError('customerPhone', 'Введите номер телефона');
        isValid = false;
      } else {
        let cleanPhone = phone.replace(/\D/g, '');
        if (cleanPhone.startsWith('8')) cleanPhone = '7' + cleanPhone.slice(1);
        if (!cleanPhone.startsWith('7')) cleanPhone = '7' + cleanPhone;
        if (cleanPhone.length !== 11) {
          showError('customerPhone', 'Номер должен содержать 11 цифр');
          isValid = false;
        }
      }

      if (!address || address.length < 5) {
        showError('customerAddress', 'Введите полный адрес доставки');
        isValid = false;
      }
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

    // ========== РЕНДЕР КОРЗИНЫ ==========
    function renderCart() {
      if (cart.length === 0) {
        cartContent.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-bag" style="font-size: 48px; opacity: 0.2; margin-bottom: 16px;"></i><p>Ваша корзина пуста</p></div>`;
        return;
      }

      let total = 0;
      let html = '<div class="cart-items">';
      cart.forEach(item => {
        total += item.price * item.quantity;
        html += `
          <div class="cart-item">
            <div class="cart-item-img"><img src="${item.image || ''}" style="width:100%; height:100%; object-fit:cover; border-radius:20px;" onerror="this.parentElement.innerHTML='${item.imgIcon || '💐'}'"></div>
            <div class="cart-item-info">
              <div class="cart-item-title">${item.name}</div>
              <div class="cart-item-price">${formatPrice(item.price)} ₽</div>
              ${item.description ? `<div style="font-size:12px; color:#8b7355;">${item.description.substring(0, 50)}...</div>` : ''}
            </div>
            <div class="cart-item-controls">
              <button class="quantity-btn" onclick="window.updateCartQuantity('${item.id}', -1)">−</button>
              <span class="cart-item-quantity">${item.quantity}</span>
              <button class="quantity-btn" onclick="window.updateCartQuantity('${item.id}', 1)">+</button>
              <i class="fas fa-trash-can remove-item" onclick="window.removeCartItem('${item.id}')"></i>
            </div>
          </div>
        `;
      });
      html += `</div>
        <div class="cart-summary">
          <div class="cart-total"><span>Итого:</span><span>${formatPrice(total)} ₽</span></div>
          <div class="checkout-form">
            <h3>Оформление доставки</h3>
            <div class="form-group">
              <label>Ваше имя</label>
              <input type="text" id="customerName" placeholder="Иван">
            </div>
            <div class="form-group">
              <label>Номер телефона</label>
              <input type="tel" id="customerPhone" placeholder="+7 (___) ___-__-__">
            </div>
            <div class="form-group suggestions-wrapper">
              <label>Адрес доставки</label>
              <input type="text" id="customerAddress" placeholder="Город, улица, дом" autocomplete="off">
            </div>
            <button class="checkout-btn" onclick="window.submitOrder()">Оформить заказ</button>
          </div>
        </div>`;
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

      $('#customerName').on('input', function() {
        this.value = this.value.replace(/[^а-яА-ЯёЁa-zA-Z]/g, '');
      });
    }

    window.updateCartQuantity = (id, delta) => updateQuantity(id, delta);
    window.removeCartItem = (id) => removeFromCart(id);

    window.submitOrder = async () => {
      const name = $('#customerName').val()?.trim() || '';
      const phone = $('#customerPhone').val()?.trim() || '';
      const address = $('#customerAddress').val()?.trim() || '';
      
      if (!validateForm(name, phone, address)) return;
      if (cart.length === 0) { 
        showToast('Корзина пуста', 'error'); 
        return; 
      }

      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const orderData = {
        users_id: null,
        customer_name: name,
        customer_phone: phone,
        address: address,
        items: cart.map(item => ({ products_id: parseInt(item.id), price: Number(item.price), quantity: item.quantity || 1 })),
        total: total,
        orders_status_id: 1
      };

      try {
        const result = await api.createOrder(orderData);
        if (result.success) {
          showToast(`✅ Заказ #${result.orderId || 'оформлен'}! Спасибо за заказ!`);
          cart = []; 
          saveCart();
          cartModal.classList.remove('active');
        }
      } catch (error) {
        showToast('Ошибка при оформлении заказа', 'error');
      }
    };

    // ========== РЕНДЕР КАТАЛОГА ==========
    function filterAndSortProducts() {
      let filtered = activeCategory === 0 
        ? [...products] 
        : products.filter(p => p.category_id === activeCategory);
      
      // Поиск по названию и описанию
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(p => 
          p.name.toLowerCase().includes(query) || 
          p.description.toLowerCase().includes(query)
        );
      }
      
      if (activeFilterTags.size > 0) {
        filtered = filtered.filter(p => {
          for (let tag of activeFilterTags) {
            if (!p.tags.includes(tag)) return false;
          }
          return true;
        });
      }
      
      switch(currentSort) {
        case 'price_asc': 
          filtered.sort((a,b) => a.price - b.price); 
          break;
        case 'price_desc': 
          filtered.sort((a,b) => b.price - a.price); 
          break;
        case 'name_asc': 
          filtered.sort((a,b) => a.name.localeCompare(b.name)); 
          break;
        case 'name_desc': 
          filtered.sort((a,b) => b.name.localeCompare(a.name)); 
          break;
        default: 
          filtered.sort((a,b) => (b.popularity || 0) - (a.popularity || 0));
      }
      return filtered;
    }

    function renderProducts() {
      const filtered = filterAndSortProducts();
      
      // Обновляем заголовок если есть поиск
      if (searchQuery.trim() !== '') {
        document.getElementById('pageTitleText').textContent = `ПОИСК: "${searchQuery}"`;
      } else {
        document.getElementById('pageTitleText').textContent = 
          activeCategory === 0 ? 'ВСЕ ЦВЕТЫ' : categories.find(c => c.id === activeCategory)?.name.toUpperCase() || 'КАТАЛОГ';
      }
      
      if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:60px; color:#8b7355;"><i class="fas fa-search" style="font-size:48px; opacity:0.3; margin-bottom:16px;"></i><p>Ничего не найдено</p></div>`;
        return;
      }
      
      grid.innerHTML = filtered.map(prod => `
        <div class="product-card">
          <div class="product-img">
            <img src="${prod.image}" alt="${prod.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span style=\\'font-size:56px;\\'>${prod.imgIcon}</span>'">
          </div>
          <div class="product-cat">${getCatName(prod.category_id)}</div>
          <div class="product-title">${prod.name}</div>
          <div class="product-description">${prod.description.substring(0, 60)}${prod.description.length > 60 ? '...' : ''}</div>
          <div class="product-price">${formatPrice(prod.price)} <small>₽</small></div>
          <div class="product-actions">
            <button class="btn-add-cart" data-id="${prod.id}"><i class="fas fa-cart-plus"></i> В корзину</button>
            <button class="btn-detail" data-id="${prod.id}"><i class="fas fa-info"></i></button>
          </div>
        </div>
      `).join('');
      
      document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = parseInt(btn.dataset.id);
          const product = products.find(p => p.id === id);
          if (product) addToCart(product);
        });
      });
      
      document.querySelectorAll('.btn-detail').forEach(btn => {
        btn.addEventListener('click', () => showProductDetail(parseInt(btn.dataset.id)));
      });
    }

    function getCatName(categoryId) {
      const cat = categories.find(c => c.id === categoryId);
      return cat ? cat.name : 'Другое';
    }

    function showProductDetail(productId) {
      const product = products.find(p => p.id === productId);
      if (!product) return;
      
      const modal = document.getElementById('productModal');
      document.getElementById('modalProductTitle').textContent = product.name;
      
      let flowersHtml = '';
      if (product.flowers && product.flowers.length > 0) {
        flowersHtml = `
          <div style="margin-top: 16px;">
            <h4 style="margin-bottom: 8px; color: #2d1b13;">Состав букета:</h4>
            <ul style="list-style: none; padding: 0;">
              ${product.flowers.map(f => `
                <li style="padding: 4px 0; color: #5a3a2a;">
                  <i class="fas fa-seedling" style="color: #c75b5b; margin-right: 8px;"></i>
                  ${f.name} — ${f.quantity} шт.
                </li>
              `).join('')}
            </ul>
          </div>
        `;
      }
      
      document.getElementById('productDetailContent').innerHTML = `
        <div style="text-align: center; margin-bottom: 24px;">
          <img src="${product.image}" alt="${product.name}" style="width: 100%; max-height: 300px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;" onerror="this.style.display='none'; this.parentElement.insertAdjacentHTML('afterbegin', '<div style=\\'font-size:80px; margin-bottom:20px;\\'>${product.imgIcon}</div>')">
          <div style="font-size: 32px; font-weight: 700; color: #2d1b13; margin-bottom: 8px;">${formatPrice(product.price)} ₽</div>
          <div style="color: #8b7355; margin-bottom: 16px;">${product.description || 'Прекрасный выбор'}</div>
          ${flowersHtml}
        </div>
        <div style="display: flex; gap: 12px;">
          <button class="btn-add-cart" onclick="window.addToCartFromModal(${product.id})" style="flex: 1;"><i class="fas fa-cart-plus"></i> Добавить в корзину</button>
          <button class="btn-detail" onclick="closeProductModal()">Закрыть</button>
        </div>
      `;
      modal.classList.add('active');
    }

    window.addToCartFromModal = (productId) => {
      const product = products.find(p => p.id === productId);
      if (product) addToCart(product);
      closeProductModal();
    };

    window.closeProductModal = () => {
      document.getElementById('productModal').classList.remove('active');
    };

    // ========== ПОИСК ==========
    // ========== ПОИСК ==========
function showSearchUI() {
  const headerIcons = document.querySelector('.header-icons');
  const existingSearch = document.getElementById('searchInputBox');
  
  if (existingSearch) {
    existingSearch.remove();
    searchQuery = '';
    renderProducts();
    return;
  }
  
  const searchBox = document.createElement('div');
  searchBox.id = 'searchInputBox';
  searchBox.style.cssText = `
    display: flex;
    align-items: center;
    gap: 8px;
    background: white;
    padding: 4px;
    border-radius: 100px;
    border: 2px solid #A34343;
    box-shadow: 0 4px 20px rgba(163, 67, 67, 0.2);
    animation: fadeIn 0.3s;
    margin-left: 12px;
  `;
  
  searchBox.innerHTML = `
    <input type="text" id="searchInput" placeholder="Поиск цветов..." style="
      border: none;
      outline: none;
      padding: 10px 16px;
      font-size: 14px;
      width: 200px;
      background: transparent;
      font-family: 'Inter', sans-serif;
      color: #2D2926;
    ">
    <button id="searchSubmitBtn" style="
      background: #A34343;
      border: none;
      color: white;
      padding: 10px 20px;
      border-radius: 100px;
      cursor: pointer;
      font-weight: 600;
      font-size: 13px;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 6px;
      font-family: 'Inter', sans-serif;
    "><i class="fas fa-search"></i> Найти</button>
    <button id="closeSearch" style="
      background: #F5F0EB;
      border: none;
      color: #5A3A2A;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      transition: all 0.2s;
      margin-right: 4px;
    ">×</button>
  `;
  
  const constructorIcon = document.getElementById('constructorIcon');
  headerIcons.insertBefore(searchBox, constructorIcon);
  
  const searchInput = document.getElementById('searchInput');
  searchInput.focus();
  
  // Поиск при нажатии Enter
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      performSearch(searchInput.value);
    }
  });
  
  // Поиск по клику на кнопку "Найти"
  document.getElementById('searchSubmitBtn').addEventListener('click', () => {
    performSearch(searchInput.value);
  });
  
  // Живой поиск при вводе (опционально, можно убрать если не нужен)
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });
  
  document.getElementById('closeSearch').addEventListener('click', () => {
    searchBox.remove();
    searchQuery = '';
    renderProducts();
  });
  
  document.addEventListener('keydown', function closeOnEsc(e) {
    if (e.key === 'Escape') {
      searchBox.remove();
      searchQuery = '';
      renderProducts();
      document.removeEventListener('keydown', closeOnEsc);
    }
  });
  
  function performSearch(query) {
    searchQuery = query;
    renderProducts();
    // Показать уведомление о результатах
    const filtered = filterAndSortProducts();
    if (query.trim() !== '') {
      showToast(`🔍 Найдено: ${filtered.length} товаров`);
    }
  }
}
    // ========== КОНСТРУКТОР ==========
    let selectedComponents = { flowers: {}, greenery: {}, packaging: {} };

    function renderConstructor() {
      let total = 0;
      let html = '<div class="constructor-grid">';
      
      html += '<div class="constructor-section"><h3 style="margin-bottom:16px;"><i class="fas fa-fan"></i> Цветы</h3>';
      bouquetComponents.flowers.forEach(f => {
        const qty = selectedComponents.flowers[f.id] || 0;
        total += f.price * qty;
        html += `
          <div class="constructor-item">
            <div class="constructor-item-info">
              <div class="constructor-item-name">${f.icon} ${f.name}</div>
              <div class="constructor-item-price">${formatPrice(f.price)} ₽ / шт</div>
            </div>
            <div class="constructor-item-controls">
              <button class="quantity-btn" onclick="window.updateComponent('flower',${f.id}, -1)">−</button>
              <span class="constructor-quantity">${qty}</span>
              <button class="quantity-btn" onclick="window.updateComponent('flower',${f.id}, 1)">+</button>
            </div>
          </div>
        `;
      });
      html += '</div>';
      
      html += '<div class="constructor-section"><h3 style="margin-bottom:16px;"><i class="fas fa-leaf"></i> Зелень</h3>';
      bouquetComponents.greenery.forEach(g => {
        const qty = selectedComponents.greenery[g.id] || 0;
        total += g.price * qty;
        html += `
          <div class="constructor-item">
            <div class="constructor-item-info">
              <div class="constructor-item-name">${g.icon} ${g.name}</div>
              <div class="constructor-item-price">${formatPrice(g.price)} ₽ / шт</div>
            </div>
            <div class="constructor-item-controls">
              <button class="quantity-btn" onclick="window.updateComponent('green',${g.id}, -1)">−</button>
              <span class="constructor-quantity">${qty}</span>
              <button class="quantity-btn" onclick="window.updateComponent('green',${g.id}, 1)">+</button>
            </div>
          </div>
        `;
      });
      html += '</div>';
      
      html += '<div class="constructor-section" style="grid-column: span 2;"><h3 style="margin-bottom:16px;"><i class="fas fa-gift"></i> Упаковка</h3>';
      bouquetComponents.packaging.forEach(p => {
        const qty = selectedComponents.packaging[p.id] || 0;
        total += p.price * qty;
        html += `
          <div class="constructor-item">
            <div class="constructor-item-info">
              <div class="constructor-item-name">${p.icon} ${p.name}</div>
              <div class="constructor-item-price">${formatPrice(p.price)} ₽</div>
            </div>
            <div class="constructor-item-controls">
              <button class="quantity-btn" onclick="window.updateComponent('pack',${p.id}, -1)">−</button>
              <span class="constructor-quantity">${qty}</span>
              <button class="quantity-btn" onclick="window.updateComponent('pack',${p.id}, 1)">+</button>
            </div>
          </div>
        `;
      });
      html += '</div></div>';
      
      html += `
        <div class="constructor-total">
          <span>Итого букет:</span>
          <span>${formatPrice(total)} ₽</span>
        </div>
        <button class="checkout-btn" onclick="window.addCustomBouquetToCart()" style="margin-top: 16px;">
          <i class="fas fa-cart-plus"></i> Добавить в корзину
        </button>
      `;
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
      let total = 0;
      let description = [];
      let flowerIds = [];
      
      ['flowers', 'greenery', 'packaging'].forEach(cat => {
        const obj = selectedComponents[cat];
        Object.entries(obj).forEach(([id, qty]) => {
          let comp = null;
          if (cat === 'flowers') comp = bouquetComponents.flowers.find(c => c.id === parseInt(id));
          else if (cat === 'greenery') comp = bouquetComponents.greenery.find(c => c.id === parseInt(id));
          else comp = bouquetComponents.packaging.find(c => c.id === parseInt(id));
          
          if (comp) {
            total += comp.price * qty;
            description.push(`${comp.name} x${qty}`);
            flowerIds.push({ id: comp.id, name: comp.name, quantity: qty });
          }
        });
      });
      
      if (total === 0) {
        showToast('Выберите хотя бы один компонент', 'error');
        return;
      }

      const customProduct = {
        id: 'custom_' + Date.now(),
        name: 'Кастомный букет',
        price: total,
        image: null,
        imgIcon: '💐',
        description: description.join(', '),
        flowers: flowerIds,
        quantity: 1,
        category_id: 8
      };
      
      addToCart(customProduct);
      selectedComponents = { flowers: {}, greenery: {}, packaging: {} };
      renderConstructor();
      constructorModal.classList.remove('active');
    };
function updateCartButton(productId) {
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        if (parseInt(btn.dataset.id) === parseInt(productId)) {
            const inCart = cart.some(item => String(item.id) === String(productId));
            if (inCart) {
                btn.innerHTML = '<i class="fas fa-check"></i> В корзине';
                btn.style.background = '#2d1b13';
                btn.style.boxShadow = '0 4px 12px rgba(45, 27, 19, 0.3)';
                btn.style.border = 'none';
            } else {
                btn.innerHTML = '<i class="fas fa-cart-plus"></i> В корзину';
                btn.style.background = 'linear-gradient(135deg, #c75b5b, #a83e3e)';
                btn.style.boxShadow = '0 4px 12px rgba(199, 91, 91, 0.2)';
                btn.style.border = 'none';
            }
        }
    });
}
    // ========== ИНИЦИАЛИЗАЦИЯ ==========
    function initUI() {
      const categoryTabs = document.getElementById('categoryTabs');
      let tabsHtml = `<div class="cat-tab ${0 === activeCategory ? 'active' : ''}" data-cat="0">
        <i class="fas fa-border-all"></i> Все цветы
      </div>`;
      
      tabsHtml += categories.map(cat => `
        <div class="cat-tab ${cat.id === activeCategory ? 'active' : ''}" data-cat="${cat.id}">
          <i class="fas ${cat.icon}"></i> ${cat.name}
        </div>
      `).join('');
      
      categoryTabs.innerHTML = tabsHtml;

      const filterTagsDiv = document.getElementById('filterTags');
      filterTagsDiv.innerHTML = `
        <span style="font-weight:600; margin-right:8px; color:#5a3a2a;">Характеристики:</span>
        ${filterTagsList.map(tag => `<span class="badge" data-filter="${tag.id}"><i class="fas ${tag.icon}"></i> ${tag.name}</span>`).join('')}
        <button class="clear-filter-btn" id="clearFiltersBtn"><i class="fas fa-eraser"></i> Очистить</button>
      `;

      attachEventListeners();
    }

    function attachEventListeners() {
      document.querySelectorAll('.cat-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          activeCategory = parseInt(tab.dataset.cat, 10);
          document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          
          const catName = activeCategory === 0 ? 'Каталог' : getCatName(activeCategory);
          document.getElementById('breadcrumbCat').textContent = catName;
          document.getElementById('pageTitleText').textContent = 
            activeCategory === 0 ? 'ВСЕ ЦВЕТЫ' : categories.find(c => c.id === activeCategory)?.name.toUpperCase() || 'КАТАЛОГ';
          renderProducts();
        });
      });

      sortSelect.addEventListener('change', (e) => { 
        currentSort = e.target.value; 
        renderProducts(); 
      });

      document.querySelectorAll('.badge[data-filter]').forEach(badge => {
        badge.addEventListener('click', () => {
          const filter = badge.dataset.filter;
          if (activeFilterTags.has(filter)) { 
            activeFilterTags.delete(filter); 
            badge.classList.remove('active-filter'); 
          } else { 
            activeFilterTags.add(filter); 
            badge.classList.add('active-filter'); 
          }
          renderProducts();
        });
      });

      document.getElementById('clearFiltersBtn').addEventListener('click', () => {
        activeFilterTags.clear();
        document.querySelectorAll('.badge[data-filter]').forEach(b => b.classList.remove('active-filter'));
        renderProducts();
      });

      document.getElementById('cartIcon').addEventListener('click', () => { 
        renderCart(); 
        cartModal.classList.add('active'); 
      });
      
      document.getElementById('closeCartModal').addEventListener('click', () => {
        cartModal.classList.remove('active');
      });
      
      cartModal.addEventListener('click', (e) => { 
        if (e.target === cartModal) cartModal.classList.remove('active'); 
      });

      document.getElementById('searchIcon').addEventListener('click', () => {
        showSearchUI();
      });

      document.getElementById('constructorIcon').addEventListener('click', () => {
        renderConstructor();
        constructorModal.classList.add('active');
      });
      
      document.getElementById('closeConstructorModal').addEventListener('click', () => {
        constructorModal.classList.remove('active');
      });
      
      constructorModal.addEventListener('click', (e) => { 
        if (e.target === constructorModal) constructorModal.classList.remove('active'); 
      });

      document.getElementById('productModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('productModal')) closeProductModal();
      });
    }

    initUI();
    renderProducts();
    updateCartCount();
  })();
  
