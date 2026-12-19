// ==========================================
// RS DIGITAL SHOP
// ==========================================

// CONFIGURAÇÕES DA LOJA
const PIX_KEY = "61995017354";
const WHATSAPP_NUMBER = "5561995017354";

// O checkout real será configurado futuramente.
// Não coloque tokens ou senhas secretas neste arquivo.
const PAYMENT_PROVIDER = "not-configured";

// ==========================================
// PRODUTOS
// ==========================================

const products = [
  {
    id: 1,
    name: "Kit Identidade Visual",
    category: "design",
    description: "Recursos visuais para criar uma identidade profissional.",
    price: 49.90,
    image: "https://images.unsplash.com/photo-1634942536790-253e9b7a3c9c?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "Pack de Templates",
    category: "design",
    description: "Modelos criativos para deixar seus conteúdos mais elegantes.",
    price: 29.90,
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    name: "Planner Digital",
    category: "organização",
    description: "Organize tarefas, compromissos e seus projetos.",
    price: 19.90,
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "Calendário de Conteúdo",
    category: "marketing",
    description: "Planeje suas publicações e mantenha sua estratégia organizada.",
    price: 34.90,
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    name: "Guia de Marketing",
    category: "marketing",
    description: "Material de apoio para desenvolver suas ideias de marketing.",
    price: 39.90,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    name: "Pack de Capas",
    category: "design",
    description: "Capas e elementos para personalizar seus materiais digitais.",
    price: 24.90,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85"
  }
];

// ==========================================
// ESTADO DA LOJA
// ==========================================

let cart = JSON.parse(localStorage.getItem("rs_cart") || "[]");
let favorites = JSON.parse(localStorage.getItem("rs_favorites") || "[]");

function saveCart() {
  localStorage.setItem("rs_cart", JSON.stringify(cart));
}

function saveFavorites() {
  localStorage.setItem("rs_favorites", JSON.stringify(favorites));
}

function money(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function findProduct(id) {
  return products.find(product => product.id === Number(id));
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// ==========================================
// NAVEGAÇÃO ENTRE PÁGINAS
// ==========================================

function showPage(pageName) {
  const target = document.getElementById(`page-${pageName}`);

  if (!target) return;

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageName
    );
  });

  document.getElementById("navigation").classList.remove("open");

  if (pageName === "catalog") renderCatalog();
  if (pageName === "favorites") renderFavorites();
  if (pageName === "cart") renderCart();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

document.addEventListener("click", event => {
  const pageLink = event.target.closest("[data-page]");
  const goButton = event.target.closest("[data-go]");

  if (pageLink) {
    event.preventDefault();
    showPage(pageLink.dataset.page);
  }

  if (goButton) {
    showPage(goButton.dataset.go);
  }
});

// ==========================================
// MENU MOBILE
// ==========================================

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navigation").classList.toggle("open");
});

// ==========================================
// PRODUTOS
// ==========================================

function productCard(product) {
  const isFavorite = favorites.includes(product.id);

  return `
    <article class="product-card">
      <div class="product-image-wrap">
        <img
          class="product-image"
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <span class="product-category">${product.category}</span>

        <button
          class="favorite-toggle ${isFavorite ? "selected" : ""}"
          data-favorite="${product.id}"
          aria-label="Adicionar aos favoritos"
          title="Adicionar aos favoritos"
        >
          ${isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">${money(product.price)}</span>

          <button
            class="add-button"
            data-add="${product.id}"
          >
            ADICIONAR +
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderFeatured() {
  const container = document.getElementById("featuredProducts");

  container.innerHTML = products
    .slice(0, 3)
    .map(productCard)
    .join("");
}

function renderCatalog() {
  const search = document
    .getElementById("searchInput")
    .value
    .toLowerCase()
    .trim();

  const category = document.getElementById("categoryFilter").value;

  const filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  document.getElementById("catalogProducts").innerHTML =
    filtered.map(productCard).join("");

  document.getElementById("emptyProducts")
    .classList.toggle("hidden", filtered.length !== 0);
}

document.getElementById("searchInput")
  .addEventListener("input", renderCatalog);

document.getElementById("categoryFilter")
  .addEventListener("change", renderCatalog);

// ==========================================
// FAVORITOS
// ==========================================

function toggleFavorite(id) {
  id = Number(id);

  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
    showToast("Produto removido dos favoritos.");
  } else {
    favorites.push(id);
    showToast("Produto adicionado aos favoritos!");
  }

  saveFavorites();
  updateCounters();
  renderFeatured();
  renderCatalog();
  renderFavorites();
}

function renderFavorites() {
  const favoriteProducts = products.filter(product =>
    favorites.includes(product.id)
  );

  document.getElementById("favoriteProducts").innerHTML =
    favoriteProducts.map(productCard).join("");

  document.getElementById("emptyFavorites")
    .classList.toggle("hidden", favoriteProducts.length !== 0);
}

// ==========================================
// CARRINHO
// ==========================================

function addToCart(id) {
  id = Number(id);

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id,
      quantity: 1
    });
  }

  saveCart();
  updateCounters();
  showToast("Produto adicionado ao carrinho!");
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));

  saveCart();
  updateCounters();
  renderCart();

  showToast("Produto removido.");
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = findProduct(item.id);

    if (!product) return total;

    return total + product.price * item.quantity;
  }, 0);
}

function renderCart() {
  const container = document.getElementById("cartItems");

  const validItems = cart.filter(item => findProduct(item.id));

  if (validItems.length === 0) {
    container.innerHTML = `
      <div class="empty-message">
        Seu carrinho está vazio.<br><br>
        <button class="primary-button" data-go="catalog">
          EXPLORAR PRODUTOS ↗
        </button>
      </div>
    `;
  } else {
    container.innerHTML = validItems.map(item => {
      const product = findProduct(item.id);

      return `
        <article class="cart-item">
          <img src="${product.image}" alt="${product.name}">

          <div>
            <h3>${product.name}</h3>
            <p>Quantidade: ${item.quantity}</p>
            <button class="remove-item" data-remove="${product.id}">
              Remover
            </button>
          </div>

          <span class="cart-item-price">
            ${money(product.price * item.quantity)}
          </span>
        </article>
      `;
    }).join("");
  }

  const total = getCartTotal();

  document.getElementById("cartSubtotal").textContent = money(total);
  document.getElementById("cartTotal").textContent = money(total);
}

function updateCounters() {
  const cartQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  document.getElementById("cartCount").textContent = cartQuantity;
  document.getElementById("favoriteCount").textContent = favorites.length;
}

// ==========================================
// CLIQUES NOS PRODUTOS
// ==========================================

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest("[data-favorite]");
  const removeButton = event.target.closest("[data-remove]");

  if (addButton) {
    addToCart(addButton.dataset.add);
  }

  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
  }

  if (removeButton) {
    removeFromCart(removeButton.dataset.remove);
  }
});

// ==========================================
// BOTÕES DO CABEÇALHO
// ==========================================

document.getElementById("favoritesButton").addEventListener("click", () => {
  showPage("favorites");
});

document.getElementById("accountButton").addEventListener("click", () => {
  showPage("account");
});

document.getElementById("cartButton").addEventListener("click", () => {
  showPage("cart");
});

// ==========================================
// CADASTRO E LOGIN DEMONSTRATIVOS
// ==========================================

const accountTabs = document.querySelectorAll("[data-account-tab]");

accountTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const selected = tab.dataset.accountTab;

    accountTabs.forEach(item => {
      item.classList.toggle("active", item === tab);
    });

    document.getElementById("registerForm")
      .classList.toggle("hidden", selected !== "register");

    document.getElementById("loginForm")
      .classList.toggle("hidden", selected !== "login");

    document.getElementById("accountMessage")
      .classList.add("hidden");
  });
});

document.getElementById("registerForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value;

  if (password.length < 8) {
    showToast("A senha precisa ter pelo menos 8 caracteres.");
    return;
  }

  const message = document.getElementById("accountMessage");

  message.textContent =
    `Olá, ${name}! A interface de cadastro está funcionando. Para criar sua conta de verdade e acessar seus pedidos, ainda precisamos conectar um backend seguro. Nenhuma senha foi salva.`;

  message.classList.remove("hidden");

  document.getElementById("registerForm").reset();

  console.info("Cadastro demonstrativo preenchido para:", email);
});

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();

  const message = document.getElementById("accountMessage");

  message.textContent =
    "A tela de login está pronta, mas a autenticação real ainda precisa ser configurada no backend.";

  message.classList.remove("hidden");

  document.getElementById("loginForm").reset();
});

// ==========================================
// PAGAMENTO
// ==========================================

const paymentModal = document.getElementById("paymentModal");

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Adicione produtos ao carrinho primeiro.");
    return;
  }

  paymentModal.classList.remove("hidden");
  document.getElementById("pixDetails").classList.add("hidden");
  document.getElementById("cardDetails").classList.add("hidden");
});

document.getElementById("pixOption").addEventListener("click", () => {
  document.getElementById("pixDetails").classList.remove("hidden");
  document.getElementById("cardDetails").classList.add("hidden");
});

document.getElementById("cardOption").addEventListener("click", () => {
  document.getElementById("cardDetails").classList.remove("hidden");
  document.getElementById("pixDetails").classList.add("hidden");
});

document.getElementById("copyPixButton").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(PIX_KEY);
    showToast("Chave Pix copiada!");
  } catch (error) {
    showToast("Não foi possível copiar. Selecione a chave manualmente.");
  }
});

// Fechar modal
document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.close)
      .classList.add("hidden");
  });
});

paymentModal.addEventListener("click", event => {
  if (event.target === paymentModal) {
    paymentModal.classList.add("hidden");
  }
});

// ==========================================
// ANIMAÇÕES E INICIALIZAÇÃO
// ==========================================

function initializeStore() {
  renderFeatured();
  renderCatalog();
  renderFavorites();
  renderCart();
  updateCounters();

  document.getElementById("pixKeyText").textContent = PIX_KEY;

  console.log("RS Digital Shop carregada!");
  console.log("Provedor de pagamento:", PAYMENT_PROVIDER);
  console.log("WhatsApp:", WHATSAPP_NUMBER);
}

initializeStore();
