// 1. Məhsul siyahısı (Array)
const products = [
    { id: 1, name: "iPhone 15 Pro", category: "Telefon", price: 2500, emoji: "📱" },
    { id: 2, name: "MacBook Pro M3", category: "Noutbuk", price: 3800, emoji: "💻" },
    { id: 3, name: "AirPods Pro 2", category: "Aksesuar", price: 500, emoji: "🎧" },
    { id: 4, name: "Samsung Galaxy S24", category: "Telefon", price: 2100, emoji: "📱" },
    { id: 5, name: "Asus ROG Strix", category: "Noutbuk", price: 2900, emoji: "💻" },
    { id: 6, name: "Apple Watch 9", category: "Aksesuar", price: 850, emoji: "⌚" }
];

// HTML elementlərini seçirik
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceSort = document.getElementById('priceSort');

// 2. Məhsulları HTML daxilinə yazdıran funksiya
function displayProducts(productsArray) {
    productGrid.innerHTML = ""; // Əvvəlki məhsulları təmizləyirik

    // Əgər axtarışa uyğun məhsul tapılmasa mesaj göstər
    if(productsArray.length === 0) {
        productGrid.innerHTML = "<p style='grid-column: 1/-1; text-align:center; color:#95a5a6;'>Məhsul tapılmadı.</p>";
        return;
    }

    // Hər bir məhsul üçün kart yaradırıq
    productsArray.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <span class="product-price">${product.price} AZN</span>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// 3. Filtrləmə və Sıralama funksiyası
function filterAndSortProducts() {
    let filtered = [...products]; // Orijinal array dəyişməsin deyə nüsxəsini çıxarırıq

    // Axtarış xanasına görə filtrlə
    const searchValue = searchInput.value.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(searchValue));

    // Seçilən kateqoriyaya görə filtrlə
    const categoryValue = categoryFilter.value;
    if (categoryValue !== "all") {
        filtered = filtered.filter(p => p.category === categoryValue);
    }

    // Seçilən qiymət növünə görə sırala
    const sortValue = priceSort.value;
    if (sortValue === "low-high") {
        filtered.sort((a, b) => a.price - b.price); // Ucuzdan bahaya
    } else if (sortValue === "high-low") {
        filtered.sort((a, b) => b.price - a.price); // Bahadan ucuza
    }

    // Nəticəni ekranda göstər
    displayProducts(filtered);
}

// Dinləyicilər (İstifadəçi yazı yazanda və ya seçimi dəyişəndə işə düşür)
searchInput.addEventListener('input', filterAndSortProducts);
categoryFilter.addEventListener('change', filterAndSortProducts);
priceSort.addEventListener('change', filterAndSortProducts);

// Səhifə ilk dəfə yüklənəndə bütün məhsulları göstər
displayProducts(products);
