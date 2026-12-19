
"use strict";

// CONFIGURAÇÕES DA LOJA
const PIX_KEY = "61995017354";
const WHATSAPP_NUMBER = "5561995017354";

// Deixe vazio até configurar um backend e um provedor de pagamentos.
const CARD_CHECKOUT_ENDPOINT = "";

// PRODUTOS DE EXEMPLO
const products = [
  {
    id: 1,
    name: "Kit Identidade Visual",
    category: "design",
    description: "Materiais para construir uma identidade visual profissional.",
    price: 49.90,
    image: "https://images.unsplash.com/photo-1634942536790-253d7f7c1a5e?w=700"
  },
  {
    id: 2,
    name: "Pack de Templates",
    category: "design",
    description: "Modelos editáveis para suas publicações e projetos.",
    price: 29.90,
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=700"
  },
  {
    id: 3,
    name: "Planner Digital",
    category: "outros",
    description: "Organize suas tarefas, metas e compromissos.",
    price: 19.90,
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=700"
  },
  {
    id: 4,
    name: "Calendário de Conteúdo",
    category: "marketing",
    description: "Planeje publicações e organize sua estratégia.",
    price: 34.90,
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700"
  },
  {
    id: 5,
    name: "Guia de Marketing Digital",
    category: "marketing",
    description: "Material de apoio para aprender estratégias digitais.",
    price: 39.90,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700"
  },
  {
    id: 6,
    name: "Pack de Capas",
    category: "design",
    description: "Capas digitais para organizar seus conteúdos.",
    price: 24.90,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=700"
  }
];

// ESTADO DA LOJA
let cart = loadStorage("rs_cart", []);
let favorites = loadStorage("rs_favorites", []);
let currentCategory = "todos";
let toastTimeout;

function loadStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveStorage() {
  try {
    localStorage.setItem("rs_cart", JSON.stringify(cart));
    localStorage.setItem("rs_favorites", JSON.stringify(favorites));
  } catch (error) {
    showToast("Não foi possível salvar os dados neste navegador.");
  }
}

function money(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

// AVISOS
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// MENU MOBILE
function toggleMenu() {
  document.getElementById("navigation").classList.toggle("open");
}

document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navigation").classList.remove("open");
  });
});

// CATÁLOGO
function renderProducts() {
  const grid = document.getElementById("products-grid");
  const empty = document.getElementById("empty-products");
  const search = document.getElementById("product-search").value
    .trim()
    .toLowerCase();

  let visibleProducts = products.filter(product => {
    const matchesCategory =
      currentCategory === "todos" ||
      product.category === currentCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  const sort = document.getElementById("product-sort").value;

  if (sort === "lowest") {
    visibleProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "highest") {
    visibleProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "name") {
    visibleProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  grid.innerHTML = visibleProducts.map(product => {
    const isFavorite = favorites.includes(product.id);

    return `
      <article class="product-card">
        <div class="product-image">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://placehold.co/700x500/f3ece9/741b27?text=RS+Digital+Shop'"
          >

          <span class="product-category">${product.category}</span>

          <button
            class="favorite-button ${isFavorite ? "selected" : ""}"
            onclick="toggleFavorite(${product.id})"
            aria-label="Adicionar aos favoritos"
          >
            ${isFavorite ? "♥" : "♡"}
          </button>
        </div>

        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>

          <div class="product-bottom">
            <span class="product-price">${money(product.price)}</span>

            <button class="add-button" onclick="addToCart(${product.id})">
              Adicionar +
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  empty.hidden = visibleProducts.length !== 0;
}

function filterProducts(category, button) {
  currentCategory = category;

  document.querySelectorAll(".filter-button").forEach(item => {
    item.classList.remove("active");
  });

  if (button) button.classList.add("active");

  renderProducts();
}

document.getElementById("product-search").addEventListener("input", renderProducts);
document.getElementById("product-sort").addEventListener("change", renderProducts);

// FAVORITOS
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
  updateHeaderCounts();
}

function toggleFavorites() {
  renderFavorites();
  openModal("favorites-modal");
}

function renderFavorites() {
  const container = document.getElementById("favorites-list");

  const items = favorites
    .map(id => getProduct(id))
    .filter(Boolean);

  if (items.length === 0) {
    container.innerHTML = `<p class="empty-message">Você ainda não salvou produtos favoritos.</p>`;
  } else {
    container.innerHTML = items.map(product => `
      <div class="favorite-row">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h4>${product.name}</h4>
          <span>${money(product.price)}</span>
        </div>
        <button onclick="toggleFavorite(${product.id})" aria-label="Remover favorito">♥</button>
      </div>
    `).join("");
  }

  updateHeaderCounts();
}

// CARRINHO
function addToCart(id) {
  id = Number(id);

  const product = getProduct(id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  saveStorage();
  renderCart();
  updateHeaderCounts();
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
  updateHeaderCounts();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));
  saveStorage();
  renderCart();
  updateHeaderCounts();
  showToast("Produto removido do carrinho.");
}

function getTotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const container = document.getElementById("cart-items");

  cart = cart.filter(item => getProduct(item.id));

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-message">Seu carrinho está vazio.</p>`;
  } else {
    container.innerHTML = cart.map(item => {
      const product = getProduct(item.id);

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}">

          <div>
            <h4>${product.name}</h4>
            <small>${money(product.price)}</small>

            <div class="quantity-controls">
              <button onclick="changeQuantity(${product.id}, -1)">−</button>
              <span>${item.quantity}</span>
              <button onclick="changeQuantity(${product.id}, 1)">+</button>
            </div>
          </div>

          <button class="remove-item" onclick="removeFromCart(${product.id})" aria-label="Remover produto">
            ×
          </button>
        </div>
      `;
    }).join("");
  }

  document.getElementById("cart-total").textContent = money(getTotal());
  updateHeaderCounts();
}

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("active");
  document.getElementById("overlay").classList.toggle("active");
}

// MODAIS
function openModal(id) {
  document.getElementById(id).classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

// PAGAMENTO
function checkout() {
  if (cart.length === 0) {
    showToast("Adicione produtos ao carrinho primeiro.");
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
  const pixSection = document.getElementById("pix-section");
  const cardSection = document.getElementById("card-section");
  const options = document.querySelectorAll(".payment-option");

  pixSection.hidden = method !== "pix";
  cardSection.hidden = method !== "card";

  options.forEach((button, index) => {
    button.classList.toggle(
      "active",
      (index === 0 && method === "pix") ||
      (index === 1 && method === "card")
    );
  });
}

async function copyPix() {
  try {
    await navigator.clipboard.writeText(PIX_KEY);
    showToast("Chave Pix copiada!");
  } catch (error) {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = PIX_KEY;
    document.body.appendChild(temporaryInput);
    temporaryInput.select();
    document.execCommand("copy");
    temporaryInput.remove();
    showToast("Chave Pix copiada!");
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
      throw new Error("Não foi possível iniciar o pagamento.");
    }

    const data = await response.json();

    if (!data.checkoutUrl) {
      throw new Error("O servidor não retornou o endereço do checkout.");
    }

    window.location.href = data.checkoutUrl;
  } catch (error) {
    showToast(error.message || "Erro ao iniciar pagamento.");
  }
}

// WHATSAPP
function openWhatsApp() {
  const message = encodeURIComponent(
    "Olá! Vim pela RS Digital Shop e gostaria de informações sobre os produtos."
  );

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// CONTADORES
function updateHeaderCounts() {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cart-count").textContent = cartCount;
  document.getElementById("favorites-count").textContent = favorites.length;
}

// INICIALIZAÇÃO
document.getElementById("current-year").textContent = new Date().getFullYear();

renderProducts();
renderCart();
renderFavorites();
updateHeaderCounts();
