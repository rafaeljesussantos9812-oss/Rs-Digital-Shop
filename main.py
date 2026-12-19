from pathlib import Path
import zipfile, textwrap

base = Path("/mnt/data/rs-digital-shop-corrigida")
base.mkdir(exist_ok=True)

html = r'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="RS Digital Shop: produtos digitais para sua rotina e seus projetos.">
  <title>RS Digital Shop</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="header">
    <a class="logo" href="#inicio" aria-label="RS Digital Shop - início">
      <span class="logo-mark">RS</span>
      <span class="logo-name"><strong>RS DIGITAL</strong><small>SHOP</small></span>
    </a>

    <button class="mobile-menu" type="button" onclick="toggleMenu()" aria-label="Abrir menu">☰</button>

    <nav class="nav" id="main-nav">
      <a href="#inicio" onclick="closeMenu()">Início</a>
      <a href="#categorias" onclick="closeMenu()">Categorias</a>
      <a href="#produtos" onclick="closeMenu()">Produtos</a>
      <a href="#sobre" onclick="closeMenu()">Sobre</a>
    </nav>

    <div class="header-actions">
      <button class="icon-button" type="button" onclick="toggleFavorites()" aria-label="Abrir favoritos">♡</button>
      <button class="icon-button cart-button" type="button" onclick="toggleCart()" aria-label="Abrir carrinho">Carrinho <span id="cart-count">0</span></button>
      <button class="login-button" type="button" onclick="openAccount()">Minha conta</button>
    </div>
  </header>

  <main>
    <section class="hero" id="inicio">
      <div class="hero-content">
        <span class="eyebrow">RECURSOS DIGITAIS • IDEIAS EXTRAORDINÁRIAS</span>
        <h1>Seu próximo projeto começa <span>aqui.</span></h1>
        <p>Templates, planners e materiais digitais para organizar ideias e criar com mais praticidade.</p>
        <div class="hero-actions">
          <a class="primary-button" href="#produtos">Explorar produtos</a>
          <a class="secondary-button" href="#sobre">Conhecer a loja</a>
        </div>
        <p class="hero-note"><span>◆</span> Produtos digitais selecionados para sua rotina.</p>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="art-glow"></div>
        <div class="art-card">
          <span class="art-label">RS DIGITAL SHOP</span>
          <strong>IDEIAS<br>QUE<br>VENDEM.</strong>
          <i class="art-line"></i>
          <small>CRIATIVIDADE EM MOVIMENTO</small>
        </div>
        <span class="art-decoration">RS</span>
      </div>
    </section>

    <section class="benefits">
      <div><span>✦</span><p><strong>Produtos digitais</strong><small>Praticidade no acesso</small></p></div>
      <div><span>◇</span><p><strong>Compra simples</strong><small>Confira seu pedido</small></p></div>
      <div><span>✓</span><p><strong>Atendimento</strong><small>Fale com nossa equipe</small></p></div>
    </section>

    <section class="section categories-section" id="categorias">
      <div class="section-heading">
        <div><span class="eyebrow">ENCONTRE O QUE PRECISA</span><h2>Explore categorias</h2></div>
        <p>Escolha uma coleção para começar.</p>
      </div>
      <div class="categories-grid">
        <button class="category-card" type="button" onclick="filterProducts('social')"><span>01</span><h3>Social Media</h3><small>Conteúdo e redes sociais</small></button>
        <button class="category-card" type="button" onclick="filterProducts('design')"><span>02</span><h3>Design</h3><small>Identidade e templates</small></button>
        <button class="category-card" type="button" onclick="filterProducts('planner')"><span>03</span><h3>Planners</h3><small>Organização e planejamento</small></button>
        <button class="category-card" type="button" onclick="filterProducts('todos')"><span>04</span><h3>Ver tudo</h3><small>Todos os produtos</small></button>
      </div>
    </section>

    <section class="section products-section" id="produtos">
      <div class="section-heading">
        <div><span class="eyebrow">NOSSA VITRINE</span><h2>Produtos em destaque</h2></div>
        <span class="collection-label">COLEÇÃO DIGITAL</span>
      </div>
      <div class="product-toolbar">
        <input id="product-search" type="search" placeholder="Buscar produto..." aria-label="Buscar produto">
        <select id="product-filter" aria-label="Filtrar produtos">
          <option value="todos">Todas as categorias</option>
          <option value="social">Social Media</option>
          <option value="design">Design</option>
          <option value="planner">Planners</option>
        </select>
      </div>
      <div class="products-grid" id="products-grid"></div>
    </section>

    <section class="offer-banner">
      <div><span class="eyebrow">UM NOVO COMEÇO</span><h2>Transforme suas ideias em projetos.</h2><p>Encontre materiais digitais para apoiar sua criatividade e organização.</p><a class="primary-button" href="#produtos">Ver catálogo</a></div>
      <span class="offer-symbol" aria-hidden="true">RS</span>
    </section>

    <section class="section about-section" id="sobre">
      <div><span class="eyebrow">SOBRE A LOJA</span><h2>Digital, prática e feita para criar.</h2></div>
      <p>A RS Digital Shop reúne recursos digitais para quem busca praticidade no planejamento, na criação de conteúdo e no desenvolvimento de projetos. Confira as informações de cada produto antes de finalizar seu pedido.</p>
    </section>
  </main>

  <footer class="footer">
    <div class="footer-brand">
      <a class="logo" href="#inicio"><span class="logo-mark">RS</span><span class="logo-name"><strong>RS DIGITAL</strong><small>SHOP</small></span></a>
      <p>Recursos digitais para suas ideias saírem do papel.</p>
    </div>
    <div class="footer-links"><strong>NAVEGAÇÃO</strong><a href="#inicio">Início</a><a href="#produtos">Produtos</a><a href="#sobre">Sobre</a></div>
    <div class="footer-links"><strong>ATENDIMENTO</strong><a href="#" onclick="openWhatsApp(event)">WhatsApp</a><a href="#" onclick="toggleFavorites(); return false;">Favoritos</a></div>
    <div class="footer-bottom"><span>© <span id="current-year"></span> RS Digital Shop</span><span>Todos os direitos reservados.</span></div>
  </footer>

  <div class="overlay" id="overlay" onclick="toggleCart(false)"></div>
  <aside class="cart-panel" id="cart-panel" aria-label="Carrinho de compras" aria-hidden="true">
    <div class="cart-header"><h2>Meu carrinho</h2><button type="button" onclick="toggleCart(false)" aria-label="Fechar carrinho">×</button></div>
    <div class="cart-items" id="cart-items"></div>
    <div class="cart-summary"><div class="cart-total"><span>Total</span><strong id="cart-total">R$ 0,00</strong></div><button class="primary-button checkout-button" type="button" onclick="checkout()">Continuar para Pix</button></div>
  </aside>

  <section class="modal" id="favorites-modal" role="dialog" aria-modal="true" aria-labelledby="favorites-title">
    <div class="modal-content"><button class="modal-close" type="button" onclick="closeModal('favorites-modal')" aria-label="Fechar">×</button><span class="eyebrow">SUA LISTA</span><h2 id="favorites-title">Produtos favoritos</h2><div id="favorites-list"></div></div>
  </section>

  <section class="modal" id="account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title">
    <div class="modal-content"><button class="modal-close" type="button" onclick="closeModal('account-modal')" aria-label="Fechar">×</button><span class="eyebrow">ÁREA DO CLIENTE</span><h2 id="account-title">Criar minha conta</h2>
      <form id="account-form">
        <label for="customer-name">Nome completo</label><input id="customer-name" name="name" autocomplete="name" required maxlength="80" placeholder="Seu nome">
        <label for="customer-email">E-mail</label><input id="customer-email" name="email" type="email" autocomplete="email" required maxlength="120" placeholder="seuemail@exemplo.com">
        <button class="primary-button" type="submit">Continuar</button>
      </form>
      <p class="form-note">Esta é uma área demonstrativa. O cadastro ainda não cria uma conta segura nem armazena senha. Para vender de verdade, será necessário conectar um backend.</p>
    </div>
  </section>

  <section class="modal" id="pix-modal" role="dialog" aria-modal="true" aria-labelledby="pix-title">
    <div class="modal-content pix-content">
      <button class="modal-close" type="button" onclick="closePix()" aria-label="Fechar">×</button>
      <div class="payment-orbit"><div class="payment-core">PIX</div><span class="orbit-dot"></span></div>
      <span class="eyebrow">FINALIZAÇÃO DO PEDIDO</span>
      <h2 id="pix-title">Pagamento via Pix</h2>
      <p>Valor do pedido</p><strong class="pix-total" id="pix-total">R$ 0,00</strong>
      <div class="pix-key"><span>Chave Pix (telefone)</span><strong id="pix-key-display">+5561995017354</strong><button class="primary-button" type="button" onclick="copyPix()">Copiar chave Pix</button></div>
      <p class="payment-note">Abra o aplicativo do seu banco, escolha Pix, selecione transferência por chave e confira o nome do destinatário e o valor antes de confirmar.</p>
      <div class="payment-status"><span class="status-pulse"></span><span>Pedido aguardando confirmação do pagamento</span></div>
      <button class="secondary-button full-button" type="button" onclick="closePix()">Voltar à loja</button>
      <p class="form-note">Esta tela não confirma o pagamento automaticamente. O pedido só deve ser marcado como pago depois de conferir o recebimento no aplicativo/conta do responsável.</p>
    </div>
  </section>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>
</body>
</html>
'''

css = r'''@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap');
:root{--red:#741c27;--red-dark:#421018;--red-light:#9b3441;--gold:#d5ad61;--gold-light:#f0d9a5;--white:#fff;--cream:#faf8f5;--text:#292323;--muted:#777171;--border:#eae5df;--shadow:0 15px 45px rgba(66,16,24,.09)}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{font-family:'DM Sans',sans-serif;background:var(--white);color:var(--text);overflow-x:hidden}
button,input,select{font:inherit}button,a{-webkit-tap-highlight-color:transparent}button{cursor:pointer}a{text-decoration:none;color:inherit}
.header{min-height:88px;padding:0 7%;display:flex;align-items:center;justify-content:space-between;gap:25px;background:rgba(255,255,255,.97);border-bottom:1px solid var(--border);position:sticky;top:0;z-index:100;backdrop-filter:blur(15px)}
.logo{display:flex;align-items:center;gap:10px}.logo-mark{width:46px;height:46px;display:grid;place-items:center;background:var(--red);color:var(--gold);font-family:Manrope,sans-serif;font-weight:800;border-radius:12px}
.logo-name{display:flex;flex-direction:column}.logo-name strong{font-family:Manrope,sans-serif;font-size:14px;letter-spacing:1.2px}.logo-name small{color:var(--gold);letter-spacing:4px;font-size:10px;font-weight:700}
.nav{display:flex;align-items:center;gap:30px}.nav a{color:var(--muted);font-size:13px;font-weight:600;transition:.25s}.nav a:hover{color:var(--red)}
.header-actions{display:flex;align-items:center;gap:10px}.icon-button{border:1px solid var(--border);background:#fff;border-radius:10px;min-width:42px;height:42px;font-size:18px;color:var(--red);transition:.25s}.icon-button:hover{background:var(--cream);transform:translateY(-2px)}
.cart-button{font-size:12px;padding:0 9px}.cart-button span{background:var(--gold);color:var(--red-dark);border-radius:50%;padding:3px 7px;font-weight:800}
.login-button{border:0;background:var(--red);color:#fff;padding:13px 17px;border-radius:8px;font-size:12px;font-weight:700}.login-button:hover,.primary-button:hover{background:var(--red-dark);transform:translateY(-2px)}
.mobile-menu{display:none;border:0;background:none;font-size:25px;color:var(--red)}
.hero{min-height:560px;background:radial-gradient(circle at 85% 30%,rgba(213,173,97,.16),transparent 30%),linear-gradient(115deg,#fff 40%,#faf5ef);padding:80px 10%;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:45px;overflow:hidden}
.hero-content{animation:slideUp .8s ease both}.eyebrow{display:inline-block;color:var(--gold);font-size:10px;font-weight:800;letter-spacing:2.5px;margin-bottom:17px}
.hero h1{font-family:Manrope,sans-serif;font-size:clamp(38px,5vw,64px);line-height:1.13;letter-spacing:-2px;color:var(--red-dark)}.hero h1 span{color:var(--gold)}
.hero-content>p{color:var(--muted);line-height:1.9;max-width:460px;margin:22px 0 28px;font-size:14px}.hero-actions{display:flex;gap:12px;flex-wrap:wrap}
.primary-button,.secondary-button{display:inline-flex;justify-content:center;align-items:center;padding:14px 22px;border-radius:8px;font-size:12px;font-weight:700;transition:.25s;border:0}
.primary-button{background:var(--red);color:#fff}.secondary-button{border:1px solid var(--border);color:var(--red);background:#fff}.secondary-button:hover{border-color:var(--gold);transform:translateY(-2px)}
.hero-note{margin-top:28px!important;font-size:11px!important}.hero-note span{color:var(--gold);margin-right:7px}
.hero-art{min-height:360px;position:relative;display:grid;place-items:center;animation:fadeIn 1s ease both}.art-glow{position:absolute;width:300px;height:300px;background:var(--gold);opacity:.16;border-radius:50%;filter:blur(55px)}
.art-card{width:260px;height:335px;background:linear-gradient(145deg,#861f2c,#390d15);border:1px solid rgba(213,173,97,.5);border-radius:18px;box-shadow:0 30px 70px rgba(66,16,24,.25);position:relative;z-index:1;padding:32px 27px;display:flex;flex-direction:column;justify-content:center;transform:rotate(-5deg);transition:.5s}.art-card:hover{transform:rotate(0) scale(1.03)}
.art-label{color:var(--gold);letter-spacing:3px;font-size:9px;margin-bottom:27px}.art-card strong{color:#fff;font-family:Manrope,sans-serif;font-size:38px;line-height:1.05;letter-spacing:-2px}.art-line{width:60px;height:3px;background:var(--gold);margin:23px 0}.art-card small{color:var(--gold-light);letter-spacing:2px;font-size:9px}.art-decoration{position:absolute;right:0;bottom:0;font:800 110px Manrope;color:rgba(116,28,39,.06)}
.benefits{padding:25px 9%;display:grid;grid-template-columns:repeat(3,1fr);border-block:1px solid var(--border)}.benefits>div{display:flex;justify-content:center;align-items:center;gap:13px}.benefits>div>span{color:var(--gold);font-size:25px}.benefits p{display:flex;flex-direction:column;gap:4px}.benefits strong{font-size:12px}.benefits small{color:var(--muted);font-size:10px}
.section{padding:85px 9%}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:30px}.section-heading .eyebrow{margin-bottom:9px}.section-heading h2,.about-section h2,.offer-banner h2{font-family:Manrope,sans-serif;font-size:clamp(26px,3vw,37px);line-height:1.2;color:var(--red-dark);letter-spacing:-1px}.section-heading>p{color:var(--muted);font-size:12px}.collection-label{font-size:10px;letter-spacing:2px;color:var(--gold);font-weight:800}
.categories-section{background:var(--cream)}.categories-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.category-card{text-align:left;padding:25px 20px;min-height:155px;background:#fff;border:1px solid var(--border);border-radius:12px;transition:.3s}.category-card:hover{border-color:var(--gold);transform:translateY(-5px);box-shadow:var(--shadow)}.category-card span{color:var(--gold);font-size:10px;font-weight:800}.category-card h3{color:var(--red);font:700 16px Manrope,sans-serif;margin:22px 0 7px}.category-card small{color:var(--muted);font-size:10px}
.product-toolbar{display:flex;gap:12px;margin-bottom:25px}.product-toolbar input,.product-toolbar select{padding:13px 15px;border:1px solid var(--border);border-radius:8px;outline:0;background:#fff;color:var(--text)}.product-toolbar input{flex:1}.product-toolbar input:focus,.product-toolbar select:focus{border-color:var(--gold)}
.products-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.product-card{background:#fff;border:1px solid var(--border);border-radius:13px;overflow:hidden;transition:.3s;animation:fadeIn .4s ease both}.product-card:hover{transform:translateY(-5px);box-shadow:var(--shadow)}
.product-image{height:190px;background:linear-gradient(135deg,#f6eee6,#ead8bd);display:grid;place-items:center;position:relative;overflow:hidden}.product-image span{color:var(--red);font:800 52px Manrope,sans-serif;opacity:.75}
.product-info{padding:20px}.product-category{color:var(--gold);font-size:9px;letter-spacing:1.5px;font-weight:800;text-transform:uppercase}.product-info h3{color:var(--red-dark);font:700 15px Manrope,sans-serif;margin:9px 0}.product-description{color:var(--muted);font-size:11px;line-height:1.7;min-height:38px}.product-price{font-size:19px;font-weight:800;color:var(--red);margin:15px 0}.product-actions{display:flex;align-items:center;gap:9px}.add-button{flex:1;background:var(--red);color:#fff;border:0;border-radius:7px;padding:12px;font-size:10px;font-weight:700}.add-button:hover{background:var(--red-dark)}.favorite-button{width:42px;height:42px;border:1px solid var(--border);border-radius:7px;background:#fff;color:var(--red);font-size:20px}.favorite-button.is-favorite{background:#fff4f3;color:#b21e35;border-color:#e9b8be}
.offer-banner{margin:10px 9% 70px;padding:55px 7%;border-radius:16px;background:linear-gradient(120deg,#421018,#851f2d);display:flex;align-items:center;justify-content:space-between;gap:20px;overflow:hidden}.offer-banner .eyebrow{color:var(--gold-light)}.offer-banner h2{color:#fff;margin-bottom:13px}.offer-banner p{color:rgba(255,255,255,.72);font-size:12px;line-height:1.7;max-width:390px;margin-bottom:22px}.offer-banner .primary-button{background:var(--gold);color:var(--red-dark)}.offer-symbol{font:800 clamp(90px,17vw,210px) Manrope;color:rgba(255,255,255,.08)}
.about-section{background:var(--cream);display:grid;grid-template-columns:1fr 1fr;gap:55px;align-items:center}.about-section>div .eyebrow{margin-bottom:12px}.about-section>p{color:var(--muted);line-height:2;font-size:13px}
.footer{background:#270a0f;color:#fff;padding:55px 9% 22px;display:grid;grid-template-columns:2fr 1fr 1fr;gap:35px}.footer .logo-name strong{color:#fff}.footer-brand>p{color:rgba(255,255,255,.55);font-size:11px;margin-top:17px}.footer-links{display:flex;flex-direction:column;gap:12px;font-size:11px}.footer-links strong{color:var(--gold);margin-bottom:4px}.footer-links a{color:rgba(255,255,255,.65)}.footer-links a:hover{color:#fff}.footer-bottom{grid-column:1/-1;border-top:1px solid rgba(255,255,255,.13);padding-top:20px;margin-top:15px;display:flex;justify-content:space-between;color:rgba(255,255,255,.45);font-size:10px}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:200;opacity:0;visibility:hidden;transition:.3s}.overlay.active{opacity:1;visibility:visible}
.cart-panel{position:fixed;top:0;right:-450px;width:min(420px,100%);height:100vh;background:#fff;z-index:201;padding:24px;display:flex;flex-direction:column;transition:.35s ease}.cart-panel.active{right:0}.cart-header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:18px}.cart-header h2{font:700 22px Manrope,sans-serif;color:var(--red-dark)}.cart-header button,.modal-close{border:0;background:none;font-size:27px;color:var(--red)}.cart-items{flex:1;overflow-y:auto;padding:17px 0}.cart-item{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid var(--border)}.cart-item h4{font-size:12px;margin-bottom:6px}.cart-item p{color:var(--red);font-weight:700;font-size:12px}.cart-item small{color:var(--muted);font-size:10px}.quantity-controls{display:flex;gap:6px;margin-top:8px}.quantity-controls button,.remove-button{border:1px solid var(--border);background:#fff;border-radius:5px;padding:4px 8px}.cart-summary{border-top:1px solid var(--border);padding-top:18px}.cart-total{display:flex;justify-content:space-between;margin-bottom:17px}.cart-total strong{color:var(--red)}.checkout-button{width:100%}
.modal{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.58);display:none;align-items:center;justify-content:center;padding:18px}.modal.active{display:flex;animation:fadeIn .2s ease}.modal-content{width:min(450px,100%);background:#fff;border-radius:16px;padding:30px;position:relative;max-height:90vh;overflow-y:auto;box-shadow:var(--shadow);animation:modalIn .35s ease}.modal-content h2{font:700 24px Manrope,sans-serif;color:var(--red-dark);margin-bottom:18px}.modal-close{position:absolute;top:9px;right:15px}.modal-content form{display:flex;flex-direction:column;gap:10px}.modal-content label{font-size:11px;font-weight:700}.modal-content input{border:1px solid var(--border);border-radius:7px;padding:12px;outline:0}.modal-content input:focus{border-color:var(--gold)}.modal-content form button{margin-top:8px}.form-note{color:var(--muted);font-size:10px;line-height:1.65;margin-top:15px}
.favorite-item{padding:12px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12px}.favorite-item button{border:0;background:none;color:var(--red);font-weight:700}.empty-message{padding:22px 5px;color:var(--muted);font-size:12px;text-align:center}
.pix-content{text-align:center}.pix-content>p{color:var(--muted);font-size:12px}.pix-total{display:block;font-size:29px;color:var(--red);margin:8px 0 20px}.payment-orbit{width:92px;height:92px;border:1px solid rgba(213,173,97,.6);border-radius:50%;margin:0 auto 20px;display:grid;place-items:center;position:relative;animation:orbitPulse 2s ease-in-out infinite}.payment-core{width:65px;height:65px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,var(--red),var(--red-dark));color:var(--gold-light);font:800 18px Manrope,sans-serif;box-shadow:0 0 25px rgba(116,28,39,.22)}.orbit-dot{position:absolute;width:10px;height:10px;background:var(--gold);border-radius:50%;top:2px;left:13px;animation:orbitSpin 3s linear infinite;transform-origin:33px 44px}
.pix-key{background:var(--cream);padding:17px;border-radius:10px;display:flex;flex-direction:column;align-items:center;gap:11px;margin:17px 0}.pix-key span{font-size:10px;color:var(--muted)}.pix-key strong{color:var(--red);font-size:15px;letter-spacing:.4px}.payment-note{line-height:1.7;margin:12px 0}.payment-status{display:flex;justify-content:center;align-items:center;gap:8px;color:var(--muted);font-size:10px;margin:17px 0}.status-pulse{width:8px;height:8px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 0 rgba(213,173,97,.7);animation:statusPulse 1.6s infinite}.full-button{width:100%}
.toast{position:fixed;bottom:22px;left:50%;transform:translate(-50%,25px);opacity:0;visibility:hidden;background:var(--red-dark);color:#fff;padding:13px 20px;border-radius:8px;z-index:500;font-size:11px;transition:.25s;max-width:90%;text-align:center}.toast.show{opacity:1;visibility:visible;transform:translate(-50%,0)}
@keyframes slideUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes modalIn{from{opacity:0;transform:translateY(15px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes orbitPulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(213,173,97,.12)}50%{transform:scale(1.06);box-shadow:0 0 0 10px rgba(213,173,97,0)}}@keyframes orbitSpin{to{transform:rotate(360deg)}}@keyframes statusPulse{70%{box-shadow:0 0 0 7px rgba(213,173,97,0)}100%{box-shadow:0 0 0 0 rgba(213,173,97,0)}}
@media(max-width:1000px){.header{padding:0 4%}.nav{gap:14px}.hero{padding:65px 6%}.section{padding:70px 6%}.categories-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:780px){.header{min-height:74px}.mobile-menu{display:block;order:3}.nav{display:none;position:absolute;top:74px;left:0;right:0;background:#fff;padding:22px 6%;flex-direction:column;align-items:flex-start;box-shadow:var(--shadow)}.nav.open{display:flex}.login-button{display:none}.hero{grid-template-columns:1fr;text-align:center;padding:55px 7%}.hero-content>p{margin-left:auto;margin-right:auto}.hero-actions{justify-content:center}.hero-art{min-height:320px}.benefits{padding:22px 4%;gap:12px}.benefits>div{justify-content:flex-start}.products-grid{grid-template-columns:repeat(2,1fr)}.about-section{grid-template-columns:1fr;gap:20px}.footer{padding:45px 6% 20px}}
@media(max-width:550px){.header{padding:0 3%;gap:6px}.logo-mark{width:38px;height:38px}.logo-name strong{font-size:10px}.header-actions{gap:5px}.icon-button{min-width:34px;height:36px;font-size:15px}.cart-button{font-size:10px;padding:0 5px}.hero h1{font-size:39px}.hero-art{min-height:290px}.art-card{width:225px;height:295px}.benefits{grid-template-columns:1fr;padding:22px 12%;gap:15px}.section{padding:55px 6%}.section-heading{align-items:flex-start;flex-direction:column}.categories-grid,.products-grid{grid-template-columns:1fr}.category-card{min-height:130px}.product-toolbar{flex-direction:column}.offer-banner{margin:0 5% 50px;padding:35px 7%}.offer-symbol{display:none}.footer{grid-template-columns:1fr 1fr;gap:28px 18px}.footer-brand{grid-column:1/-1}.footer-bottom{flex-direction:column;gap:10px}.modal-content{padding:27px 20px}}
'''

js = r'''"use strict";

/* CONFIGURAÇÕES DA LOJA */
const PIX_KEY = "+5561995017354";
const WHATSAPP_NUMBER = "5561995017354";

/* CATÁLOGO DE DEMONSTRAÇÃO: substitua nomes, descrições e preços pelos seus produtos. */
const products = [
  {id:1,name:"Pack Social Media",category:"social",description:"Materiais criativos para suas redes sociais.",price:29.90,symbol:"SM"},
  {id:2,name:"Calendário de Conteúdo",category:"social",description:"Organize suas publicações e estratégias.",price:19.90,symbol:"CC"},
  {id:3,name:"Kit Identidade Visual",category:"design",description:"Recursos para criar uma identidade visual.",price:39.90,symbol:"IV"},
  {id:4,name:"Planner Social Media",category:"planner",description:"Planeje tarefas, conteúdos e projetos.",price:24.90,symbol:"PL"},
  {id:5,name:"Pack de Legendas",category:"social",description:"Ideias de legendas para suas publicações.",price:14.90,symbol:"LG"},
  {id:6,name:"Kit Social Media Pro",category:"social",description:"Um conjunto de recursos para criação digital.",price:59.90,symbol:"PRO"},
  {id:7,name:"Kit Templates Premium",category:"design",description:"Templates editáveis para seus projetos.",price:34.90,symbol:"TP"},
  {id:8,name:"Planner Financeiro",category:"planner",description:"Organize suas metas e seu planejamento financeiro.",price:22.90,symbol:"PF"},
  {id:9,name:"Pack de Stories",category:"social",description:"Modelos criativos para stories.",price:18.90,symbol:"ST"}
];

function loadStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(fallback) && !Array.isArray(value) ? fallback : (value ?? fallback);
  } catch (error) {
    console.warn("Não foi possível ler o armazenamento local:", error);
    return fallback;
  }
}
function saveStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch (error) { showToast("O navegador não permitiu salvar esta informação."); }
}
function money(value) {
  return Number(value).toLocaleString("pt-BR", {style:"currency",currency:"BRL"});
}
function getProduct(id) { return products.find(product => product.id === Number(id)); }

let cart = loadStorage("rs-cart", []);
let favorites = loadStorage("rs-favorites", []);
let currentFilter = "todos";
let toastTimeout = null;

function renderProducts(list = products) {
  const container = document.getElementById("products-grid");
  if (!container) return;
  if (!list.length) {
    container.innerHTML = '<p class="empty-message">Nenhum produto encontrado.</p>';
    return;
  }
  container.innerHTML = list.map(product => `
    <article class="product-card">
      <div class="product-image"><span>${product.symbol}</span></div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-price">${money(product.price)}</div>
        <div class="product-actions">
          <button class="add-button" type="button" onclick="addToCart(${product.id})">Adicionar ao carrinho</button>
          <button class="favorite-button ${favorites.includes(product.id) ? "is-favorite" : ""}" type="button" onclick="toggleFavorite(${product.id})" aria-label="Adicionar aos favoritos">${favorites.includes(product.id) ? "♥" : "♡"}</button>
        </div>
      </div>
    </article>`).join("");
}
function searchProducts() {
  const input = document.getElementById("product-search");
  const search = (input?.value || "").toLowerCase().trim();
  const filtered = products.filter(product => {
    const matchesText = product.name.toLowerCase().includes(search) || product.description.toLowerCase().includes(search);
    const matchesCategory = currentFilter === "todos" || product.category === currentFilter;
    return matchesText && matchesCategory;
  });
  renderProducts(filtered);
}
function filterProducts(category) {
  currentFilter = category;
  const select = document.getElementById("product-filter");
  if (select) select.value = category;
  searchProducts();
  document.getElementById("produtos")?.scrollIntoView({behavior:"smooth"});
}

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({id:product.id,quantity:1});
  saveStorage("rs-cart", cart);
  renderCart();
  showToast("Produto adicionado ao carrinho!");
}
function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === Number(id));
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== Number(id));
  saveStorage("rs-cart", cart);
  renderCart();
}
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));
  saveStorage("rs-cart", cart);
  renderCart();
  showToast("Produto removido.");
}
function getTotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}
function renderCart() {
  const container = document.getElementById("cart-items");
  const total = document.getElementById("cart-total");
  const count = document.getElementById("cart-count");
  cart = cart.filter(item => getProduct(item.id) && Number.isInteger(item.quantity) && item.quantity > 0);
  saveStorage("rs-cart", cart);
  if (container) {
    if (!cart.length) container.innerHTML = '<p class="empty-message">Seu carrinho está vazio.</p>';
    else container.innerHTML = cart.map(item => {
      const product = getProduct(item.id);
      return `<div class="cart-item"><div><h4>${product.name}</h4><p>${money(product.price * item.quantity)}</p><small>Quantidade: ${item.quantity}</small><div class="quantity-controls"><button type="button" onclick="changeQuantity(${item.id},-1)" aria-label="Diminuir">−</button><button type="button" onclick="changeQuantity(${item.id},1)" aria-label="Aumentar">+</button></div></div><button class="remove-button" type="button" onclick="removeFromCart(${item.id})">Remover</button></div>`;
    }).join("");
  }
  if (total) total.textContent = money(getTotal());
  if (count) count.textContent = cart.reduce((sum,item) => sum + item.quantity, 0);
}
function toggleCart(force) {
  const panel = document.getElementById("cart-panel");
  const overlay = document.getElementById("overlay");
  if (!panel || !overlay) return;
  const shouldOpen = typeof force === "boolean" ? force : !panel.classList.contains("active");
  panel.classList.toggle("active", shouldOpen);
  overlay.classList.toggle("active", shouldOpen);
  panel.setAttribute("aria-hidden", String(!shouldOpen));
}

function toggleFavorite(id) {
  id = Number(id);
  if (!getProduct(id)) return;
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
    showToast("Removido dos favoritos.");
  } else {
    favorites.push(id);
    showToast("Adicionado aos favoritos!");
  }
  saveStorage("rs-favorites", favorites);
  searchProducts();
  renderFavorites();
}
function renderFavorites() {
  const container = document.getElementById("favorites-list");
  if (!container) return;
  const favoriteProducts = products.filter(product => favorites.includes(product.id));
  if (!favoriteProducts.length) {
    container.innerHTML = '<p class="empty-message">Você ainda não tem produtos favoritos.</p>';
    return;
  }
  container.innerHTML = favoriteProducts.map(product => `
    <div class="favorite-item"><span>${product.name} • ${money(product.price)}</span>
    <button type="button" onclick="toggleFavorite(${product.id})">Remover</button></div>`).join("");
}
function toggleFavorites() {
  renderFavorites();
  openModal("favorites-modal");
}

function openModal(id) {
  document.getElementById(id)?.classList.add("active");
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove("active");
}
function openAccount() { openModal("account-modal"); }

function handleAccountSubmit(event) {
  event.preventDefault();
  const name = document.getElementById("customer-name")?.value.trim();
  const email = document.getElementById("customer-email")?.value.trim();
  if (!name || !email) {
    showToast("Preencha seu nome e e-mail.");
    return;
  }
  /* Demonstração local: não é autenticação nem cadastro seguro. */
  saveStorage("rs-customer-demo", {name, email});
  closeModal("account-modal");
  event.target.reset();
  showToast(`Olá, ${name}! Seus dados foram registrados nesta demonstração.`);
}

function checkout() {
  if (!cart.length) {
    showToast("Adicione produtos antes de continuar.");
    return;
  }
  const total = document.getElementById("pix-total");
  const key = document.getElementById("pix-key-display");
  if (!total || !key) {
    showToast("Não foi possível abrir o pagamento. Confira o HTML.");
    console.error("Elementos pix-total ou pix-key-display não encontrados.");
    return;
  }
  total.textContent = money(getTotal());
  key.textContent = PIX_KEY;
  toggleCart(false);
  openModal("pix-modal");
}
function closePix() { closeModal("pix-modal"); }
async function copyPix() {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(PIX_KEY);
    } else {
      const field = document.createElement("textarea");
      field.value = PIX_KEY;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Cópia indisponível");
    }
    showToast("Chave Pix copiada. Confira os dados no seu banco.");
  } catch (error) {
    showToast("Não foi possível copiar. Selecione a chave e copie manualmente.");
  }
}

function openWhatsApp(event) {
  if (event) event.preventDefault();
  const message = encodeURIComponent("Olá! Gostaria de saber mais sobre os produtos da RS Digital Shop.");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
}
function toggleMenu() { document.getElementById("main-nav")?.classList.toggle("open"); }
function closeMenu() { document.getElementById("main-nav")?.classList.remove("open"); }
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2800);
}

/* Disponibiliza as funções chamadas pelos onclick do HTML. */
Object.assign(window, {
  addToCart, changeQuantity, removeFromCart, toggleCart, toggleFavorite,
  toggleFavorites, filterProducts, openAccount, openWhatsApp, checkout,
  closePix, copyPix, openModal, closeModal, toggleMenu, closeMenu
});

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("product-search")?.addEventListener("input", searchProducts);
  document.getElementById("product-filter")?.addEventListener("change", event => filterProducts(event.target.value));
  document.getElementById("account-form")?.addEventListener("submit", handleAccountSubmit);
  document.getElementById("current-year").textContent = new Date().getFullYear();
  renderProducts();
  renderCart();
  renderFavorites();
});
'''

(base / "index.html").write_text(html, encoding="utf-8")
(base / "style.css").write_text(css, encoding="utf-8")
(base / "script.js").write_text(js, encoding="utf-8")

zip_path = Path("/mnt/data/RS-Digital-Shop-Codigos-Completos.zip")
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
    for name in ["index.html", "style.css", "script.js"]:
        z.write(base / name, arcname=name)

print("Arquivos criados:")
print(base / "index.html")
print(base / "style.css")
print(base / "script.js")
print(zip_path)
