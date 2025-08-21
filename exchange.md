# 📂 Exchange.md — Área de Trabalho com Gemini

Este arquivo serve como **ponte de comunicação** entre você e a IA (Gemini, ChatGPT, etc).  
Use-o para organizar os trechos de código e prompts antes de enviar.  
Assim você mantém tudo documentado e fácil de copiar/colar.

---

## ✅ Como usar
1. Escolha a fase em que está trabalhando.  
2. Leia o *Prompt Modelo*.  
3. Cole os arquivos solicitados no bloco de código indicado.  
4. Copie tudo e envie para o Gemini.  
5. Aplique as alterações sugeridas no VS Code e teste.  
6. Marque como concluído ou arquive a seção.

---

# 🚀 Fase 1 — Estrutura Base
### Prompt Modelo:
Analise meu **index.html** e **style.css**.  
Quero garantir que a estrutura base do site está correta, sem erros de sintaxe, e já responsiva no mobile.  
Se necessário, me dê o código corrigido e explique as mudanças.

### Código — index.html
```html
[<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confeitaria Rocha & Silva - Bolos Artesanais</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

    <!-- ========= CABEÇALHO E NAVEGAÇÃO VEM AQUI ========= -->
    <header>
        <nav class="container">
            <a href="index.html" class="logo">
                <img src="assets/images/logo.png" alt="Logo da Confeitaria Rocha & Silva">
            </a>

            <ul class="nav-list">
                <li><a href="index.html">Home</a></li>
                <li><a href="cardapio.html">Cardápio/Pedidos</a></li>
                <li><a href="sobre.html">Sobre Nós</a></li>
                <li><a href="contato.html">Contato</a></li>
            </ul>
            
            <div class="mobile-menu-icon">
    <div class="line1"></div>
    <div class="line2"></div>
    <div class="line3"></div>
            </div>

        </nav>
    </header>
    
    <!-- ========= CONTEÚDO PRINCIPAL DA PÁGINA VEM AQUI ========= -->
    <main>
        <!-- ========= HERO SECTION (PRIMEIRA IMPRESSÃO) ========= -->
<section class="hero">
    <div class="hero__content container">
        <h1>Bolos artesanais para momentos especiais</h1>
        <p>Feitos com carinho, um ingrediente de cada vez.</p>
        <a href="cardapio.html" class="btn">Monte seu Bolo Agora</a>
    </div>
</section>

<!-- ========= PRODUCTS SECTION (O QUE OFERECEMOS) ========= -->
<section class="products-section container">
    <h2>Nossos Produtos</h2>
    <div class="products-grid">
        <div class="product-card">
            <img src="assets/images/placeholder-bolo.jpg" alt="Foto de um bolo personalizado" class="placeholder">
            <h3>Bolos Personalizados</h3>
            <p>Monte o bolo dos seus sonhos, do seu jeito. Massa, recheio e tamanho perfeitos para a sua comemoração.</p>
            <a href="cardapio.html" class="btn">Ver Opções</a>
        </div>
        <div class="product-card">
            <img src="assets/images/placeholder-doce.jpg" alt="Foto de docinhos de festa" class="placeholder">
            <h3>Doces para Festas</h3>
            <p>Docinhos por cento para completar sua celebração. Sabores que marcam a memória.</p>
            <a href="cardapio.html#doces" class="btn">Ver Opções</a>
        </div>
    </div>
</section>

<!-- ========= ABOUT SECTION (QUEM SOMOS) ========= -->
<section class="about-section">
    <div class="about-grid container">
        <div class="about-image">
            <img src="assets/images/placeholder-confeiteira.jpg" alt="Foto da confeiteira" class="placeholder">
        </div>
        <div class="about-text">
            <h2>Nossa História</h2>
            <p>Somos uma confeitaria artesanal focada em bolos e doces feitos sob encomenda, com ingredientes selecionados e muito carinho. Conte com a gente para tornar o seu momento ainda mais especial.</p>
            <a href="sobre.html" class="btn">Conheça Mais</a>
        </div>
    </div>
</section>

    </main>
    
    <!-- ========= RODAPÉ VEM AQUI ========= -->
    <footer>
        <div class="container">
            <p>&copy; 2025 Confeitaria Rocha & Silva. Todos os direitos reservados.</p>
            <!-- Adicionaremos links para redes sociais aqui mais tarde -->
        </div>
    </footer>
    
    <!-- ========= LINK PARA O NOSSO JAVASCRIPT ========= -->
    <script src="assets/js/script.js"></script>
</body>
</html>]
```

### Código — style.css
```css
[/* ===== GOOGLE FONTS ===== */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&family=Playfair+Display:wght@700&display=swap');

/* ===== CSS VARIABLES (NOSSAS REGRAS DE DESIGN) ===== */
:root {
  --font-title: 'Playfair Display', serif;
  --font-body: 'Montserrat', sans-serif;
  
  --color-background: #FAF6F0; /* Creme */
  --color-text: #4F2B24;       /* Marrom */
  --color-primary: #E5338A;    /* Rosa-choque */
  --color-white: #FFFFFF;

  --container-width: 90%;
  --container-width-max: 1200px;
}

/* ===== RESET GLOBAL (PARA GARANTIR CONSISTÊNCIA) ===== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-body);
  background-color: var(--color-background);
  color: var(--color-text);
  font-size: 16px;
}

h1, h2, h3 {
  font-family: var(--font-title);
  color: var(--color-text);
  margin-bottom: 1rem;
}

p {
  line-height: 1.6;
  margin-bottom: 1rem;
}

a {
  color: var(--color-primary);
  text-decoration: none;
  transition: opacity 0.3s;
}

a:hover {
  opacity: 0.8;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* ===== CLASSES UTILITÁRIAS (NOSSAS FERRAMENTAS) ===== */
.container {
  width: var(--container-width);
  max-width: var(--container-width-max);
  margin: 0 auto;
  padding: 4rem 0; /* Espaçamento vertical entre seções */
}

.btn {
  display: inline-block;
  padding: 12px 24px;
  background-color: var(--color-primary);
  color: var(--color-white);
  font-family: var(--font-body);
  font-weight: 700;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  text-align: center;
  transition: background-color 0.3s;
}

.btn:hover {
  background-color: #d12a7a; /* Um tom de rosa um pouco mais escuro */
  color: var(--color-white);
  opacity: 1;
}

/* ===== ESTILOS DO HEADER E NAVEGAÇÃO ===== */
header {
    background-color: var(--color-white);
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    position: sticky;
    top: 0;
    z-index: 100;
}

header nav.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
}

.logo img {
    max-height: 50px;
}

.nav-list {
    display: flex;
    gap: 2rem;
    list-style: none;
}

.nav-list a {
    font-weight: 500;
    color: var(--color-text);
}

/* ===== ESTILOS DA PÁGINA INICIAL (INDEX.HTML) ===== */

/* --- Hero Section --- */
.hero {
    background-image: url('https://via.placeholder.com/1500x800.png/FAF6F0/4F2B24?text=Foto+Incrível+do+Bolo');
    background-size: cover;
    background-position: center;
    color: var(--color-white);
    text-align: center;
    padding: 8rem 0;
}

.hero__content h1 {
    color: var(--color-white);
    font-size: 3rem;
    margin-bottom: 0.5rem;
}

.hero__content p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
}

/* --- Products Section --- */
.products-section {
    text-align: center;
}

.products-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    margin-top: 2rem;
}

.product-card {
    background-color: var(--color-white);
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.product-card img {
    margin-bottom: 1.5rem;
    border-radius: 4px;
}

/* --- About Section --- */
.about-section {
    background-color: #F4ECE1; /* Um tom de creme um pouco mais escuro */
}

.about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
}

/* ===== ESTILOS DE RESPONSIVIDADE (MOBILE) ===== */
/* Esta regra será aplicada em telas com 768px de largura ou menos */

/* ===== ESTILOS DE RESPONSIVIDADE (MOBILE) ===== */

.mobile-menu-icon {
    display: none; /* Esconde o ícone em telas grandes por padrão */
    cursor: pointer;
}

.mobile-menu-icon div {
    width: 32px;
    height: 2px;
    background: var(--color-text);
    margin: 8px;
    transition: 0.3s;
}

/* Esta regra será aplicada em telas com 768px de largura ou menos */
@media (max-width: 768px) {
    /* --- Ajustes Gerais --- */
    h1 {
        font-size: 2.5rem; /* Diminui um pouco o título principal */
    }

    h2 {
        font-size: 2rem; /* Diminui um pouco os títulos de seção */
    }

    /* --- Menu Mobile Funcional --- */

.nav-list {
    /* Por padrão no mobile, a lista some completamente */
    display: none; 
    flex-direction: column; /* Prepara para quando for aparecer */
    gap: 0; /* Remove o gap horizontal */
    position: absolute;
    top: 8vh;
    right: 0;
    width: 50vw;
    height: 92vh;
    background: var(--color-white);
    align-items: center;
    justify-content: space-around;
    transform: translateX(100%);
    transition: transform 0.3s ease-in;
}

.nav-list.active {
    /* Quando ativa, ela vira flex e aparece */
    display: flex;
    transform: translateX(0);
}

    .mobile-menu-icon {
        display: block; /* Faz o ícone aparecer SOMENTE no mobile */
    }

    /* --- Animação do X no ícone --- */
    .mobile-menu-icon.toggle .line1 {
        transform: rotate(-45deg) translate(-8px, 8px);
    }
    .mobile-menu-icon.toggle .line2 {
        opacity: 0;
    }
    .mobile-menu-icon.toggle .line3 {
        transform: rotate(45deg) translate(-5px, -7px);
    }

    /* --- Products Section Mobile --- */
    .products-grid {
        grid-template-columns: 1fr; /* Muda o grid de 2 colunas para apenas 1 */
    }

    /* --- About Section Mobile --- */
    .about-grid {
        grid-template-columns: 1fr; /* Também muda o grid para 1 coluna */
        gap: 1.5rem; /* Diminui o espaçamento entre a foto e o texto */
    }
}

/* ===== ESTILOS DA PÁGINA DE CARDÁPIO (cardapio.html) ===== */

.cardapio-container {
    display: grid;
    grid-template-columns: 2fr 1fr; /* 2 partes para produtos, 1 para o carrinho */
    gap: 2rem;
    align-items: start; /* Alinha os itens no topo de suas colunas */
}

.config-section {
    background-color: var(--color-white);
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    margin-bottom: 2rem;
}

.option-group {
    margin-bottom: 1.5rem;
}

.option-group h3 {
    font-size: 1.2rem;
    border-bottom: 1px solid #eee;
    padding-bottom: 0.5rem;
    margin-bottom: 1rem;
}

.option-group label {
    display: block;
    margin-bottom: 0.75rem;
    cursor: pointer;
}

.doce-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
    border-bottom: 1px solid #eee;
}

.doce-item:last-child {
    border-bottom: none;
}

.doce-price {
    font-weight: 700;
}

.btn-small {
    padding: 8px 16px;
    font-size: 0.9rem;
}

/* --- Estilos do Carrinho --- */
.cart {
    background-color: var(--color-white);
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    position: sticky;
    top: 100px; /* Gruda 100px abaixo do topo (espaço para o header) */
}

.cart-empty {
    text-align: center;
    padding: 2rem 0;
    color: #999;
}

.cart-total {
    display: flex;
    justify-content: space-between;
    font-size: 1.2rem;
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 2px solid #eee;
}

.btn-whatsapp {
    width: 100%;
    margin-top: 1rem;
}

.btn-text {
    width: 100%;
    margin-top: 0.5rem;
    background: none;
    border: none;
    color: var(--color-primary);
    cursor: pointer;
    text-decoration: underline;
}

/* ===== RESPONSIVIDADE DO CARDÁPIO ===== */
@media (max-width: 992px) { /* Um ponto de quebra um pouco maior para o layout do cardápio */
    .cardapio-container {
        grid-template-columns: 1fr; /* Coluna única */
    }

    .cart {
        position: relative; /* Remove o 'sticky' em telas menores */
        top: 0;
    }
}

/* --- Estilos dos Itens no Carrinho --- */
.cart-item {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #eee;
}

.cart-item:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
}

.cart-item-info {
    display: flex;
    flex-direction: column;
}

.cart-item-info span {
    font-size: 0.9rem;
    color: #777;
}

.cart-item-price {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.remove-btn {
    background: none;
    border: none;
    color: var(--color-primary);
    font-size: 1.5rem;
    cursor: pointer;
}

]
```

---

# 🚀 Fase 2 — Menu e Navegação
### Prompt Modelo:
Analise meu **index.html** e **style.css**.  
Quero garantir que o **menu mobile (hambúrguer)** está funcionando corretamente:  
- Animação de abrir/fechar  
- Fechamento ao clicar em um link  
- Responsividade fluida

Me dê o código atualizado e explique a lógica.

### Código — index.html
```html
[<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confeitaria Rocha & Silva - Bolos Artesanais</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

    <!-- ========= CABEÇALHO E NAVEGAÇÃO VEM AQUI ========= -->
    <header>
        <nav class="container">
            <!-- MUDANÇA: Adicionado aria-label para acessibilidade do link do logo -->
            <a href="index.html" class="logo" aria-label="Página Inicial - Confeitaria Rocha & Silva">
                <img src="assets/images/logo.png" alt="Logo da Confeitaria Rocha & Silva">
            </a>

            <ul class="nav-list">
                <li><a href="index.html">Home</a></li>
                <li><a href="cardapio.html">Cardápio/Pedidos</a></li>
                <li><a href="sobre.html">Sobre Nós</a></li>
                <li><a href="contato.html">Contato</a></li>
            </ul>
            
            <!-- MUDANÇA: A div foi trocada por um <button> para acessibilidade -->
            <button class="mobile-menu-icon" aria-label="Abrir menu" aria-expanded="false">
                <div class="line1"></div>
                <div class="line2"></div>
                <div class="line3"></div>
            </button>

        </nav>
    </header>
    
    <!-- ========= CONTEÚDO PRINCIPAL DA PÁGINA VEM AQUI ========= -->
    <main>
        <!-- O restante do seu HTML continua exatamente o mesmo -->
        <!-- ========= HERO SECTION (PRIMEIRA IMPRESSÃO) ========= -->
        <section class="hero">
            <div class="hero__content container">
                <h1>Bolos artesanais para momentos especiais</h1>
                <p>Feitos com carinho, um ingrediente de cada vez.</p>
                <a href="cardapio.html" class="btn">Monte seu Bolo Agora</a>
            </div>
        </section>

        <!-- ========= PRODUCTS SECTION (O QUE OFERECEMOS) ========= -->
        <section class="products-section container">
            <h2>Nossos Produtos</h2>
            <div class="products-grid">
                <div class="product-card">
                    <img src="assets/images/placeholder-bolo.jpg" alt="Foto de um bolo personalizado" class="placeholder">
                    <h3>Bolos Personalizados</h3>
                    <p>Monte o bolo dos seus sonhos, do seu jeito. Massa, recheio e tamanho perfeitos para a sua comemoração.</p>
                    <a href="cardapio.html" class="btn">Ver Opções</a>
                </div>
                <div class="product-card">
                    <img src="assets/images/placeholder-doce.jpg" alt="Foto de docinhos de festa" class="placeholder">
                    <h3>Doces para Festas</h3>
                    <p>Docinhos por cento para completar sua celebração. Sabores que marcam a memória.</p>
                    <a href="cardapio.html#doces" class="btn">Ver Opções</a>
                </div>
            </div>
        </section>

        <!-- ========= ABOUT SECTION (QUEM SOMOS) ========= -->
        <section class="about-section">
            <div class="about-grid container">
                <div class="about-image">
                    <img src="assets/images/placeholder-confeiteira.jpg" alt="Foto da confeiteira" class="placeholder">
                </div>
                <div class="about-text">
                    <h2>Nossa História</h2>
                    <p>Somos uma confeitaria artesanal focada em bolos e doces feitos sob encomenda, com ingredientes selecionados e muito carinho. Conte com a gente para tornar o seu momento ainda mais especial.</p>
                    <a href="sobre.html" class="btn">Conheça Mais</a>
                </div>
            </div>
        </section>
    </main>
    
    <!-- ========= RODAPÉ VEM AQUI ========= -->
    <footer>
        <div class="container">
            <p>&copy; 2025 Confeitaria Rocha & Silva. Todos os direitos reservados.</p>
        </div>
    </footer>
    
    <!-- ========= LINK PARA O NOSSO JAVASCRIPT ========= -->
    <script src="assets/js/script.js"></script>
</body>
</html>]
```

### Código — style.css
```css
[/* ===== GOOGLE FONTS ===== */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&family=Playfair+Display:wght@700&display=swap');

/* ===== CSS VARIABLES (NOSSAS REGRAS DE DESIGN) ===== */
:root {
  --font-title: 'Playfair Display', serif;
  --font-body: 'Montserrat', sans-serif;
  
  --color-background: #FAF6F0; /* Creme */
  --color-text: #4F2B24;       /* Marrom */
  --color-primary: #E5338A;    /* Rosa-choque */
  --color-white: #FFFFFF;

  --container-width: 90%;
  --container-width-max: 1200px;
  
  /* MUDANÇA: Adicionada uma variável para a altura do header, para reutilização */
  --header-height: 80px;
}

/* ===== RESET GLOBAL (PARA GARANTIR CONSISTÊNCIA) ===== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-body);
  background-color: var(--color-background);
  color: var(--color-text);
  font-size: 16px;
}

/* ... (o restante do seu CSS base, que está ótimo, continua igual) ... */
h1, h2, h3 { font-family: var(--font-title); color: var(--color-text); margin-bottom: 1rem; }
p { line-height: 1.6; margin-bottom: 1rem; }
a { color: var(--color-primary); text-decoration: none; transition: opacity 0.3s; }
a:hover { opacity: 0.8; }
img { max-width: 100%; height: auto; display: block; }
.container { width: var(--container-width); max-width: var(--container-width-max); margin: 0 auto; padding: 4rem 0; }
.btn { display: inline-block; padding: 12px 24px; background-color: var(--color-primary); color: var(--color-white); font-family: var(--font-body); font-weight: 700; border-radius: 8px; border: none; cursor: pointer; text-align: center; transition: background-color 0.3s; }
.btn:hover { background-color: #d12a7a; color: var(--color-white); opacity: 1; }

/* ===== ESTILOS DO HEADER E NAVEGAÇÃO ===== */
header {
    background-color: var(--color-white);
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    position: sticky;
    top: 0;
    z-index: 100;
    height: var(--header-height); /* MUDANÇA: Altura fixa para o header */
}

header nav.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0; /* MUDANÇA: Removemos o padding vertical para controlar a altura com 'height' */
    height: 100%;
}

.logo img {
    max-height: 50px;
}

.nav-list {
    display: flex;
    gap: 2rem;
    list-style: none;
}

.nav-list a {
    font-weight: 500;
    color: var(--color-text);
}

/* ... (as seções hero, products e about continuam iguais) ... */
.hero { background-image: url('https://via.placeholder.com/1500x800.png/FAF6F0/4F2B24?text=Foto+Incrível+do+Bolo'); background-size: cover; background-position: center; color: var(--color-white); text-align: center; padding: 8rem 0; }
.hero__content h1 { color: var(--color-white); font-size: 3rem; margin-bottom: 0.5rem; }
.hero__content p { font-size: 1.2rem; margin-bottom: 2rem; }
.products-section { text-align: center; }
.products-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 2rem; }
.product-card { background-color: var(--color-white); padding: 2rem; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
.product-card img { margin-bottom: 1.5rem; border-radius: 4px; }
.about-section { background-color: #F4ECE1; }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; }


/* ===== ESTILOS DE RESPONSIVIDADE (MOBILE) ===== */

.mobile-menu-icon {
    display: none; /* Esconde o ícone em telas grandes por padrão */
    cursor: pointer;
    /* MUDANÇA: Resetamos estilos de botão para que ele pareça uma div */
    background: transparent;
    border: none;
    padding: 0;
}

.mobile-menu-icon div {
    width: 32px;
    height: 2px;
    background: var(--color-text);
    margin: 8px;
    transition: 0.3s;
}

/* Esta regra será aplicada em telas com 768px de largura ou menos */
@media (max-width: 768px) {
    /* --- Ajustes Gerais --- */
    h1 { font-size: 2.5rem; }
    h2 { font-size: 2rem; }

    /* --- Menu Mobile Funcional --- */
    .nav-list {
        /* MUDANÇA: Posição 'fixed' para cobrir a tela toda e não rolar com o fundo */
        position: fixed; 
        top: var(--header-height); /* Começa exatamente abaixo do header */
        right: 0;
        width: 70vw; /* Um pouco mais largo para melhor toque */
        height: calc(100vh - var(--header-height)); /* Ocupa o resto da altura da tela */
        background: var(--color-white);
        
        flex-direction: column;
        /* MUDANÇA: Alinhamento ao topo para melhor UX */
        align-items: center;
        justify-content: flex-start;
        padding-top: 2rem;
        gap: 2rem;

        transform: translateX(100%);
        transition: transform 0.3s ease-in;
        
        /* MUDANÇA: Sombra para destacar o menu do conteúdo */
        box-shadow: -5px 0px 15px rgba(0,0,0,0.1);
    }

    .nav-list.active {
        transform: translateX(0);
    }

    .mobile-menu-icon {
        display: block; /* Faz o ícone aparecer SOMENTE no mobile */
    }

    /* --- Animação do X no ícone (seu código já estava perfeito) --- */
    .mobile-menu-icon.toggle .line1 { transform: rotate(-45deg) translate(-8px, 8px); }
    .mobile-menu-icon.toggle .line2 { opacity: 0; }
    .mobile-menu-icon.toggle .line3 { transform: rotate(45deg) translate(-5px, -7px); }

    /* --- Seções da Página Mobile (seu código já estava perfeito) --- */
    .products-grid { grid-template-columns: 1fr; }
    .about-grid { grid-template-columns: 1fr; gap: 1.5rem; }
}

/* ... (Os estilos de cardápio, que não estão na index, continuam aqui por enquanto) ... */
/* ... (Seu código CSS do cardápio está aqui) ... */]
```

---

# 🚀 Fase 3 — Página Cardápio (Orçamentos)
### Prompt Modelo:
Analise meu **cardapio.html**, **style.css** e **script.js**.  
Quero garantir que o **sistema de orçamento** está funcionando:  
- Adicionar/Remover itens  
- Cálculo automático do total  
- Limpar carrinho  
- Preparar integração com WhatsApp

Me dê o código atualizado e explique a lógica.

### Código — cardapio.html
```html
[COLE O cardapio.html AQUI]
```

### Código — style.css
```css
[COLE O style.css AQUI]
```

### Código — script.js
```javascript
[COLE O script.js AQUI]
```

---

# 🚀 Fase 4 — Página Sobre
### Prompt Modelo:
Analise meu **sobre.html** e **style.css**.  
Quero que esta página apresente a história da confeitaria com um design atrativo e responsivo.  
Sugira melhorias de UX e UI se necessário.

### Código — sobre.html
```html
[COLE O sobre.html AQUI]
```

### Código — style.css
```css
[COLE O style.css AQUI]
```

---

# 🚀 Fase 5 — Página Contato
### Prompt Modelo:
Analise meu **contato.html** e **style.css**.  
Quero adicionar um formulário de contato simples e um botão de **WhatsApp direto**.  
Certifique-se de que o design seja responsivo e acessível.

### Código — contato.html
```html
[COLE O contato.html AQUI]
```

### Código — style.css
```css
[COLE O style.css AQUI]
```

---

# 🚀 Fase 6 — Integração WhatsApp
### Prompt Modelo:
Analise meu **script.js** e garanta que a função de **enviar pedido via WhatsApp** funciona.  
Ela deve:  
- Ler os itens do carrinho  
- Montar a mensagem  
- Abrir no WhatsApp Web/App com o número da confeitaria

### Código — script.js
```javascript
[COLE O script.js AQUI]
```

---

# 🚀 Fase 7 — Revisão Final e Deploy
### Prompt Modelo:
Analise todos os arquivos (**HTML, CSS, JS**).  
Garanta que:  
- O site está limpo, sem erros de console  
- Responsivo no mobile-first  
- UI consistente em todas as páginas  
- Preparado para deploy no **Netlify**

Me dê ajustes finais e boas práticas recomendadas.

### Código — index.html
```html
[COLE O index.html AQUI]
```

### Código — sobre.html
```html
[COLE O sobre.html AQUI]
```

### Código — contato.html
```html
[COLE O contato.html AQUI]
```

### Código — cardapio.html
```html
[COLE O cardapio.html AQUI]
```

### Código — style.css
```css
[COLE O style.css AQUI]
```

### Código — script.js
```javascript
[COLE O script.js AQUI]
```

---

✅ Dica final: sempre copie apenas a seção que você está trabalhando e cole no Gemini.  
Assim você mantém o fluxo leve e organizado.

