/* ============================================================
   Clone Amazon — JavaScript puro (sem frameworks)
   Técnicas demonstradas: renderização a partir de dados,
   busca, filtro por categoria, ordenação, carrossel automático,
   contagem regressiva, carrinho com estado + localStorage.
   ============================================================ */
"use strict";

/* ---------- Dados (simulando uma API) ---------- */
const PRODUCTS = [
  { id: 1,  name: "Echo Dot (5ª geração) Smart Speaker com Alexa", category: "eletronicos", price: 379.05, oldPrice: 499.00, rating: 4.8, reviews: 48213, emoji: "🔊", hue: 210, prime: true,  deal: true },
  { id: 2,  name: "Kindle 16 GB — tela antirreflexo de 6 polegadas", category: "eletronicos", price: 499.00, oldPrice: 599.00, rating: 4.9, reviews: 31540, emoji: "📖", hue: 160, prime: true,  deal: false },
  { id: 3,  name: "Fone de ouvido Bluetooth com cancelamento de ruído", category: "eletronicos", price: 289.90, oldPrice: 459.90, rating: 4.6, reviews: 12874, emoji: "🎧", hue: 265, prime: true,  deal: true },
  { id: 4,  name: "Smart TV 50\" 4K UHD com comando de voz", category: "eletronicos", price: 2199.00, oldPrice: 2799.00, rating: 4.7, reviews: 8932, emoji: "📺", hue: 200, prime: false, deal: true },
  { id: 5,  name: "Air Fryer 5,5L digital com 8 funções pré-programadas", category: "casa", price: 549.90, oldPrice: 799.90, rating: 4.8, reviews: 22105, emoji: "🍟", hue: 25,  prime: true,  deal: true },
  { id: 6,  name: "Jogo de panelas antiaderentes 10 peças", category: "casa", price: 399.99, oldPrice: null,   rating: 4.5, reviews: 6543,  emoji: "🍳", hue: 0,   prime: true,  deal: false },
  { id: 7,  name: "Cafeteira espresso 15 bar com vaporizador de leite", category: "casa", price: 689.00, oldPrice: 899.00, rating: 4.7, reviews: 4318, emoji: "☕", hue: 30,  prime: false, deal: false },
  { id: 8,  name: "O Pequeno Príncipe — edição especial ilustrada", category: "livros", price: 34.90, oldPrice: 49.90, rating: 4.9, reviews: 90211, emoji: "👑", hue: 45, prime: true, deal: false },
  { id: 9,  name: "Hábitos Atômicos — mudanças pequenas, resultados impressionantes", category: "livros", price: 52.42, oldPrice: 79.90, rating: 4.8, reviews: 67320, emoji: "⚛️", hue: 190, prime: true, deal: true },
  { id: 10, name: "Clean Code — habilidades práticas do Agile Software", category: "livros", price: 119.90, oldPrice: null, rating: 4.7, reviews: 9876, emoji: "💻", hue: 230, prime: true, deal: false },
  { id: 11, name: "Tênis de corrida com amortecimento responsivo", category: "esporte", price: 459.99, oldPrice: 649.99, rating: 4.6, reviews: 7541, emoji: "👟", hue: 130, prime: true, deal: true },
  { id: 12, name: "Kit halteres ajustáveis 2x10kg com maleta", category: "esporte", price: 329.90, oldPrice: 429.90, rating: 4.5, reviews: 3210, emoji: "🏋️", hue: 350, prime: false, deal: false },
];

const BANNERS = [
  { title: "Ofertas do dia", text: "Até 40% OFF em eletrônicos selecionados", bg: "linear-gradient(120deg,#0f4c81,#00a8e1)" },
  { title: "Casa e Cozinha", text: "Renove sua casa com frete grátis Prime", bg: "linear-gradient(120deg,#7b2d8b,#e91e63)" },
  { title: "Semana do Livro", text: "Best-sellers a partir de R$ 19,90", bg: "linear-gradient(120deg,#14532d,#22c55e)" },
];

/* ---------- Estado da aplicação ---------- */
const state = {
  filter: "todos",
  search: "",
  sort: "relevancia",
  cart: JSON.parse(localStorage.getItem("clone-amazon-cart") || "{}"),
};

/* ---------- Utilidades ---------- */
const $ = (selector) => document.querySelector(selector);
const brl = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const stars = (rating) =>
  "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));
const normalize = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- Renderização dos produtos ---------- */
function visibleProducts() {
  let list = PRODUCTS.filter(
    (p) =>
      (state.filter === "todos" || p.category === state.filter) &&
      normalize(p.name).includes(normalize(state.search))
  );
  const sorters = {
    "menor-preco": (a, b) => a.price - b.price,
    "maior-preco": (a, b) => b.price - a.price,
    "avaliacao": (a, b) => b.rating - a.rating,
  };
  if (sorters[state.sort]) list = [...list].sort(sorters[state.sort]);
  return list;
}

function productCard(p) {
  const discount = p.oldPrice
    ? Math.round((1 - p.price / p.oldPrice) * 100)
    : 0;
  const [reais, centavos] = p.price.toFixed(2).split(".");
  return `
    <article class="card">
      <div class="card-visual" style="background:linear-gradient(145deg,hsl(${p.hue} 75% 88%),hsl(${p.hue} 70% 72%))">${p.emoji}</div>
      ${p.deal ? `<span class="badge">-${discount}% Oferta do dia</span>` : ""}
      <h3>${p.name}</h3>
      <p class="stars" aria-label="Avaliação ${p.rating} de 5">${stars(p.rating)}
        <small>${p.reviews.toLocaleString("pt-BR")}</small></p>
      <p class="price"><small>R$</small> ${Number(reais).toLocaleString("pt-BR")}<small>,${centavos}</small></p>
      ${p.oldPrice ? `<p class="old-price">De: <s>${brl(p.oldPrice)}</s></p>` : ""}
      <p class="installments">em até 10x de ${brl(p.price / 10)} sem juros</p>
      <p class="delivery">${p.prime ? '<span class="prime">✓prime</span> ' : ""}Entrega <strong>amanhã</strong></p>
      <button class="btn-primary" data-add="${p.id}" type="button">Adicionar ao carrinho</button>
    </article>`;
}

function renderProducts() {
  const list = visibleProducts();
  $("#product-grid").innerHTML = list.map(productCard).join("");
  $("#empty-message").hidden = list.length > 0;
  $("#results-title").textContent = state.search
    ? `${list.length} resultado(s) para "${state.search}"`
    : "Recomendados para você";
}

/* ---------- Carrinho ---------- */
const cartCount = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
const cartTotal = () =>
  Object.entries(state.cart).reduce((sum, [id, qty]) => {
    const product = PRODUCTS.find((p) => p.id === Number(id));
    return sum + (product ? product.price * qty : 0);
  }, 0);

function saveCart() {
  localStorage.setItem("clone-amazon-cart", JSON.stringify(state.cart));
}

function renderCart() {
  $("#cart-count").textContent = cartCount();
  $("#cart-total").textContent = brl(cartTotal());
  const items = Object.entries(state.cart);
  $("#cart-items").innerHTML = items.length
    ? items
        .map(([id, qty]) => {
          const p = PRODUCTS.find((item) => item.id === Number(id));
          return `
          <div class="cart-item">
            <div class="thumb" style="background:hsl(${p.hue} 75% 88%)">${p.emoji}</div>
            <div>
              <h4>${p.name}</h4>
              <div class="qty">
                <button data-dec="${p.id}" type="button" aria-label="Diminuir">−</button>
                <span>${qty}</span>
                <button data-inc="${p.id}" type="button" aria-label="Aumentar">+</button>
                <button class="remove" data-remove="${p.id}" type="button">Excluir</button>
              </div>
            </div>
            <strong>${brl(p.price * qty)}</strong>
          </div>`;
        })
        .join("")
    : "<p>Seu carrinho está vazio.</p>";
}

function setQty(id, qty) {
  if (qty <= 0) delete state.cart[id];
  else state.cart[id] = qty;
  saveCart();
  renderCart();
}

function openCart() {
  $("#cart-drawer").classList.add("open");
  $("#cart-drawer").setAttribute("aria-hidden", "false");
  $("#overlay").hidden = false;
}
function closeCart() {
  $("#cart-drawer").classList.remove("open");
  $("#cart-drawer").setAttribute("aria-hidden", "true");
  $("#overlay").hidden = true;
}

/* ---------- Carrossel do banner ---------- */
let bannerIndex = 0;
let bannerTimer;
function showBanner(index) {
  bannerIndex = (index + BANNERS.length) % BANNERS.length;
  const banner = BANNERS[bannerIndex];
  $(".hero").style.background = banner.bg;
  $("#hero-title").textContent = banner.title;
  $("#hero-text").textContent = banner.text;
  $("#hero-dots").innerHTML = BANNERS.map(
    (_, i) =>
      `<button type="button" data-banner="${i}" class="${i === bannerIndex ? "active" : ""}" aria-label="Banner ${i + 1}"></button>`
  ).join("");
}
function autoBanner() {
  clearInterval(bannerTimer);
  bannerTimer = setInterval(() => showBanner(bannerIndex + 1), 5000);
}

/* ---------- Contagem regressiva das ofertas ---------- */
function tickCountdown() {
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  const diff = Math.max(0, end - new Date());
  const pad = (n) => String(n).padStart(2, "0");
  $("#countdown").textContent =
    `${pad(Math.floor(diff / 3.6e6))}:${pad(Math.floor(diff / 6e4) % 60)}:${pad(Math.floor(diff / 1e3) % 60)}`;
}

/* ---------- Eventos ---------- */
document.addEventListener("click", (event) => {
  const add = event.target.closest("[data-add]");
  if (add) {
    const id = add.dataset.add;
    setQty(id, (state.cart[id] || 0) + 1);
    add.textContent = "✓ Adicionado!";
    add.classList.add("added");
    setTimeout(() => {
      add.textContent = "Adicionar ao carrinho";
      add.classList.remove("added");
    }, 1200);
    return;
  }
  const inc = event.target.closest("[data-inc]");
  const dec = event.target.closest("[data-dec]");
  const remove = event.target.closest("[data-remove]");
  if (inc) setQty(inc.dataset.inc, state.cart[inc.dataset.inc] + 1);
  if (dec) setQty(dec.dataset.dec, state.cart[dec.dataset.dec] - 1);
  if (remove) setQty(remove.dataset.remove, 0);
  const dot = event.target.closest("[data-banner]");
  if (dot) { showBanner(Number(dot.dataset.banner)); autoBanner(); }
});

document.querySelectorAll(".nav-link").forEach((link) =>
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    state.filter = link.dataset.filter;
    renderProducts();
  })
);

$("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  state.search = $("#search-input").value.trim();
  state.filter = $("#search-category").value;
  renderProducts();
});
$("#search-input").addEventListener("input", (event) => {
  state.search = event.target.value.trim();
  renderProducts();
});
$("#sort-select").addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

$("#open-cart").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

$("#checkout").addEventListener("click", () => {
  $("#checkout-message").textContent = cartCount()
    ? `Pedido de demonstração confirmado: ${cartCount()} item(ns), ${brl(cartTotal())}. Obrigado!`
    : "Adicione um produto antes de fechar o pedido.";
  if (cartCount()) { state.cart = {}; saveCart(); renderCart(); }
});

$("#hero-prev").addEventListener("click", () => { showBanner(bannerIndex - 1); autoBanner(); });
$("#hero-next").addEventListener("click", () => { showBanner(bannerIndex + 1); autoBanner(); });
$("#back-top").addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

/* ---------- Inicialização ---------- */
showBanner(0);
autoBanner();
renderProducts();
renderCart();
tickCountdown();
setInterval(tickCountdown, 1000);
