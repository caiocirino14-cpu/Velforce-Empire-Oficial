/* app.js — UI helpers */
function renderProductCard(p) {
  const fav = isFav(p.id);
  const rating = p.rating || 0;
  const revCount = p.reviews || 0;
  const userRevs = typeof getReviews === "function" ? getReviews(p.id).length : 0;
  const totalRevs = revCount + userRevs;
  return `
  <article class="product-card" data-id="${p.id}">
    <div class="product-img">
      ${p.badge ? `<span class="product-badge${p.badge === "Novo" ? " novo" : ""}">${p.badge}</span>` : ""}
      <button class="fav-btn ${fav ? "active" : ""}" data-fav="${p.id}" aria-label="Favoritar">
        <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
      </button>
      <img src="${imgPath(p)}" alt="${p.name}" loading="lazy" onerror="this.style.opacity=.3">
    </div>
    <div class="product-body">
      <span class="product-cat">${p.brand || p.cat}</span>
      <h3 class="product-name"><a href="${location.pathname.includes("/pages/") ? "" : "pages/"}produto.html?id=${p.id}" style="color:inherit">${p.name}</a></h3>
      <div class="product-rating" style="display:flex;align-items:center;gap:4px;margin:2px 0 4px">
        ${typeof starsHtml === "function" ? starsHtml(rating, 13) : ""}
        <span style="font-size:11px;color:#888">(${totalRevs})</span>
      </div>
      ${p.old ? `<span class="product-old">${money(p.old)}</span>` : ""}
      <div class="product-price">${money(p.price)}</div>
      ${p.inst ? `<div class="product-inst">${p.inst}</div>` : ""}
      <button class="btn-add" data-add="${p.id}">
        <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
        Adicionar ao carrinho
      </button>
    </div>
  </article>`;
}

function renderProducts(list, container) {
  if (!container) return;
  if (!list.length) {
    container.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px">Nenhum produto encontrado.</p>`;
    return;
  }
  container.innerHTML = list.map(renderProductCard).join("");
}

function bindProductActions(root = document) {
  root.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      const id = favBtn.dataset.fav;
      const on = toggleFav(id);
      favBtn.classList.toggle("active", on);
      updateBadges();
      toast(on ? "Adicionado aos favoritos ❤️" : "Removido dos favoritos");
      return;
    }
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      const id = addBtn.dataset.add;
      addToCart(id);
      toast("Produto adicionado ao carrinho 🛒");
      return;
    }
  });
}


function buildHeader(active = "") {
  const base = location.pathname.includes("/pages/") ? "../" : "";
  const pages = location.pathname.includes("/pages/") ? "" : "pages/";
  const session = typeof getSession === "function" ? getSession() : null;
  const accountHref = session ? pages + "conta.html" : pages + "login.html";
  const accountTitle = session ? (session.nome || "Minha conta") : "Entrar";
  return `
  <div class="top-promo">✨ <span>50% OFF</span> na 1ª compra · cupom <strong>REALEZA50</strong> · Frete grátis acima de R$ 299</div>
  <header class="header">
    <button class="menu-toggle" id="menu-toggle" aria-label="Menu">☰</button>
    <a href="${base}index.html" class="logo">
      <img src="${base}img/logo-velforce.png" alt="Velforce" onerror="this.style.display='none'">
      <div class="logo-text">VELFORCE<small>EMPIRE</small></div>
    </a>
    <form class="search-box" action="${pages}busca.html" method="get">
      <input type="search" name="q" placeholder="Buscar tênis, bolas, camisetas..." autocomplete="off">
      <button type="submit" aria-label="Buscar">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
      </button>
    </form>
    <div class="header-icons">
      <a href="${pages}favoritos.html" class="icon-btn" title="Favoritos">
        <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        <span class="badge" data-fav-count>0</span>
      </a>
      <a href="${pages}carrinho.html" class="icon-btn" title="Carrinho">
        <svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
        <span class="badge" data-cart-count>0</span>
      </a>
      <a href="${accountHref}" class="icon-btn" title="${accountTitle}">
        <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      </a>
    </div>
  </header>
  <nav class="nav" id="main-nav">
    <a href="${base}index.html" class="${active==='inicio'?'active':''}">Início</a>
    <a href="${pages}tenis.html" class="${active==='tenis'?'active':''}">Tênis</a>
    <a href="${pages}bolas.html" class="${active==='bolas'?'active':''}">Bolas</a>
    <a href="${pages}acessorios.html" class="${active==='acessorios'?'active':''}">Acessórios</a>
    <a href="${pages}camisetas.html" class="${active==='camisetas'?'active':''}">Camisetas</a>
    <a href="${pages}lancamentos.html" class="${active==='lancamentos'?'active':''}">Lançamentos</a>
    <a href="${pages}contato.html" class="${active==='contato'?'active':''}">Contato</a>
  </nav>`;
}

function buildFooter() {
  const pages = location.pathname.includes("/pages/") ? "" : "pages/";
  const base = location.pathname.includes("/pages/") ? "../" : "";
  return `
  <footer class="footer">
    <div class="footer-grid">
      <div>
        <div class="footer-brand"><span>VELFORCE</span> EMPIRE</div>
        <p style="font-size:13px;color:#aaa;line-height:1.5;margin:10px 0 14px">Artigos esportivos com alma de realeza. Performance e estilo para quem treina como campeão.</p>
        <div class="social">
          <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg></a>
          <a href="#" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/></svg></a>
          <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z"/></svg></a>
        </div>
      </div>
      <div>
        <h4>Loja</h4>
        <a href="${pages}tenis.html">Tênis</a>
        <a href="${pages}bolas.html">Bolas</a>
        <a href="${pages}acessorios.html">Acessórios</a>
        <a href="${pages}camisetas.html">Camisetas</a>
        <a href="${pages}lancamentos.html">Lançamentos</a>
      </div>
      <div>
        <h4>Institucional</h4>
        <a href="${pages}sobre.html">Sobre nós</a>
        <a href="${pages}contato.html">Contato</a>
        <a href="${pages}faq.html">FAQ / Ajuda</a>
        <a href="${pages}conta.html">Minha conta</a>
        <a href="${pages}pedidos.html">Meus pedidos</a>
      </div>
      <div>
        <h4>Atendimento</h4>
        <p>Seg–Sex · 9h às 18h</p>
        <p>WhatsApp: (11) 99999-0000</p>
        <p>contato@velforce.empire</p>
        <p style="margin-top:8px">Pix · Cartão · Boleto</p>
        <p>Entrega para todo o Brasil</p>
      </div>
    </div>
    <div class="footer-bottom">
      © 2026 Velforce Empire — CNPJ 12.345.678/0001-90 · Todos os direitos reservados
      <span style="margin-left:12px;opacity:.7">| Política de Privacidade · Termos de Uso</span>
    </div>
  </footer>
  <a href="https://wa.me/5511999990000?text=Olá!%20Vim%20pelo%20site%20Velforce" class="wa-float" target="_blank" rel="noopener" title="WhatsApp">
    <svg viewBox="0 0 24 24" width="28" height="28" fill="#fff"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.68 7.38c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.39 1 2.56.12.17 1.76 2.67 4.25 3.73 2.05.88 2.47.7 2.92.66.45-.04 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.45-.28-.24-.11-1.45-.72-1.67-.8-.22-.08-.39-.12-.56.12-.17.25-.64.8-.78.96-.14.17-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.11-.56-1.35-.76-1.84-.2-.48-.4-.42-.56-.43-.14 0-.31-.01-.48-.01z"/></svg>
  </a>
  <div class="cookie-bar" id="cookie-bar">
    <p>Usamos cookies para melhorar sua experiência. Ao continuar, você concorda com nossa política.</p>
    <button class="btn-gold" id="cookie-ok">Aceitar</button>
  </div>`;
}

function initPage(activeNav) {
  const shell = document.getElementById("shell");
  if (shell) {
    shell.insertAdjacentHTML("afterbegin", buildHeader(activeNav));
    document.body.insertAdjacentHTML("beforeend", buildFooter());
  }
  updateBadges();
  bindProductActions();
  // Mobile menu
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }
  // Cookies
  if (!localStorage.getItem("vf_cookies")) {
    const bar = document.getElementById("cookie-bar");
    if (bar) bar.classList.add("show");
    document.getElementById("cookie-ok")?.addEventListener("click", () => {
      localStorage.setItem("vf_cookies", "1");
      bar.classList.remove("show");
    });
  }
}

