// ==================== 書籍資料庫 ====================
const booksData = [
    {
        id: 1,
        title: "午夜巴黎的浪漫",
        author: "艾米莉·羅森",
        category: "fiction",
        price: 350,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
        badge: "暢銷",
        featured: true,
        description: "一段穿越時空的愛情故事，帶你重溫巴黎的黃金年代"
    },
    {
        id: 2,
        title: "數位轉型策略",
        author: "張明哲",
        category: "business",
        price: 480,
        image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop",
        badge: "新品",
        featured: true,
        description: "企業數位化的完整指南，引領你邁向未來"
    },
    {
        id: 3,
        title: "人工智慧時代",
        author: "李維斯博士",
        category: "tech",
        price: 520,
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=600&fit=crop",
        badge: "熱門",
        featured: true,
        description: "深入探討AI如何改變我們的生活與工作"
    },
    {
        id: 4,
        title: "極簡生活美學",
        author: "木村由美",
        category: "lifestyle",
        price: 380,
        image: "https://images.unsplash.com/photo-1490633874781-1c63cc424610?w=400&h=600&fit=crop",
        badge: "",
        featured: false,
        description: "學習日式極簡，打造理想生活空間"
    },
    {
        id: 5,
        title: "設計思考革命",
        author: "保羅·史密斯",
        category: "art",
        price: 450,
        image: "https://images.unsplash.com/photo-1621329427374-972a766d81c4?w=400&h=600&fit=crop",
        badge: "推薦",
        featured: true,
        description: "創新設計方法論，激發無限創意可能"
    },
    {
        id: 6,
        title: "東京謀殺案",
        author: "山田太郎",
        category: "fiction",
        price: 320,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
        badge: "",
        featured: false,
        description: "一樁離奇命案，揭開東京暗黑面紗"
    },
    {
        id: 7,
        title: "金融市場投資學",
        author: "王財富",
        category: "business",
        price: 580,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
        badge: "",
        featured: false,
        description: "掌握投資原理，創造財富自由"
    },
    {
        id: 8,
        title: "區塊鏈技術解密",
        author: "中本聰研究團隊",
        category: "tech",
        price: 490,
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=600&fit=crop",
        badge: "新品",
        featured: true,
        description: "深入淺出解析區塊鏈核心技術"
    },
    {
        id: 9,
        title: "水彩畫的藝術",
        author: "安娜·布魯克",
        category: "art",
        price: 420,
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=600&fit=crop",
        badge: "",
        featured: false,
        description: "從基礎到進階，水彩繪畫完全指南"
    },
    {
        id: 10,
        title: "咖啡師養成手冊",
        author: "馬可·羅西",
        category: "lifestyle",
        price: 360,
        image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop",
        badge: "熱門",
        featured: true,
        description: "專業咖啡技藝，在家也能沖煮完美咖啡"
    },
    {
        id: 11,
        title: "星際迷航傳說",
        author: "艾莉森·凱",
        category: "fiction",
        price: 390,
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=600&fit=crop",
        badge: "",
        featured: false,
        description: "史詩級太空冒險，探索未知宇宙"
    },
    {
        id: 12,
        title: "創業實戰指南",
        author: "史蒂夫·約翰遜",
        category: "business",
        price: 550,
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=600&fit=crop",
        badge: "暢銷",
        featured: true,
        description: "從零到一，打造成功事業的實戰經驗"
    },
    {
        id: 13,
        title: "攝影藝術精髓",
        author: "安東尼奧·桑切斯",
        category: "art",
        price: 480,
        image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=600&fit=crop",
        badge: "推薦",
        featured: true,
        description: "掌握光影構圖，捕捉生活美好瞬間"
    },
    {
        id: 14,
        title: "量子物理入門",
        author: "理查·費曼",
        category: "tech",
        price: 520,
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=600&fit=crop",
        badge: "",
        featured: false,
        description: "揭開量子世界的神秘面紗"
    },
    {
        id: 15,
        title: "禪意生活哲學",
        author: "鈴木大拙",
        category: "lifestyle",
        price: 350,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
        badge: "",
        featured: false,
        description: "東方智慧融入現代生活的實踐"
    }
];

// ==================== 全域變數 ====================
let cart = [];
let currentCategory = 'all';
let currentSort = 'featured';

// ==================== 初始化 ====================
$(document).ready(function() {
    // 載入畫面
    setTimeout(function() {
        $('#loadingScreen').addClass('hidden');
    }, 2000);
    
    // 創建粒子效果
    createParticles();
    
    // 初始化輪播
    initCarousel();
    
    // 渲染書籍
    renderBooks();
    
    // 設置事件監聽
    setupEventListeners();
    
    // 更新購物車計數
    updateCartCount();
    
    // 數字動畫
    animateStats();
    
    // 滾動到視圖時觸發動畫
    setupScrollAnimations();
    
    // 添加書籍卡片動畫延遲
    $('.book-card').each(function(index) {
        $(this).css('animation-delay', (index * 0.1) + 's');
    });
});

// ==================== 事件監聽器 ====================
function setupEventListeners() {
    // 分類篩選
    $('.filter-tab').on('click', function() {
        $('.filter-tab').removeClass('active');
        $(this).addClass('active');
        currentCategory = $(this).data('category');
        renderBooks();
    });
    
    // 排序選擇
    $('#sortSelect').on('change', function() {
        currentSort = $(this).val();
        renderBooks();
    });
    
    // 購物車按鈕
    $('#cartBtn').on('click', function() {
        openCart();
    });
    
    $('#closeCart').on('click', function() {
        closeCart();
    });
    
    $('#overlay').on('click', function() {
        closeCart();
    });
    
    // 搜尋功能
    $('#searchInput').on('input', function() {
        const searchTerm = $(this).val().toLowerCase();
        filterBooksBySearch(searchTerm);
    });
    
    // CTA 按鈕
    $('.cta-button').on('click', function() {
        $('html, body').animate({
            scrollTop: $('.books-section').offset().top - 100
        }, 800);
    });
    
    // 電子報訂閱
    $('#newsletterForm').on('submit', function(e) {
        e.preventDefault();
        const email = $(this).find('input[type="email"]').val();
        showToast('訂閱成功！感謝您的支持');
        $(this).find('input[type="email"]').val('');
    });
    
    // 回到頂部按鈕
    $('#scrollToTop').on('click', function() {
        $('html, body').animate({ scrollTop: 0 }, 800);
    });
    
    // VIP 會員按鈕
    $('.membership-btn').on('click', function() {
        showToast('VIP 會員功能即將推出！');
    });
}

// ==================== 渲染書籍 ====================
function renderBooks() {
    const $grid = $('#booksGrid');
    $grid.empty();
    
    let filteredBooks = booksData;
    
    // 分類篩選
    if (currentCategory !== 'all') {
        filteredBooks = filteredBooks.filter(book => book.category === currentCategory);
    }
    
    // 排序
    filteredBooks = sortBooks(filteredBooks);
    
    // 渲染書籍卡片
    filteredBooks.forEach((book, index) => {
        const bookCard = createBookCard(book, index);
        $grid.append(bookCard);
    });
    
    // 添加到購物車事件
    $('.add-to-cart-btn').on('click', function() {
        const bookId = parseInt($(this).data('id'));
        addToCart(bookId);
    });
}

// ==================== 創建書籍卡片 ====================
function createBookCard(book, index) {
    const badge = book.badge ? `<span class="book-badge">${book.badge}</span>` : '';
    
    return `
        <div class="book-card" style="animation-delay: ${index * 0.1}s">
            <div class="book-cover-wrapper">
                <img src="${book.image}" alt="${book.title}" class="book-cover">
                ${badge}
            </div>
            <div class="book-info">
                <div class="book-category">${getCategoryName(book.category)}</div>
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <div class="book-footer">
                    <span class="book-price">NT$ ${book.price}</span>
                    <button class="add-to-cart-btn" data-id="${book.id}">加入購物車</button>
                </div>
            </div>
        </div>
    `;
}

// ==================== 排序書籍 ====================
function sortBooks(books) {
    let sorted = [...books];
    
    switch(currentSort) {
        case 'featured':
            sorted.sort((a, b) => b.featured - a.featured);
            break;
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            sorted.reverse();
            break;
    }
    
    return sorted;
}

// ==================== 搜尋篩選 ====================
function filterBooksBySearch(searchTerm) {
    if (searchTerm === '') {
        renderBooks();
        return;
    }
    
    const filtered = booksData.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm)
    );
    
    const $grid = $('#booksGrid');
    $grid.empty();
    
    if (filtered.length === 0) {
        $grid.append(`
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 0; color: var(--color-text-secondary);">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="opacity: 0.3; margin-bottom: 1rem;">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                </svg>
                <h3>找不到符合的書籍</h3>
                <p>試試其他關鍵字吧！</p>
            </div>
        `);
    } else {
        filtered.forEach((book, index) => {
            const bookCard = createBookCard(book, index);
            $grid.append(bookCard);
        });
        
        $('.add-to-cart-btn').on('click', function() {
            const bookId = parseInt($(this).data('id'));
            addToCart(bookId);
        });
    }
}

// ==================== 購物車功能 ====================
function addToCart(bookId) {
    const book = booksData.find(b => b.id === bookId);
    
    if (!book) return;
    
    // 檢查是否已在購物車
    const existingItem = cart.find(item => item.id === bookId);
    
    if (existingItem) {
        showToast('此書籍已在購物車中');
        return;
    }
    
    cart.push(book);
    updateCartCount();
    renderCartItems();
    showToast('已加入購物車');
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    updateCartCount();
    renderCartItems();
    showToast('已移除商品');
}

function renderCartItems() {
    const $cartItems = $('#cartItems');
    $cartItems.empty();
    
    if (cart.length === 0) {
        $cartItems.html(`
            <div class="empty-cart">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <p>購物車是空的</p>
                <span>快去挑選喜歡的書籍吧！</span>
            </div>
        `);
    } else {
        cart.forEach(item => {
            const cartItem = `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${item.title}</h4>
                        <p class="cart-item-author">${item.author}</p>
                        <p class="cart-item-price">NT$ ${item.price}</p>
                    </div>
                    <button class="remove-item" data-id="${item.id}">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
            `;
            $cartItems.append(cartItem);
        });
        
        // 綁定移除按鈕事件
        $('.remove-item').on('click', function() {
            const bookId = parseInt($(this).data('id'));
            removeFromCart(bookId);
        });
    }
    
    updateTotalPrice();
}

function updateCartCount() {
    $('#cartCount').text(cart.length);
    
    if (cart.length > 0) {
        $('#cartCount').css('display', 'block');
    } else {
        $('#cartCount').css('display', 'none');
    }
}

function updateTotalPrice() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    $('#totalPrice').text(`NT$ ${total}`);
}

function openCart() {
    $('#cartSidebar').addClass('active');
    $('#overlay').addClass('active');
    $('body').css('overflow', 'hidden');
    renderCartItems();
}

function closeCart() {
    $('#cartSidebar').removeClass('active');
    $('#overlay').removeClass('active');
    $('body').css('overflow', 'auto');
}

// ==================== Toast 通知 ====================
function showToast(message) {
    const $toast = $('#toast');
    $('#toastMessage').text(message);
    $toast.addClass('show');
    
    setTimeout(() => {
        $toast.removeClass('show');
    }, 2500);
}

// ==================== 工具函數 ====================
function getCategoryName(category) {
    const categories = {
        'fiction': '文學小說',
        'business': '商業理財',
        'tech': '科技資訊',
        'art': '藝術設計',
        'lifestyle': '生活風格'
    };
    return categories[category] || category;
}

// ==================== 粒子效果 ====================
function createParticles() {
    const particlesContainer = $('#particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = $('<div class="particle"></div>');
        const left = Math.random() * 100;
        const delay = Math.random() * 20;
        const duration = 15 + Math.random() * 10;
        
        particle.css({
            left: left + '%',
            'animation-delay': delay + 's',
            'animation-duration': duration + 's'
        });
        
        particlesContainer.append(particle);
    }
}

// ==================== 輪播功能 ====================
let currentSlide = 0;
let carouselInterval;

function initCarousel() {
    const featuredBooks = booksData.filter(book => book.featured).slice(0, 6);
    const $track = $('#carouselTrack');
    const $indicators = $('#carouselIndicators');
    
    // 渲染輪播項目
    featuredBooks.forEach(book => {
        const item = `
            <div class="carousel-item">
                <img src="${book.image}" alt="${book.title}" class="carousel-image">
                <div class="carousel-info">
                    <div class="carousel-category">${getCategoryName(book.category)}</div>
                    <h3 class="carousel-title">${book.title}</h3>
                    <p class="carousel-author">作者：${book.author}</p>
                    <p class="carousel-description">${book.description}</p>
                    <div class="carousel-price">NT$ ${book.price}</div>
                </div>
            </div>
        `;
        $track.append(item);
    });
    
    // 創建指示器
    const slideCount = Math.ceil(featuredBooks.length / 3);
    for (let i = 0; i < slideCount; i++) {
        const indicator = $('<div class="carousel-indicator"></div>');
        if (i === 0) indicator.addClass('active');
        indicator.on('click', function() {
            goToSlide(i);
        });
        $indicators.append(indicator);
    }
    
    // 輪播控制
    $('#prevBtn').on('click', () => changeSlide(-1));
    $('#nextBtn').on('click', () => changeSlide(1));
    
    // 自動輪播
    startAutoSlide();
}

function changeSlide(direction) {
    const itemWidth = $('.carousel-item').outerWidth(true);
    const slideCount = Math.ceil($('.carousel-item').length / 3);
    
    currentSlide += direction;
    
    if (currentSlide < 0) {
        currentSlide = slideCount - 1;
    } else if (currentSlide >= slideCount) {
        currentSlide = 0;
    }
    
    goToSlide(currentSlide);
}

function goToSlide(index) {
    currentSlide = index;
    const itemWidth = $('.carousel-item').outerWidth(true);
    const offset = -currentSlide * itemWidth * 3;
    
    $('#carouselTrack').css('transform', `translateX(${offset}px)`);
    
    $('.carousel-indicator').removeClass('active');
    $('.carousel-indicator').eq(currentSlide).addClass('active');
    
    // 重置自動輪播
    clearInterval(carouselInterval);
    startAutoSlide();
}

function startAutoSlide() {
    carouselInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

// ==================== 統計數字動畫 ====================
function animateStats() {
    $('.stat-number').each(function() {
        const $this = $(this);
        const target = parseFloat($this.data('target'));
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (target % 1 === 0) {
                $this.text(Math.floor(current).toLocaleString());
            } else {
                $this.text(current.toFixed(1));
            }
        }, 16);
    });
}

// ==================== 滾動動畫 ====================
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $(entry.target).addClass('visible');
            }
        });
    }, observerOptions);
    
    // 觀察各個區塊
    $('.stats-section, .authors-section, .reviews-section, .membership-section').each(function() {
        observer.observe(this);
    });
}

// ==================== 滾動動畫 ====================
$(window).on('scroll', function() {
    const scrollPos = $(window).scrollTop();
    
    // 導航欄陰影效果
    if (scrollPos > 50) {
        $('.navbar').css('box-shadow', '0 4px 20px rgba(0, 0, 0, 0.3)');
    } else {
        $('.navbar').css('box-shadow', 'none');
    }
    
    // 回到頂部按鈕顯示
    if (scrollPos > 300) {
        $('#scrollToTop').addClass('visible');
    } else {
        $('#scrollToTop').removeClass('visible');
    }
    
    // 視差效果
    const heroOffset = scrollPos * 0.5;
    $('.hero-decoration').css('transform', `translateY(-50%) translateY(${heroOffset}px)`);
});

// ==================== 結帳功能 ====================
$('.checkout-btn').on('click', function() {
    if (cart.length === 0) {
        showToast('購物車是空的');
        return;
    }
    
    // 這裡可以添加實際的結帳邏輯
    showToast('準備前往結帳頁面...');
    
    setTimeout(() => {
        alert(`訂單總金額: NT$ ${cart.reduce((sum, item) => sum + item.price, 0)}\n感謝您的購買！`);
        cart = [];
        updateCartCount();
        renderCartItems();
        closeCart();
    }, 1000);
});
