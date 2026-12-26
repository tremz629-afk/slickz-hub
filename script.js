
/* =====================================
   SLICKZ HUB - CONFIGURAÇÕES
===================================== */

// PERSONALIZE ESTES LINKS ANTES DE PUBLICAR.

const CONFIG = {
  pix: "SUA_CHAVE_PIX_AQUI",
  storageKey: "slickzhub_cart"
};

/* =====================================
   PRODUTOS
===================================== */

const products = [
  {
    id: 1,
    name: "Blox Fruits UI Kit",
    tag: "MAIS VENDIDO",
    emoji: "🏴‍☠️",
    price: 19.90,
    description: "Pacote de interface temática para projetos inspirados em aventuras piratas.",
    features: [
      "Interface personalizável",
      "Elementos de navegação",
      "Design gamer premium"
    ],
    details: "Um pacote de elementos visuais para desenvolver interfaces próprias no Roblox Studio. Inclui componentes organizados e personalizáveis."
  },
  {
    id: 2,
    name: "Brookhaven Map Kit",
    tag: "ATUALIZADO",
    emoji: "🏡",
    price: 24.90,
    description: "Recursos de construção e decoração para experiências de cidade.",
    features: [
      "Elementos de cenário",
      "Modelos de decoração",
      "Componentes editáveis"
    ],
    details: "Um conjunto de recursos para criação de cenários urbanos, casas e ambientes de roleplay no Roblox Studio."
  },
  {
    id: 3,
    name: "Blade Ball VFX Pack",
    tag: "NOVO",
    emoji: "⚔️",
    price: 14.90,
    description: "Efeitos visuais para projetos de ação e experiências competitivas.",
    features: [
      "Efeitos de partículas",
      "Animações visuais",
      "Elementos personalizáveis"
    ],
    details: "Pacote de efeitos visuais para criar experiências de ação próprias. Os recursos podem ser ajustados no Roblox Studio."
  },
  {
    id: 4,
    name: "Pet Simulator UI Pack",
    tag: "PREMIUM",
    emoji: "🐾",
    price: 29.90,
    description: "Elementos de interface para projetos de colecionáveis e mascotes.",
    features: [
      "Painéis de coleção",
      "Elementos de inventário",
      "Interface responsiva"
    ],
    details: "Kit de interface para jogos de coleção, mascotes e inventário. Inclui elementos editáveis para seus próprios projetos."
  }
];

/* =====================================
   ELEMENTOS
===================================== */

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutTotal = document.getElementById("checkoutTotal");
const toast = document.getElementById("toast");

let cart = loadCart();

/* =====================================
   FUNÇÕES GERAIS
===================================== */

function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function openModal(id) {
  document.getElementById(id).classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");

  if (!document.querySelector(".overlay.active")) {
    document.body.style.overflow = "";
  }
}

/* =====================================
   LOCAL STORAGE
===================================== */

function loadCart() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(CONFIG.storageKey) || "[]"
    );

    if (!Array.isArray(saved)) return [];

    return saved.filter(item =>
      products.some(product => product.id === item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      item.quantity <= 99
    );
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(
    CONFIG.storageKey,
    JSON.stringify(cart)
  );
}

/* =====================================
   RENDERIZAR PRODUTOS
===================================== */

function renderProducts() {
  productGrid.innerHTML = products.map(product => `
    <article class="product-card">

      <div class="product-image">
        <span class="product-emoji">${product.emoji}</span>
        <span class="product-tag">${product.tag}</span>
      </div>

      <div class="product-info">

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <ul>
          ${product.features.map(feature => `
            <li>${feature}</li>
          `).join("")}
        </ul>

        <div class="product-price">
          <strong>${formatPrice(product.price)}</strong>
        </div>

        <div class="product-actions">

          <button
            class="primary-button"
            data-add="${product.id}"
          >
            + Adicionar ao carrinho
          </button>

          <button
            class="showcase-button"
            data-showcase="${product.id}"
          >
            Ver Showcase ↗
          </button>

        </div>
      </div>
    </article>
  `).join("");
}

/* =====================================
   ADICIONAR PRODUTOS
===================================== */

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    if (existing.quantity >= 99) {
      showToast("Limite de unidades atingido.");
      return;
    }

    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveCart();
  renderCart();

  showToast(product.name + " adicionado ao carrinho!");
}

/* =====================================
   REMOVER PRODUTOS
===================================== */

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);

  saveCart();
  renderCart();

  showToast("Produto removido.");
}

/* =====================================
   CALCULAR TOTAL
===================================== */

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);

    return total + (product.price * item.quantity);
  }, 0);
}

function getCartCount() {
  return cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}

/* =====================================
   RENDERIZAR CARRINHO
===================================== */

function renderCart() {
  cartCount.textContent = getCartCount();

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        🛒 Seu carrinho está vazio.
        <p>Explore nossos produtos!</p>
      </div>
    `;

    cartTotal.textContent = formatPrice(0);
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return `
      <div class="cart-item">

        <div>
          <h4>${product.name}</h4>
          <small>
            ${item.quantity} x ${formatPrice(product.price)}
          </small>
        </div>

        <div>
          <button
            class="remove-item"
            data-remove="${product.id}"
          >
            Remover
          </button>
        </div>

      </div>
    `;
  }).join("");

  cartTotal.textContent = formatPrice(getCartTotal());
}

/* =====================================
   SHOWCASE
===================================== */

function showShowcase(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  document.getElementById("showcaseContent").innerHTML = `
    <div class="showcase-banner">
      ${product.emoji}
    </div>

    <span class="eyebrow">${product.tag}</span>

    <h2>${product.name}</h2>

    <p>${product.details}</p>

    <ul>
      ${product.features.map(feature => `
        <li>${feature}</li>
      `).join("")}
    </ul>

    <h3>${formatPrice(product.price)}</h3>

    <button
      class="primary-button full-button"
      data-add="${product.id}"
    >
      Adicionar ao carrinho
    </button>
  `;

  openModal("showcaseOverlay");
}

/* =====================================
   ABRIR CARRINHO
===================================== */

document.getElementById("openCart").addEventListener("click", () => {
  renderCart();
  openModal("cartOverlay");
});

/* =====================================
   EVENTOS DOS PRODUTOS
===================================== */

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const showcaseButton = event.target.closest("[data-showcase]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));
  }

  if (showcaseButton) {
    showShowcase(Number(showcaseButton.dataset.showcase));
  }
});

/* =====================================
   EVENTOS DOS MODAIS
===================================== */

document.addEventListener("click", event => {
  const removeButton = event.target.closest("[data-remove]");

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
  }

  const addButton = event.target.closest("[data-add]");

  if (addButton && !productGrid.contains(addButton)) {
    const id = Number(addButton.dataset.add);

    addToCart(id);
    closeModal("showcaseOverlay");
  }

  const closeButton = event.target.closest("[data-close]");

  if (closeButton) {
    closeModal(closeButton.dataset.close);
  }

  if (event.target.classList.contains("overlay")) {
    closeModal(event.target.id);
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelectorAll(".overlay.active").forEach(modal => {
      closeModal(modal.id);
    });
  }
});

/* =====================================
   CHECKOUT
===================================== */

document.getElementById("checkoutButton").addEventListener("click", () => {

  if (cart.length === 0) {
    showToast("Adicione algum produto primeiro!");
    return;
  }

  renderOrderSummary();

  closeModal("cartOverlay");
  openModal("checkoutOverlay");
});

function renderOrderSummary() {
  const summary = document.getElementById("orderSummary");

  summary.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return `
      <div class="order-line">
        <span>${product.name} x${item.quantity}</span>
        <strong>${formatPrice(product.price * item.quantity)}</strong>
      </div>
    `;
  }).join("");

  checkoutTotal.textContent = formatPrice(getCartTotal());
}

/* =====================================
   COPIAR PIX DEMONSTRATIVO
===================================== */

document.getElementById("copyPix").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONFIG.pix);
    showToast("Chave demonstrativa copiada!");
  } catch {
    showToast("Não foi possível copiar. Verifique as permissões.");
  }
});

/* =====================================
   GERAR PEDIDO PARA WHATSAPP
===================================== */

function generateOrderMessage() {
  let message = "*SLICKZ HUB - NOVO PEDIDO*\n\n";

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    message += `• ${product.name}\n`;
    message += `Quantidade: ${item.quantity}\n`;
    message += `Subtotal: ${formatPrice(product.price * item.quantity)}\n\n`;
  });

  message += `*TOTAL: ${formatPrice(getCartTotal())}*\n\n`;
  message += "Gostaria de receber informações sobre o pedido.";

  return message;
}

document.getElementById("sendOrder").addEventListener("click", () => {

  if (cart.length === 0) return;

  if (!/^\d{12,13}$/.test(CONFIG.whatsapp)) {
    showToast("Configure o número do WhatsApp no script.js.");
    return;
  }

  const url = "https://wa.me/" +
    CONFIG.whatsapp +
    "?text=" +
    encodeURIComponent(generateOrderMessage());

  window.open(url, "_blank", "noopener,noreferrer");
});

/* =====================================
   CHECKOUT EXTERNO
===================================== */

const externalCheckout = document.getElementById("externalCheckout");

externalCheckout.addEventListener("click", event => {

  if (CONFIG.checkout === "https://www.mercadopago.com.br/") {
    event.preventDefault();
    showToast("Configure seu link de pagamento oficial.");
    return;
  }

  externalCheckout.href = CONFIG.checkout;
  externalCheckout.target = "_blank";
  externalCheckout.rel = "noopener noreferrer";
});

/* =====================================
   FAQ INTERATIVO
===================================== */

document.querySelectorAll(".faq-question").forEach(button => {

  button.addEventListener("click", () => {

    const currentItem = button.parentElement;

    document.querySelectorAll(".faq-item").forEach(item => {
      if (item !== currentItem) {
        item.classList.remove("active");
        item.querySelector(".faq-question span").textContent = "+";
      }
    });

    currentItem.classList.toggle("active");

    const symbol = button.querySelector("span");

    symbol.textContent = currentItem.classList.contains("active")
      ? "−"
      : "+";
  });
});

/* =====================================
   MENU MOBILE
===================================== */

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

/* =====================================
   CONFIGURAR LINKS DO RODAPÉ
===================================== */

document.getElementById("discordLink").href = CONFIG.discord;

document.getElementById("whatsappLink").href =
  "https://wa.me/" + CONFIG.whatsapp;

/* =====================================
   INICIALIZAÇÃO
===================================== */

renderProducts();
renderCart();

console.log("SLICKZ HUB iniciado com sucesso.");
