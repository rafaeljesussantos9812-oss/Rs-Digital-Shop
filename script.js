
const PIX_KEY = "61995017354";

const products = [
  {
    id: 1,
    name: "Pack Social Media",
    category: "Templates",
    description: "Modelos editáveis para posts e stories.",
    price: 29.90,
    icon: ""
  },
  {
    id: 2,
    name: "Calendário de Conteúdo",
    category: "Planejamento",
    description: "Organize publicações e campanhas.",
    price: 19.90,
    icon: ""
  },
  {
    id: 3,
    name: "Kit Identidade Visual",
    category: "Design",
    description: "Materiais para criar identidades visuais.",
    price: 39.90,
    icon: ""
  },
  {
    id: 4,
    name: "Planner Social Media",
    category: "Organização",
    description: "Organize clientes, tarefas e projetos.",
    price: 24.90,
    icon: ""
  },
  {
    id: 5,
    name: "Pack de Legendas",
    category: "Conteúdo",
    description: "Ideias para suas publicações.",
    price: 14.90,
    icon: ""
  },
  {
    id: 6,
    name: "Kit Social Media Pro",
    category: "Combo",
    description: "Um conjunto de recursos para social media.",
    price: 59.90,
    icon: ""
  }
];

let cart = [];

try {
  const saved = JSON.parse(localStorage.getItem("rs-cart") || "[]");

  if (Array.isArray(saved)) {
    cart = saved.filter(item =>
      products.some(p => p.id === item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      item.quantity <= 99
    );
  }
} catch {
  cart = [];
}

const money = value => value.toLocaleString("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function saveCart() {
  localStorage.setItem("rs-cart", JSON.stringify(cart));
}

function renderProducts() {
  const grid = document.getElementById("products-grid");

  grid.innerHTML = products.map((p, index) => `
    <article class="product-card" style="animation-delay:${index * 100}ms">
      <div class="product-image">${p.icon}</div>
      <div class="product-info">
        <small>${p.category}</small>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <span class="price">${money(p.price)}</span>
        <button class="add-button" onclick="addToCart(${p.id})">
          Adicionar ao carrinho
        </button>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if (item) {
    if (item.quantity >= 99) {
      showToast("Limite de quantidade atingido.");
      return;
    }
    item.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  saveCart();
  renderCart();
  toggleCart(true);
  showToast("Produto adicionado!");
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  saveCart();
  renderCart();
}

function getTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const area = document.getElementById("cart-items");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = money(getTotal());

  if (!cart.length) {
    area.innerHTML = '<p class="empty-cart">Seu carrinho está vazio. 🛒</p>';
    return;
  }

  area.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";

    return `
      <div class="cart-item">
        <h4>${product.icon} ${product.name}</h4>
        <p>${money(product.price)} por unidade</p>
        <div class="quantity">
          <button onclick="changeQuantity(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
          <strong>${money(product.price * item.quantity)}</strong>
        </div>
      </div>
    `;
  }).join("");
}

function toggleCart(force) {
  const panel = document.getElementById("cart-panel");
  const overlay = document.getElementById("overlay");

  const open = typeof force === "boolean"
    ? force
    : !panel.classList.contains("active");

  panel.classList.toggle("active", open);
  overlay.classList.toggle("active", open);
}

function checkout() {
  if (!cart.length) {
    showToast("Adicione um produto primeiro.");
    return;
  }

  document.getElementById("pix-total").textContent = money(getTotal());
  document.getElementById("pix-key").textContent = PIX_KEY;

  toggleCart(false);

  document.getElementById("pix-modal").classList.add("active");
}

function closePix() {
  document.getElementById("pix-modal").classList.remove("active");
}

async function copyPix() {
  try {
    await navigator.clipboard.writeText(PIX_KEY);
    showToast("Chave Pix copiada!");
  } catch {
    showToast("Não foi possível copiar. Selecione a chave.");
  }
}

function pixInstructions() {
  showToast("Confira o pagamento no aplicativo do banco.");
}

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// Inicialização
renderProducts();
renderCart();
