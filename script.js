    const API = "https://fakestoreapi.com/products";

    let allProducts = [];

    const searchBox = document.getElementById("searchBox");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortBy = document.getElementById("sortBy");
    const productsContainer = document.getElementById("products");

    const modal = document.getElementById("modal");
    const closeModalBtn = document.getElementById("closeModal");
    const modalImg = document.getElementById("modalImg");
    const modalTitle = document.getElementById("modalTitle");
    const modalCategory = document.getElementById("modalCategory");
    const modalDesc = document.getElementById("modalDesc");
    const modalPrice = document.getElementById("modalPrice");

    productsContainer.innerHTML = `<div class="empty">Loading products...</div>`;

    fetch(API)
    .then(res => res.json())
    .then(data => {
        allProducts = data;
        populateCategories();
        renderProducts(allProducts);
    })
    .catch(() => {
        productsContainer.innerHTML = '<div class="empty">Failed to load products. Please refresh.</div>';
    });

    function populateCategories() {
    const categories = [...new Set(allProducts.map(p => p.category))].sort();
    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
    }

    function renderProducts(products) {
    productsContainer.innerHTML = "";

    if (products.length === 0) {
        productsContainer.innerHTML = '<div class="empty">No products found.</div>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.title;
        img.loading = "lazy";

        const title = document.createElement("h4");
        title.textContent = product.title;

        const category = document.createElement("div");
        category.className = "category";
        category.textContent = product.category;

        const price = document.createElement("div");
        price.className = "price";
        price.textContent = `₹${product.price}`;

        const viewBtn = document.createElement("button");
        viewBtn.className = "btn";
        viewBtn.textContent = "View Details";
        viewBtn.addEventListener("click", () => openModal(product));

        card.append(img, title, category, price, viewBtn);
        productsContainer.appendChild(card);
    });
    }

    function applyFilters() {
    const searchQuery = searchBox.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const sortOption = sortBy.value;

    let filtered = allProducts.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchQuery);
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (sortOption === "lh") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === "hl") {
        filtered.sort((a, b) => b.price - a.price);
    }

    renderProducts(filtered);
    }

    searchBox.addEventListener("input", applyFilters);
    categoryFilter.addEventListener("change", applyFilters);
    sortBy.addEventListener("change", applyFilters);

    function openModal(product) {
    modalImg.src = product.image;
    modalImg.alt = product.title;
    modalTitle.textContent = product.title;
    modalCategory.textContent = product.category;
    modalDesc.textContent = product.description;
    modalPrice.textContent = '₹${product.price}';

    modal.classList.remove("hide");
    document.body.style.overflow = "hidden";
    }

    function closeModal() {
    modal.classList.add("hide");
    document.body.style.overflow = "";
    }

    closeModalBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
    });