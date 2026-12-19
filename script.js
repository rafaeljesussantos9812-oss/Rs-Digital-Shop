document.addEventListener("DOMContentLoaded", () => {
  // CONFIGURAÇÃO
  const WHATSAPP_NUMBER = "5561995017354";

  // ELEMENTOS ORIGINAIS
  const loader = document.getElementById("loader");
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");
  const scrollProgress = document.getElementById("scrollProgress");
  const backTop = document.getElementById("backTop");
  const cursorGlow = document.querySelector(".cursor-glow");

  // TELA DE CARREGAMENTO
  window.addEventListener("load", () => {
    setTimeout(() => loader?.classList.add("hide"), 1200);
  });

  // MENU MOBILE
  menuToggle?.addEventListener("click", () => {
    navigation?.classList.toggle("open");
    menuToggle.classList.toggle("active");
  });

  navigation?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle?.classList.remove("active");
    });
  });

  // EFEITOS DE ROLAGEM
  function updateScroll() {
    const scrollTop = window.scrollY;
    const pageHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = pageHeight > 0
      ? (scrollTop / pageHeight) * 100
      : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    header?.classList.toggle("scrolled", scrollTop > 40);
    backTop?.classList.toggle("visible", scrollTop > 500);
  }

  window.addEventListener("scroll", updateScroll);
  updateScroll();

  // VOLTAR AO TOPO
  backTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // ANIMAÇÕES DE ENTRADA
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(element => {
      element.classList.add("visible");
    });
  }

  // FILTROS DO PORTFÓLIO
  const filterButtons = document.querySelectorAll(".filter-button");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      portfolioItems.forEach((item, index) => {
        const matches =
          selectedFilter === "all" ||
          item.dataset.category === selectedFilter;

        if (matches) {
          item.classList.remove("hidden");

          item.animate?.(
            [
              {
                opacity: 0,
                transform: "translateY(18px) scale(.97)"
              },
              {
                opacity: 1,
                transform: "translateY(0) scale(1)"
              }
            ],
            {
              duration: 450,
              delay: index * 45,
              easing: "ease-out"
            }
          );
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  // BRILHO QUE ACOMPANHA O MOUSE
  if (
    cursorGlow &&
    window.matchMedia("(pointer: fine)").matches
  ) {
    window.addEventListener("mousemove", event => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    });
  }

  // FORMULÁRIO DE CONTATO
  const contactForm = document.getElementById("contactForm");

  contactForm?.addEventListener("submit", event => {
    event.preventDefault();

    const name =
      document.getElementById("clientName").value.trim();

    const business =
      document.getElementById("clientBusiness").value.trim();

    const service =
      document.getElementById("clientService").value;

    const message =
      document.getElementById("clientMessage").value.trim();

    if (!name || !service || !message) {
      alert("Preencha os campos obrigatórios.");
      return;
    }

    if (!/^55\d{10,11}$/.test(WHATSAPP_NUMBER)) {
      alert(
        "Configure o número comercial do WhatsApp no arquivo script.js antes de enviar."
      );
      return;
    }

    const text = [
      "Olá! Vim pelo site do RS Studio.",
      "",
      `Nome: ${name}`,
      `Marca/empresa: ${business || "Não informado"}`,
      `Serviço: ${service}`,
      `Projeto: ${message}`
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });

  // ANO AUTOMÁTICO
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // EFEITO DE INCLINAÇÃO DOS CARDS
  if (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    document.querySelectorAll(".service-card").forEach(card => {
      card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -5;
        const rotateY = ((x / rect.width) - 0.5) * 5;

        card.style.transform =
          `translateY(-8px) perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // =========================================
  // LOJA RS STUDIO
  // PRODUTOS E CARRINHO DE COMPRAS
  // =========================================

  // PRODUTOS E PREÇOS
  const products = [
    {
      id: "templates-instagram",
      name: "Pack de Templates para Instagram",
      price: 29.90,
      category: "templates"
    },
    {
      id: "kit-stories",
      name: "Kit de Stories",
      price: 19.90,
      category: "templates"
    },
    {
      id: "planner-social",
      name: "Planner de Social Media",
      price: 24.90,
      category: "planejamento"
    },
    {
      id: "calendario-conteudo",
      name: "Calendário de Conteúdo",
      price: 17.90,
      category: "planejamento"
    },
    {
      id: "kit-identidade",
      name: "Kit de Identidade Visual",
      price: 59.90,
      category: "branding"
    },
    {
      id: "capas-destaques",
      name: "Pack de Capas para Destaques",
      price: 14.90,
      category: "templates"
    },
    {
      id: "pacote-artes",
      name: "Pacote de Artes para Redes Sociais",
      price: null,
      category: "servicos"
    },
    {
      id: "consultoria-perfil",
      name: "Consultoria de Perfil",
      price: null,
      category: "servicos"
    }
  ];

  // ELEMENTOS DA LOJA
  const cartTrigger = document.getElementById("cartTrigger");
  const cartPanel = document.getElementById("cartPanel");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartClose = document.getElementById("cartClose");
  const cartLines = document.getElementById("cartLines");
  const cartCount = document.getElementById("cartCount");
  const cartSubtotal = document.getElementById("cartSubtotal");
  const checkoutButton = document.getElementById("checkoutButton");
  const clearCartButton = document.getElementById("clearCart");
  const shopGrid = document.getElementById("shopGrid");
  const shopSearch = document.getElementById("shopSearch");

  // RECUPERAR CARRINHO SALVO
  let cart = [];

  try {
    cart = JSON.parse(localStorage.getItem("rsStudioCart")) || [];

    if (!Array.isArray(cart)) {
      cart = [];
    }
  } catch {
    cart = [];
  }

  // FORMATAÇÃO DE PREÇOS
  const money = value => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  };

  // SALVAR CARRINHO
  function saveCart() {
    localStorage.setItem(
      "rsStudioCart",
      JSON.stringify(cart)
    );
  }

  // ABRIR CARRINHO
  function openCart() {
    cartPanel?.classList.add("open");
    cartBackdrop?.classList.add("open");

    cartPanel?.setAttribute("aria-hidden", "false");

    document.body.classList.add("cart-open");
  }

  // FECHAR CARRINHO
  function closeCart() {
    cartPanel?.classList.remove("open");
    cartBackdrop?.classList.remove("open");

    cartPanel?.setAttribute("aria-hidden", "true");

    document.body.classList.remove("cart-open");
  }

  // ATUALIZAR CARRINHO
  function renderCart() {
    const quantity = cart.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    const subtotal = cart.reduce((sum, item) => {
      const product = products.find(
        product => product.id === item.id
      );

      return sum + (product?.price || 0) * item.quantity;
    }, 0);

    if (cartCount) {
      cartCount.textContent = quantity;
    }

    if (cartSubtotal) {
      cartSubtotal.textContent = money(subtotal);
    }

    if (!cartLines) return;

    if (cart.length === 0) {
      cartLines.innerHTML =
        '<p class="cart-empty">Seu carrinho está vazio.</p>';

      if (checkoutButton) {
        checkoutButton.disabled = true;
      }

      return;
    }

    if (checkoutButton) {
      checkoutButton.disabled = false;
    }

    cartLines.innerHTML = cart.map(item => {
      const product = products.find(
        product => product.id === item.id
      );

      if (!product) return "";

      const priceText = product.price === null
        ? "Sob orçamento"
        : money(product.price);

      const lineTotal = product.price === null
        ? "A combinar"
        : money(product.price * item.quantity);

      return `
        <article class="cart-item" data-cart-id="${product.id}">
          <div>
            <h3>${product.name}</h3>
            <p>${priceText}</p>

            <div class="cart-item-actions">
              <button
                type="button"
                data-cart-action="decrease"
                data-id="${product.id}"
                aria-label="Diminuir quantidade"
              >−</button>

              <span>${item.quantity}</span>

              <button
                type="button"
                data-cart-action="increase"
                data-id="${product.id}"
                aria-label="Aumentar quantidade"
              >+</button>

              <button
                type="button"
                class="cart-remove"
                data-cart-action="remove"
                data-id="${product.id}"
              >Remover</button>
            </div>
          </div>

          <strong class="cart-line-total">${lineTotal}</strong>
        </article>
      `;
    }).join("");
  }

  // ADICIONAR PRODUTO
  function addToCart(productId) {
    const product = products.find(
      item => item.id === productId
    );

    if (!product) return;

    const existing = cart.find(
      item => item.id === productId
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: productId,
        quantity: 1
      });
    }

    saveCart();
    renderCart();
    openCart();
  }

  // EVENTOS DO CARRINHO
  cartTrigger?.addEventListener("click", openCart);

  cartClose?.addEventListener("click", closeCart);

  cartBackdrop?.addEventListener("click", closeCart);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCart();
    }
  });

  // BOTÕES ADICIONAR
  shopGrid?.addEventListener("click", event => {
    const button = event.target.closest(".add-to-cart");

    if (button) {
      addToCart(button.dataset.product);
    }
  });

  // AUMENTAR, DIMINUIR OU REMOVER PRODUTO
  cartLines?.addEventListener("click", event => {
    const button = event.target.closest("[data-cart-action]");

    if (!button) return;

    const id = button.dataset.id;

    const item = cart.find(
      item => item.id === id
    );

    if (!item) return;

    if (button.dataset.cartAction === "increase") {
      item.quantity += 1;
    }

    if (button.dataset.cartAction === "decrease") {
      item.quantity -= 1;
    }

    if (
      button.dataset.cartAction === "remove" ||
      item.quantity <= 0
    ) {
      cart = cart.filter(item => item.id !== id);
    }

    saveCart();
    renderCart();
  });

  // LIMPAR CARRINHO
  clearCartButton?.addEventListener("click", () => {
    cart = [];

    saveCart();
    renderCart();
  });

  // =========================================
  // FILTROS E PESQUISA DA LOJA
  // =========================================

  let activeShopFilter = "todos";

  function filterShop() {
    const searchTerm = (shopSearch?.value || "")
      .trim()
      .toLowerCase();

    document.querySelectorAll(".shop-product").forEach(card => {
      const matchesCategory =
        activeShopFilter === "todos" ||
        card.dataset.category === activeShopFilter;

      const matchesSearch =
        (card.dataset.name || "")
          .toLowerCase()
          .includes(searchTerm);

      card.classList.toggle(
        "is-hidden",
        !(matchesCategory && matchesSearch)
      );
    });
  }

  document.querySelectorAll(".shop-filter").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".shop-filter").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      activeShopFilter = button.dataset.shopFilter;

      filterShop();
    });
  });

  shopSearch?.addEventListener("input", filterShop);

  // =========================================
  // FINALIZAR PEDIDO PELO WHATSAPP
  // =========================================

  checkoutButton?.addEventListener("click", () => {
    if (cart.length === 0) return;

    if (!/^55\d{10,11}$/.test(WHATSAPP_NUMBER)) {
      alert(
        "Configure o número comercial do WhatsApp no início do arquivo script.js antes de finalizar o pedido."
      );

      return;
    }

    const subtotal = cart.reduce((sum, item) => {
      const product = products.find(
        product => product.id === item.id
      );

      return sum + (product?.price || 0) * item.quantity;
    }, 0);

    const orderLines = cart.map(item => {
      const product = products.find(
        product => product.id === item.id
      );

      const price = product.price === null
        ? "Sob orçamento"
        : money(product.price);

      return `• ${product.name} | Quantidade: ${item.quantity} | ${price}`;
    });

    const hasQuoteItems = cart.some(item => {
      const product = products.find(
        product => product.id === item.id
      );

      return product?.price === null;
    });

    const message = [
      "Olá! Quero finalizar um pedido pela loja RS Studio.",
      "",
      ...orderLines,
      "",
      `Subtotal dos produtos com preço definido: ${money(subtotal)}`,
      hasQuoteItems
        ? "Também tenho serviço(s) para orçamento."
        : "",
      "",
      "Por favor, me informe as próximas etapas para confirmação e pagamento."
    ].filter(Boolean).join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });

  // INICIAR CARRINHO
  renderCart();
});
