
// ==========================================
// RS DIGITAL SHOP 2.0
// ==========================================

// CONFIGURAÇÕES
const PIX_KEY = "(61)995017354";
const WHATSAPP_NUMBER = "(61)995017354"; // Exemplo: 5561999999999

// ==========================================
// PRODUTOS
// ==========================================

const products = [
    {
        id: 1,
        name: "Pack Social Media",
        category: "social",
        description: "Materiais criativos para suas redes sociais.",
        price: 29.90,
        symbol: "SM"
    },
    {
        id: 2,
        name: "Calendário de Conteúdo",
        category: "social",
        description: "Organize suas publicações e estratégias.",
        price: 19.90,
        symbol: "CC"
    },
    {
        id: 3,
        name: "Kit Identidade Visual",
        category: "design",
        description: "Recursos para criar uma identidade visual.",
        price: 39.90,
        symbol: "IV"
    },
    {
        id: 4,
        name: "Planner Social Media",
        category: "planner",
        description: "Planeje tarefas, conteúdos e projetos.",
        price: 24.90,
        symbol: "PL"
    },
    {
        id: 5,
        name: "Pack de Legendas",
        category: "social",
        description: "Ideias de legendas para suas publicações.",
        price: 14.90,
        symbol: "LG"
    },
    {
        id: 6,
        name: "Kit Social Media Pro",
        category: "social",
        description: "Um conjunto de recursos para criação digital.",
        price: 59.90,
        symbol: "PRO"
    },
    {
        id: 7,
        name: "Kit Templates Premium",
        category: "design",
        description: "Templates editáveis para seus projetos.",
        price: 34.90,
        symbol: "TP"
    },
    {
        id: 8,
        name: "Planner Financeiro",
        category: "planner",
        description: "Organize suas metas e seu planejamento financeiro.",
        price: 22.90,
        symbol: "PF"
    },
    {
        id: 9,
        name: "Pack de Stories",
        category: "social",
        description: "Modelos criativos para stories.",
        price: 18.90,
        symbol: "ST"
    }
];

// ==========================================
// ESTADO DA LOJA
// ==========================================

let cart = loadStorage("rs-cart", []);
let favorites = loadStorage("rs-favorites", []);
let currentFilter = "todos";

function loadStorage(key, fallback) {
    try {
        const saved = JSON.parse(localStorage.getItem(key));
        return Array.isArray(fallback) && !Array.isArray(saved)
            ? fallback
            : saved ?? fallback;
    } catch {
        return fallback;
    }
}

function saveStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function money(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function getProduct(id) {
    return products.find(product => product.id === Number(id));
}

// ==========================================
// CATÁLOGO
// ==========================================

function renderProducts(list = products) {
    const container = document.getElementById("products-grid");

    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = `
            <p class="empty-message">
                Nenhum produto encontrado.
            </p>
        `;
        return;
    }

    container.innerHTML = list.map(product => `
        <article class="product-card">

            <div class="product-image">
                <span>${product.symbol}</span>
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-price">
                    ${money(product.price)}
                </div>

                <div class="product-actions">

                    <button
                        class="add-button"
                        onclick="addToCart(${product.id})">
                        Adicionar ao carrinho
                    </button>

                    <button
                        class="favorite-button"
                        onclick="toggleFavorite(${product.id})"
                        aria-label="Adicionar aos favoritos">
                        ${favorites.includes(product.id) ? "♥" : "♡"}
                    </button>

                </div>
            </div>
        </article>
    `).join("");
}

// ==========================================
// PESQUISA
// ==========================================

const searchInput = document.getElementById("product-search");

if (searchInput) {
    searchInput.addEventListener("input", searchProducts);
}

function searchProducts() {
    const search = document
        .getElementById("product-search")
        .value
        .toLowerCase()
        .trim();

    const filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search);

        const matchesCategory =
            currentFilter === "todos" ||
            product.category === currentFilter;

        return matchesSearch && matchesCategory;
    });

    renderProducts(filtered);
}

// ==========================================
// FILTROS
// ==========================================

function filterProducts(category) {
    currentFilter = category;

    const select = document.getElementById("product-filter");

    if (select) {
        select.value = category;
    }

    searchProducts();
}

// ==========================================
// CARRINHO
// ==========================================

function addToCart(id) {
    const product = getProduct(id);

    if (!product) return;

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    showToast("Produto adicionado ao carrinho!");
}

function saveCart() {
    saveStorage("rs-cart", cart);
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === Number(id));

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== Number(id));
    }

    saveCart();
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== Number(id));

    saveCart();
    renderCart();

    showToast("Produto removido.");
}

function getTotal() {
    return cart.reduce((total, item) => {
        const product = getProduct(item.id);

        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

function renderCart() {
    const container = document.getElementById("cart-items");
    const total = document.getElementById("cart-total");
    const count = document.getElementById("cart-count");

    cart = cart.filter(item =>
        getProduct(item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );

    saveCart();

    if (container) {
        if (cart.length === 0) {
            container.innerHTML = `
                <p class="empty-message">
                    Seu carrinho está vazio.
                </p>
            `;
        } else {
            container.innerHTML = cart.map(item => {
                const product = getProduct(item.id);

                return `
                    <div class="cart-item">

                        <div>
                            <h4>${product.name}</h4>
                            <p>${money(product.price * item.quantity)}</p>

                            <small>Quantidade: ${item.quantity}</small>

                            <div class="quantity-controls">
                                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                            </div>
                        </div>

                        <button onclick="removeFromCart(${item.id})">
                            Remover
                        </button>

                    </div>
                `;
            }).join("");
        }
    }

    if (total) total.textContent = money(getTotal());

    if (count) {
        count.textContent = cart.reduce(
            (sum, item) => sum + item.quantity,
            0
        );
    }
}

function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
}

// ==========================================
// FAVORITOS
// ==========================================

function toggleFavorite(id) {
    id = Number(id);

    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
        showToast("Removido dos favoritos.");
    } else {
        favorites.push(id);
        showToast("Adicionado aos favoritos!");
    }

    saveStorage("rs-favorites", favorites);

    searchProducts();
    renderFavorites();
}

function renderFavorites() {
    const container = document.getElementById("favorites-list");

    if (!container) return;

    const favoriteProducts = products.filter(product =>
        favorites.includes(product.id)
    );

    if (favoriteProducts.length === 0) {
        container.innerHTML = "<p>Você ainda não tem favoritos.</p>";
        return;
    }

    container.innerHTML = favoriteProducts.map(product => `
        <div class="favorite-item">
            <span>${product.name} - ${money(product.price)}</span>

            <button onclick="toggleFavorite(${product.id})">
                Remover
            </button>
        </div>
    `).join("");
}

function toggleFavorites() {
    renderFavorites();
    openModal("favorites-modal");
}

// ==========================================
// MODAIS
// ==========================================

function openModal(id) {
    const modal = document.getElementById(id);

    if (modal) modal.classList.add("active");
}

function closeModal(id) {
    const modal = document.getElementById(id);

    if (modal) modal.classList.remove("active");
}

function openAccount() {
    openModal("account-modal");
}

// ==========================================
// CONTA DEMONSTRATIVA
// ==========================================

const accountForm = document.getElementById("account-form");

if (accountForm) {
    accountForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("customer-name").value.trim();
        const email = document.getElementById("customer-email").value.trim();

        if (!name || !email) return;

        closeModal("account-modal");

        showToast(`Olá, ${name}! Área demonstrativa.`);
    });
}

// ==========================================
// CHECKOUT E PIX
// ==========================================

function checkout() {
    if (cart.length === 0) {
        showToast("Adicione produtos antes de continuar.");
        return;
    }

    const pixTotal = document.getElementById("pix-total");
    const pixKeyDisplay = document.getElementById("pix-key-display");

    pixTotal.textContent = money(getTotal());

    pixKeyDisplay.textContent =
        PIX_KEY === "SUA_CHAVE_PIX_AQUI"
            ? "Configure sua chave no JavaScript"
            : PIX_KEY;

    toggleCart();
    openModal("pix-modal");
}

function closePix() {
    closeModal("pix-modal");
}

async function copyPix() {
    if (
        !PIX_KEY ||
        PIX_KEY === "SUA_CHAVE_PIX_AQUI"
    ) {
        showToast("Configure sua chave Pix primeiro.");
        return;
    }

    try {
        await navigator.clipboard.writeText(PIX_KEY);
        showToast("Chave Pix copiada!");
    } catch {
        showToast("Não foi possível copiar a chave.");
    }
}

// ==========================================
// WHATSAPP
// ==========================================

function openWhatsApp(event) {
    if (event) event.preventDefault();

    if (!WHATSAPP_NUMBER) {
        showToast("(61)995017354");
        return;
    }

    if (!/^\d{12,13}$/.test(61)995017354) {
        showToast("Confira o número de WhatsApp configurado.");
        return;
    }

    const message = encodeURIComponent(
        "Olá! Gostaria de saber mais sobre os produtos da RS Digital Shop."
    );

    window.open(
        `https://wa.me/${(61)995017354}?text=${Olá! Gostaria de saber mais sobre os produtos da RS Digital Shop}`,
        "_blank",
        "noopener,noreferrer"
    );
}

// ==========================================
// MENU MOBILE
// ==========================================

function toggleMenu() {
    document.querySelector(".nav").classList.toggle("open");
}

// ==========================================
// NOTIFICAÇÕES
// ==========================================

let toastTimeout;

function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================

renderProducts();
renderCart();
renderFavorites();
