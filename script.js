
/* =====================================================
   SLICKZ HUB - CONFIGURAÇÕES PRINCIPAIS
   EDITE OS PRODUTOS NESTA ÁREA
===================================================== */

const CONFIG = {

  storeName: "SLICKZ HUB",

  currency: "BRL",

  storageKey: "slickzhub_cart",

  products: [

    {
      id: 1,
      name: "Maru Hub",
      price: 19.90,
      oldPrice: 29.90,
      sales: "+200 vendas",
      badge: "PREMIUM",
      icon: "🌊",
      image: "",
      theme: "blue",
      description: "Recurso digital Premium com uma experiência organizada e intuitiva.",
      features: [
        "Interface organizada",
        "Atualizações conforme disponibilidade",
        "Informações detalhadas",
        "Acesso conforme condições do produto"
      ],
      available: true
    },

    {
      id: 2,
      name: "Hoho Hub",
      price: 24.90,
      oldPrice: 34.90,
      sales: "+400 vendas",
      badge: "HOT",
      icon: "🔥",
      image: "",
      theme: "orange",
      description: "Uma opção Premium da nossa coleção, com apresentação exclusiva e recursos digitais.",
      features: [
        "Experiência Premium",
        "Interface intuitiva",
        "Informações transparentes",
        "Recursos conforme descrição"
      ],
      available: true
    },

    {
      id: 3,
      name: "Banana Cat",
      price: 14.90,
      oldPrice: 19.90,
      sales: "+300 vendas",
      badge: "POPULAR",
      icon: "🍌",
      image: "",
      theme: "yellow",
      description: "Produto digital da coleção SLICKZ HUB com uma proposta diferenciada.",
      features: [
        "Produto digital",
        "Apresentação exclusiva",
        "Informações detalhadas",
        "Condições descritas na oferta"
      ],
      available: true
    }

  ],

  reviews: [
    // Adicione avaliações REAIS aqui.
    // Exemplo:
    // {
    //   name: "Nome do cliente",
    //   text: "Escreva aqui a avaliação real.",
    //   stars: 5
    // }
  ],

  faqs: [
    {
      question: "Como funciona a compra?",
      answer: "Escolha seu produto, adicione ao carrinho, confira o pedido e avance para a finalização."
    },
    {
      question: "Como funciona a entrega?",
      answer: "A entrega ocorre após a confirmação do pagamento, respeitando as condições e disponibilidade informadas para o produto."
    },
    {
      question: "Os produtos são digitais?",
      answer: "Sim. Os produtos apresentados nesta loja são recursos digitais."
    },
    {
      question: "Posso comprar mais de um produto?",
      answer: "Sim. Você pode adicionar diferentes produtos ao carrinho e conferir o valor total antes de finalizar."
    },
    {
      question: "Como posso saber o preço?",
      answer: "Os preços atualizados aparecem diretamente nos cards dos produtos e no carrinho."
    }
  ]

};


/* =====================================================
   ELEMENTOS
===================================================== */

const $ = (selector) => document.querySelector(selector);

const productsGrid = $("#productsGrid");
const reviewsGrid = $("#reviewsGrid");
const faqList = $("#faqList");

const cartDrawer = $("#cartDrawer");
const overlay = $("#overlay");

const checkoutModal = $("#checkoutModal");

let cart = loadCart();


/* =====================================================
   FUNÇÕES AUXILIARES
===================================================== */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function money(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: CONFIG.currency
  });
}

function loadCart() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(CONFIG.storageKey)
    );

    if (!Array.isArray(saved)) return [];

    return saved.filter(item =>
      Number.isInteger(item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      CONFIG.products.some(p => p.id === item.id)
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

function getProduct(id) {
  return CONFIG.products.find(product => product.id === id);
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.id);

    return product
      ? total + product.price * item.quantity
      : total;

  }, 0);
}


/* =====================================================
   RENDERIZAÇÃO DOS PRODUTOS
===================================================== */

function renderProducts() {

  productsGrid.innerHTML = CONFIG.products.map(product => {

    const imageContent = product.image
      ? `<img src="${escapeHTML(product.image)}"
           alt="${escapeHTML(product.name)}"
           class="product-image">`
      : `<div class="product-placeholder ${escapeHTML(product.theme)}">
           <span>${escapeHTML(product.icon)}</span>
           <small>SLICKZ PREMIUM</small>
         </div>`;

    const features = product.features.map(feature =>
      `<li>✓ ${escapeHTML(feature)}</li>`
    ).join("");

    return `
      <article class="product-card">

        <div class="product-image-wrapper">

          ${imageContent}

          <span class="product-badge ${escapeHTML(product.theme)}">
            ${escapeHTML(product.badge)}
          </span>

          <span class="sales-tag">
            ${escapeHTML(product.sales)}
          </span>

        </div>

        <div class="product-info">

          <span class="product-category">
            SLICKZ COLLECTION
          </span>

          <h3>${escapeHTML(product.name)}</h3>

          <p class="product-description">
            ${escapeHTML(product.description)}
          </p>

          <ul class="product-features">
            ${features}
          </ul>

          <div class="product-price">

            <div>
              <strong>${money(product.price)}</strong>

              ${product.oldPrice > product.price
                ? `<del>${money(product.oldPrice)}</del>`
                : ""}
            </div>

          </div>

          <button
            class="btn-primary full-width add-cart"
            data-id="${product.id}"
            ${!product.available ? "disabled" : ""}
          >
            ${product.available
              ? "Adicionar ao carrinho →"
              : "Indisponível"}
          </button>

        </div>

      </article>
    `;

  }).join("");

}


/* =====================================================
   CARRINHO
===================================================== */

function addToCart(id) {

  const product = getProduct(id);

  if (!product || !product.available) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id,
      quantity: 1
    });
  }

  saveCart();
  renderCart();

  openCart();

}

function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  saveCart();
  renderCart();

}

function changeQuantity(id, amount) {

  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  saveCart();
  renderCart();

}

function renderCart() {

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  $("#cartCount").textContent = totalItems;

  if (cart.length === 0) {

    $("#cartItems").innerHTML = `
      <div class="empty-cart">
        <span>🛒</span>
        <h3>Seu carrinho está vazio</h3>
        <p>Adicione algum produto para continuar.</p>
      </div>
    `;

  } else {

    $("#cartItems").innerHTML = cart.map(item => {

      const product = getProduct(item.id);

      if (!product) return "";

      return `
        <div class="cart-item">

          <div class="cart-item-icon">
            ${escapeHTML(product.icon)}
          </div>

          <div class="cart-item-info">

            <h3>${escapeHTML(product.name)}</h3>

            <strong>${money(product.price)}</strong>

            <div class="quantity-controls">

              <button data-action="decrease" data-id="${item.id}">−</button>

              <span>${item.quantity}</span>

              <button data-action="increase" data-id="${item.id}">+</button>

            </div>

          </div>

          <button
            class="remove-item"
            data-action="remove"
            data-id="${item.id}"
            aria-label="Remover produto"
          >✕</button>

        </div>
      `;

    }).join("");

  }

  $("#cartSubtotal").textContent = money(getCartTotal());
  $("#cartTotal").textContent = money(getCartTotal());

  $("#checkoutButton").disabled = cart.length === 0;

}


/* =====================================================
   ABRIR E FECHAR CARRINHO
===================================================== */

function openCart() {

  cartDrawer.classList.add("active");
  overlay.classList.add("active");

  document.body.classList.add("no-scroll");

}

function closeCart() {

  cartDrawer.classList.remove("active");
  overlay.classList.remove("active");

  document.body.classList.remove("no-scroll");

}

$("#openCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);


/* =====================================================
   EVENTOS DO CARRINHO
===================================================== */

$("#productsGrid").addEventListener("click", event => {

  const button = event.target.closest(".add-cart");

  if (!button) return;

  addToCart(Number(button.dataset.id));

});

$("#cartItems").addEventListener("click", event => {

  const button = event.target.closest("[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);

  switch (button.dataset.action) {

    case "remove":
      removeFromCart(id);
      break;

    case "increase":
      changeQuantity(id, 1);
      break;

    case "decrease":
      changeQuantity(id, -1);
      break;

  }

});


/* =====================================================
   CHECKOUT
===================================================== */

function openCheckout() {

  if (cart.length === 0) return;

  closeCart();

  const summary = $("#checkoutSummary");

  summary.innerHTML = cart.map(item => {

    const product = getProduct(item.id);

    return `
      <div class="checkout-product">

        <div>
          <strong>${escapeHTML(product.name)}</strong>
          <span>Quantidade: ${item.quantity}</span>
        </div>

        <strong>
          ${money(product.price * item.quantity)}
        </strong>

      </div>
    `;

  }).join("");

  $("#checkoutTotal").textContent = money(getCartTotal());

  $("#checkoutContent").classList.remove("hidden");
  $("#successMessage").classList.add("hidden");

  checkoutModal.classList.add("active");

  document.body.classList.add("no-scroll");

}

function closeCheckout() {

  checkoutModal.classList.remove("active");

  document.body.classList.remove("no-scroll");

}

$("#checkoutButton").addEventListener("click", openCheckout);

$("#closeCheckout").addEventListener("click", closeCheckout);

$("#confirmOrder").addEventListener("click", () => {

  if (cart.length === 0) return;

  const orderId = "SLK-" +
    Date.now().toString().slice(-8);

  $("#orderNumber").textContent =
    "Pedido: " + orderId;

  $("#checkoutContent").classList.add("hidden");
  $("#successMessage").classList.remove("hidden");

  // O pedido é registrado apenas nesta sessão.
  // Integre um backend para registrar pedidos de verdade.

  cart = [];

  saveCart();
  renderCart();

});

$("#finishOrder").addEventListener("click", () => {

  closeCheckout();

  window.location.hash = "inicio";

});


/* =====================================================
   DEPOIMENTOS
   SOMENTE AVALIAÇÕES REAIS
===================================================== */

function renderReviews() {

  if (CONFIG.reviews.length === 0) {

    reviewsGrid.innerHTML = `
      <div class="review-empty">
        <span>✦</span>
        <h3>Depoimentos em breve</h3>
        <p>
          As avaliações reais dos clientes aparecerão
          nesta seção.
        </p>
      </div>
    `;

    return;
  }

  reviewsGrid.innerHTML = CONFIG.reviews.map(review => {

    const stars = "★".repeat(
      Math.min(5, Math.max(0, Number(review.stars) || 0))
    );

    return `
      <article class="review-card">

        <div class="review-stars">${stars}</div>

        <p>"${escapeHTML(review.text)}"</p>

        <div class="review-author">
          <div class="review-avatar">✦</div>
          <strong>${escapeHTML(review.name)}</strong>
        </div>

      </article>
    `;

  }).join("");

}


/* =====================================================
   FAQ
===================================================== */

function renderFAQ() {

  faqList.innerHTML = CONFIG.faqs.map((faq, index) => {

    return `
      <div class="faq-item">

        <button class="faq-question" aria-expanded="false">
          <span>${escapeHTML(faq.question)}</span>
          <span class="faq-icon">+</span>
        </button>

        <div class="faq-answer">
          <p>${escapeHTML(faq.answer)}</p>
        </div>

      </div>
    `;

  }).join("");

}

faqList.addEventListener("click", event => {

  const button = event.target.closest(".faq-question");

  if (!button) return;

  const item = button.parentElement;

  const isOpen = item.classList.contains("open");

  document.querySelectorAll(".faq-item").forEach(faq => {

    faq.classList.remove("open");

    faq.querySelector(".faq-question")
      .setAttribute("aria-expanded", "false");

  });

  if (!isOpen) {

    item.classList.add("open");

    button.setAttribute("aria-expanded", "true");

  }

});


/* =====================================================
   MENU MOBILE
===================================================== */

const menuToggle = $("#menuToggle");
const navigation = $("#navigation");

menuToggle.addEventListener("click", () => {

  navigation.classList.toggle("active");

  menuToggle.textContent =
    navigation.classList.contains("active") ? "✕" : "☰";

});

navigation.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navigation.classList.remove("active");

    menuToggle.textContent = "☰";

  });

});


/* =====================================================
   ANIMAÇÕES DE ENTRADA
===================================================== */

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

function setupAnimations() {

  document.querySelectorAll(
    ".product-card, .benefit, .review-card, .about-content, .about-visual"
  ).forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

  });

}


/* =====================================================
   INICIALIZAÇÃO
===================================================== */

function initStore() {

  renderProducts();

  renderCart();

  renderReviews();

  renderFAQ();

  setupAnimations();

  $("#currentYear").textContent =
    new Date().getFullYear();

}

initStore();
