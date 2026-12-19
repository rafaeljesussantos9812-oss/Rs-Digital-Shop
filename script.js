
"use strict";

// ======================================
// CONFIGURAÇÕES DA RS DIGITAL SHOP
// ======================================

const PIX_KEY = "61995017354";
const WHATSAPP_NUMBER = "5561995017354";

// Para ativar cartão real, configure um provedor
// e informe a rota segura do backend aqui.
const CARD_CHECKOUT_ENDPOINT = "";

// ======================================
// PRODUTOS
// ======================================

const products = [
    {
        id: 1,
        name: "Kit Identidade Visual",
        category: "design",
        price: 49.90,
        description: "Elementos visuais para sua marca.",
        symbol: "IDENTIDADE"
    },
    {
        id: 2,
        name: "Pack de Templates",
        category: "design",
        price: 29.90,
        description: "Templates editáveis para redes sociais.",
        symbol: "TEMPLATES"
    },
    {
        id: 3,
        name: "Planner Digital",
        category: "outros",
        price: 19.90,
        description: "Organize sua rotina digital.",
        symbol: "PLANNER"
    },
    {
        id: 4,
        name: "Calendário de Conteúdo",
        category: "marketing",
        price: 34.90,
        description: "Planejamento de publicações.",
        symbol: "CONTEÚDO"
    },
    {
        id: 5,
        name: "Guia de Marketing",
        category: "marketing",
        price: 39.90,
        description: "Aprenda fundamentos do marketing.",
        symbol: "MARKETING"
    },
    {
        id: 6,
        name: "Pack de Capas",
        category: "design",
        price: 24.90,
        description: "Capas para perfis profissionais.",
        symbol: "CAPAS"
    }
];

// ======================================
// DADOS LOCAIS
// ======================================

function loadStorage(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

let cart = loadStorage("rs-cart");
let favorites = loadStorage("rs-favorites");

let currentCategory = "todos";

function saveStorage() {
    localStorage.setItem("rs-cart", JSON.stringify(cart));
    localStorage.setItem("rs-favorites", JSON.stringify(favorites));
}

function money(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ======================================
// PRODUTOS
// ======================================

function renderProducts(list = products) {
    const grid = document.getElementById("products-grid");

    if (!grid) return;

    if (list.length === 0) {
        grid.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    grid.innerHTML = list.map(product => `
        <article class="product-card">

            <div class="product-image">
                ${product.symbol}
            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-actions">

                    <span class="price">
                        ${money(product.price)}
                    </span>

                    <div>
                        <button
                            class="favorite-button"
                            onclick="toggleFavorite(${product.id})">
                            ${favorites.includes(product.id) ? "♥" : "♡"}
                        </button>

                        <button
                            class="add-button"
                            onclick="addToCart(${product.id})">
                            Adicionar
                        </button>
                    </div>

                </div>
            </div>
        </article>
    `).join("");
}

function filterProducts(category) {
    currentCategory = category;

    const filtered = category === "todos"
        ? products
        : products.filter(product => product.category === category);

    renderProducts(filtered);
}

document.getElementById("product-search").addEventListener("input", event => {
    const term = event.target.value.toLowerCase();

    const filtered = products.filter(product => {
        const categoryMatch =
            currentCategory === "todos" ||
            product.category === currentCategory;

        const textMatch =
            product.name.toLowerCase().includes(term) ||
            product.description.toLowerCase().includes(term);

        return categoryMatch && textMatch;
    });

    renderProducts(filtered);
});

// ======================================
// FAVORITOS
// ======================================

function toggleFavorite(id) {
    id = Number(id);

    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
        showToast("Produto removido dos favoritos.");
    } else {
        favorites.push(id);
        showToast("Produto adicionado aos favoritos.");
    }

    saveStorage();
    renderProducts();
    renderFavorites();
}

function toggleFavorites() {
    renderFavorites();
    openModal("favorites-modal");
}

function renderFavorites() {
    const container = document.getElementById("favorites-list");

    if (!container) return;

    const list = products.filter(product =>
        favorites.includes(product.id)
    );

    container.innerHTML = list.length
        ? list.map(product => `
            <div class="cart-item">
                <span>${product.name} - ${money(product.price)}</span>
                <button onclick="toggleFavorite(${product.id})">
                    Remover
                </button>
            </div>
        `).join("")
        : "<p>Você ainda não tem favoritos.</p>";
}

// ======================================
// CARRINHO
// ======================================

function addToCart(id) {
    id = Number(id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    saveStorage();
    renderCart();

    showToast("Produto adicionado ao carrinho.");
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === Number(id));

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== Number(id));
    }

    saveStorage();
    renderCart();
}

function getTotal() {
    return cart.reduce((total, item) => {
        const product = products.find(product => product.id === item.id);

        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

function renderCart() {
    const container = document.getElementById("cart-items");

    if (!container) return;

    const count = cart.reduce((total, item) => total + item.quantity, 0);

    document.getElementById("cart-count").textContent = count;

    document.getElementById("cart-total").textContent = money(getTotal());

    container.innerHTML = cart.length
        ? cart.map(item => {
            const product = products.find(product => product.id === item.id);

            if (!product) return "";

            return `
                <div class="cart-item">
                    <div>
                        <strong>${product.name}</strong>
                        <p>${money(product.price)}</p>
                    </div>

                    <div>
                        <button onclick="changeQuantity(${item.id}, -1)">−</button>
                        ${item.quantity}
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            `;
        }).join("")
        : "<p>Seu carrinho está vazio.</p>";
}

function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
}

// ======================================
// MODAIS
// ======================================

function openModal(id) {
    document.getElementById(id).classList.add("active");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("active");
}

// ======================================
// PAGAMENTO
// ======================================

function checkout() {
    if (cart.length === 0) {
        showToast("Seu carrinho está vazio.");
        return;
    }

    document.getElementById("pix-total").textContent = money(getTotal());

    document.getElementById("pix-key-display").textContent = PIX_KEY;

    document.getElementById("cart-panel").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");

    selectPayment("pix");

    openModal("pix-modal");
}

function selectPayment(method) {
    document.getElementById("pix-section").style.display =
        method === "pix" ? "block" : "none";

    document.getElementById("card-section").style.display =
        method === "card" ? "block" : "none";
}

async function copyPix() {
    try {
        await navigator.clipboard.writeText(PIX_KEY);
        showToast("Chave Pix copiada com sucesso!");
    } catch (error) {
        const field = document.createElement("textarea");
        field.value = PIX_KEY;

        document.body.appendChild(field);
        field.select();

        const copied = document.execCommand("copy");
        field.remove();

        showToast(copied
            ? "Chave Pix copiada!"
            : "Não foi possível copiar a chave.");
    }
}

async function startCardPayment() {
    if (!CARD_CHECKOUT_ENDPOINT) {
        showToast("O provedor de cartão ainda não foi conectado.");
        return;
    }

    try {
        const response = await fetch(CARD_CHECKOUT_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                items: cart.map(item => ({
                    productId: item.id,
                    quantity: item.quantity
                }))
            })
        });

        if (!response.ok) {
            throw new Error("Falha ao iniciar pagamento.");
        }

        const data = await response.json();

        if (!data.checkoutUrl) {
            throw new Error("Link seguro não retornado.");
        }

        window.location.href = data.checkoutUrl;

    } catch (error) {
        console.error(error);
        showToast("Erro ao iniciar pagamento.");
    }
}

// ======================================
// WHATSAPP
// ======================================

function openWhatsApp(event) {
    if (event) event.preventDefault();

    const message = encodeURIComponent(
        "Olá! Vim pela RS Digital Shop e gostaria de atendimento."
    );

    window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
        "_blank"
    );
}

// ======================================
// INICIALIZAÇÃO
// ======================================

renderProducts();
renderCart();
renderFavorites();
