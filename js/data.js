/* Velforce Empire — catálogo + reviews + cart */
const PRODUCTS = [
  // ===== TÊNIS =====
  { id:"t1", cat:"tenis", brand:"Nike", name:"Tênis Masculino Nike Revolution 8", price:299.99, old:399.99, off:25, inst:"ou 5x de R$ 60,00 sem juros",
    img:"t1.webp", badge:"-25%", gender:"masculino", rating:4.6, reviews:128, sizes:["38","39","40","41","42","43"] },
  { id:"t2", cat:"tenis", brand:"Olympikus", name:"Tênis Unissex Olympikus Corre Max", price:104.49, old:null, off:0, inst:"ou 3x de R$ 34,83 sem juros",
    img:"t2.webp", badge:"Novo", gender:"unissex", rating:4.3, reviews:54, sizes:["36","37","38","39","40","41"] },
  { id:"t3", cat:"tenis", brand:"Nike", name:"Tênis Feminino Nike Revolution 8", price:299.99, old:null, off:0, inst:"ou 5x de R$ 60,00 sem juros",
    img:"t3.webp", gender:"feminino", rating:4.5, reviews:89, sizes:["34","35","36","37","38","39"] },
  { id:"t4", cat:"tenis", brand:"Olympikus", name:"Tênis Unissex Olympikus Corre 4", price:499.99, old:666.65, off:25, inst:"ou 5x de R$ 100,00 sem juros",
    img:"t4.webp", badge:"-25%", gender:"unissex", rating:4.7, reviews:41, sizes:["38","39","40","41","42"] },
  { id:"t5", cat:"tenis", brand:"Nike", name:"Chuteira Society Nike Phantom 6 Club", price:299.99, old:null, off:0, inst:"ou 5x de R$ 60,00 sem juros",
    img:"t5.webp", gender:"unissex", rating:4.4, reviews:67, sizes:["38","39","40","41","42","43"] },
  { id:"t6", cat:"tenis", brand:"Puma", name:"Tênis Puma Velocity Nitro 3", price:299.99, old:399.99, off:25, inst:"ou 5x de R$ 60,00 sem juros",
    img:"t6.webp", badge:"-25%", gender:"masculino", rating:4.8, reviews:203, sizes:["39","40","41","42","43","44"] },

  // ===== BOLAS =====
  { id:"b1", cat:"bolas", brand:"Nike", name:"Bola Nike Academy FC Barcelona", price:299.99, old:399.99, off:25, inst:"ou 5x de R$ 60,00 sem juros",
    img:"b1.webp", badge:"-25%", rating:4.9, reviews:312 },
  { id:"b2", cat:"bolas", brand:"Nike", name:"Bola de Futebol Nike Academy Elite", price:74.90, old:99.87, off:25, inst:"ou 2x de R$ 37,45 sem juros",
    img:"b2.webp", rating:4.5, reviews:156 },
  { id:"b3", cat:"bolas", brand:"Nike", name:"Bola Nike Academy Seleção do Brasil", price:120.00, old:null, off:0, inst:"ou 3x de R$ 40,00 sem juros",
    img:"b3.webp", rating:4.6, reviews:98 },
  { id:"b4", cat:"bolas", brand:"Nike", name:"Bola Nike Academy PSG Away", price:299.99, old:399.99, off:25, inst:"ou 5x de R$ 60,00 sem juros",
    img:"b4.webp", badge:"-25%", rating:4.7, reviews:74 },
  { id:"b5", cat:"bolas", brand:"Nike", name:"Bola Nike Academy Seleção da França", price:150.00, old:null, off:0, inst:"ou 3x de R$ 50,00 sem juros",
    img:"b5.webp", rating:4.4, reviews:52 },
  { id:"b6", cat:"bolas", brand:"Nike", name:"Bola de Futebol Nike Academy", price:74.90, old:99.87, off:25, inst:"ou 2x de R$ 37,45 sem juros",
    img:"b6.webp", rating:4.5, reviews:189 },

  // ===== ACESSÓRIOS =====
  { id:"a1", cat:"acessorios", brand:"Puma", name:"Viseira / Boné Puma Running", price:69.99, old:null, off:0, inst:"",
    img:"a1.webp", rating:4.2, reviews:38 },
  { id:"a2", cat:"acessorios", brand:"Puma", name:"Boné Puma Preto", price:104.49, old:null, off:0, inst:"",
    img:"a2.webp", rating:4.1, reviews:27 },
  { id:"a3", cat:"acessorios", brand:"Nike", name:"Meias Nike Cano Alto (3 pares)", price:89.90, old:null, off:0, inst:"",
    img:"a3.webp", rating:4.6, reviews:145 },
  { id:"a4", cat:"acessorios", brand:"Nike", name:"Mochila Nike Brasilia 9.5 (24L)", price:251.99, old:335.99, off:25, inst:"ou 5x de R$ 50,40 sem juros",
    img:"a4.webp", badge:"-25%", rating:4.7, reviews:211 },
  { id:"a5", cat:"acessorios", brand:"Genérico", name:"Óculos Esportivo para Corrida e Bike", price:299.99, old:null, off:0, inst:"ou 5x de R$ 60,00 sem juros",
    img:"a5.webp", rating:4.0, reviews:19 },
  { id:"a6", cat:"acessorios", brand:"PEJE", name:"Smartwatch PEJE ZW01 Tela 1.83\"", price:299.99, old:399.99, off:25, inst:"ou 5x de R$ 60,00 sem juros",
    img:"a6.webp", badge:"-25%", rating:4.3, reviews:86 },

  // ===== CAMISETAS =====
  { id:"c1", cat:"camisetas", brand:"Berserk", name:"Camiseta Oversized Berserk Leg Day", price:80.90, old:101.13, off:20, inst:"ou 2x de R$ 40,45 sem juros",
    img:"c1.webp", badge:"-20%", rating:4.8, reviews:94, sizes:["P","M","G","GG"] },
  { id:"c2", cat:"camisetas", brand:"Berserk", name:"Camiseta Oversized Olympia Berserk", price:89.90, old:105.76, off:15, inst:"ou 2x de R$ 44,95 sem juros",
    img:"c2.webp", badge:"-15%", rating:4.6, reviews:71, sizes:["P","M","G","GG"] },
  { id:"c3", cat:"camisetas", brand:"Berserk", name:"Camiseta Oversized Bestial Berserk", price:99.90, old:111.00, off:10, inst:"ou 2x de R$ 49,95 sem juros",
    img:"c3.webp", badge:"-10%", rating:4.5, reviews:48, sizes:["P","M","G","GG"] },
  { id:"c4", cat:"camisetas", brand:"Berserk", name:"Camiseta Oversized Byakko (Tigre) Berserk", price:84.90, old:106.13, off:20, inst:"ou 2x de R$ 42,45 sem juros",
    img:"c4.webp", badge:"-20%", rating:4.7, reviews:63, sizes:["P","M","G","GG"] },
  { id:"c6", cat:"camisetas", brand:"Signature", name:"Camiseta Oversized Signature Azul", price:69.90, old:93.20, off:25, inst:"ou 2x de R$ 34,95 sem juros",
    img:"c6.webp", badge:"-25%", rating:4.4, reviews:35, sizes:["P","M","G","GG"] },
  { id:"f2", cat:"camisetas", brand:"Berserk", name:"Camiseta Oversized Olympia Branca", price:89.90, old:105.76, off:15, inst:"ou 2x de R$ 44,95 sem juros",
    img:"c2.webp", badge:"-15%", rating:4.5, reviews:57, sizes:["P","M","G","GG"] },
];

const store = {
  get(k, def) { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
};
function money(v) { return v.toLocaleString("pt-BR", { style:"currency", currency:"BRL" }); }
function getProduct(id) { return PRODUCTS.find(p => p.id === id); }
function getCart() { return store.get("vf_cart", []); }
function setCart(c) { store.set("vf_cart", c); }
function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function favs() { return store.get("vf_fav", []); }
function isFav(id) { return favs().includes(id); }
function toggleFav(id) {
  const f = favs(); const i = f.indexOf(id);
  if (i >= 0) f.splice(i, 1); else f.push(id);
  store.set("vf_fav", f); return i < 0;
}
function addToCart(id, qty = 1, size = null) {
  const cart = getCart();
  const item = cart.find(i => i.id === id && i.size === size);
  if (item) item.qty += qty; else cart.push({ id, qty, size });
  setCart(cart); updateBadges(); return cart;
}
function removeFromCart(id, size) {
  setCart(getCart().filter(i => !(i.id === id && (size == null || i.size === size))));
  updateBadges();
}
function changeQty(id, delta, size) {
  const cart = getCart();
  const item = cart.find(i => i.id === id && (size == null || i.size === size));
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) setCart(cart.filter(i => i !== item));
  else setCart(cart);
  updateBadges();
}
function clearCart() { setCart([]); updateBadges(); }
function getSession() { return store.get("vf_session", null); }
function setSession(u) { store.set("vf_session", u); }
function logout() { localStorage.removeItem("vf_session"); }
function getUsers() {
  return store.get("vf_users", [{ nome: "Arthur Dias", email: "arthur.dias@gmail.com", senha: "123456" }]);
}
function saveUsers(u) { store.set("vf_users", u); }
function updateBadges() {
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    const n = cartCount(); el.textContent = n; el.style.display = n > 0 ? "flex" : "none";
  });
  document.querySelectorAll("[data-fav-count]").forEach(el => {
    const n = favs().length; el.textContent = n; el.style.display = n > 0 ? "flex" : "none";
  });
}
function imgPath(p) {
  if (p.img && p.img.startsWith("http")) return p.img;
  const base = location.pathname.includes("/pages/") ? "../img/produtos/" : "img/produtos/";
  return base + p.img;
}
function toast(msg) {
  let t = document.querySelector(".vf-toast");
  if (!t) { t = document.createElement("div"); t.className = "vf-toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._tm); t._tm = setTimeout(() => t.classList.remove("show"), 2200);
}
function getReviews(productId) { return store.get("vf_reviews_" + productId, []); }
function addReview(productId, review) {
  const list = getReviews(productId);
  list.unshift({ ...review, date: new Date().toISOString(), id: Date.now() });
  store.set("vf_reviews_" + productId, list); return list;
}
function starsHtml(rating, size = 14) {
  const full = Math.floor(rating);
  let h = "";
  for (let i = 1; i <= 5; i++) {
    h += i <= full || (i === full + 1 && rating - full >= 0.4)
      ? `<span style="color:#d4af37;font-size:${size}px">★</span>`
      : `<span style="color:#555;font-size:${size}px">★</span>`;
  }
  return h;
}
function filterProducts(list, opts = {}) {
  let out = [...list];
  if (opts.brand) out = out.filter(p => p.brand === opts.brand);
  if (opts.minPrice != null) out = out.filter(p => p.price >= opts.minPrice);
  if (opts.maxPrice != null) out = out.filter(p => p.price <= opts.maxPrice);
  if (opts.offOnly) out = out.filter(p => p.off > 0);
  if (opts.sort === "price-asc") out.sort((a,b) => a.price - b.price);
  if (opts.sort === "price-desc") out.sort((a,b) => b.price - a.price);
  if (opts.sort === "name") out.sort((a,b) => a.name.localeCompare(b.name));
  if (opts.sort === "off") out.sort((a,b) => b.off - a.off);
  if (opts.sort === "rating") out.sort((a,b) => (b.rating||0) - (a.rating||0));
  return out;
}
function getBrands(list) { return [...new Set(list.map(p => p.brand).filter(Boolean))].sort(); }
function trackView(id) {
  let v = store.get("vf_recent", []);
  v = v.filter(x => x !== id);
  v.unshift(id);
  store.set("vf_recent", v.slice(0, 8));
}
function getRecent() { return store.get("vf_recent", []).map(getProduct).filter(Boolean); }
