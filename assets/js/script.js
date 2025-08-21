// Aguarda o HTML ser completamente carregado para então executar o código
document.addEventListener('DOMContentLoaded', () => {

    // ===== SELEÇÃO DE ELEMENTOS DO HTML =====
    // Formulário do Bolo
    const formBolo = document.querySelector('#monte-bolo');
    
    // Botões de adicionar Doces
    const addDoceButtons = document.querySelectorAll('.doce-item .btn');

    // Elementos do Carrinho
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotalPriceEl = document.querySelector('#total-price');
    const clearCartButton = document.querySelector('.btn-text');
    const checkoutButton = document.querySelector('.btn-whatsapp');

    // ===== ESTADO DO APLICATIVO (MEMÓRIA) =====
    let cart = []; // Nosso carrinho de compras, começa vazio
    let itemId = 0; // Um contador para dar um ID único a cada item

    // ===== PREÇOS (CENTRALIZADOS PARA FÁCIL MANUTENÇÃO) =====
    const PRECOS = {
        MASSA: 30.00,
        RECHEIO: 20.00,
        TAMANHO_P: 50.00,
        TAMANHO_M: 80.00,
        TAMANHO_G: 110.00,
        BRIGADEIRO_CENTO: 120.00,
        BEIJINHO_CENTO: 120.00
    };

    // ===== FUNÇÕES PRINCIPAIS =====

    // 1. Função para renderizar/desenhar o carrinho na tela
    function renderCart() {
        // Limpa o conteúdo atual do carrinho
        cartItemsContainer.innerHTML = '';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="cart-empty">Seu carrinho está vazio.</p>';
        } else {
            cart.forEach(item => {
                const itemEl = document.createElement('div');
                itemEl.classList.add('cart-item');
                itemEl.innerHTML = `
                    <div class="cart-item-info">
                        <strong>${item.name}</strong>
                        <span>${item.details}</span>
                    </div>
                    <div class="cart-item-price">
                        <span>R$ ${item.price.toFixed(2)}</span>
                        <button class="remove-btn" data-id="${item.id}">&times;</button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }
        updateTotalPrice();
        
        // Adiciona o evento de clique aos novos botões de remover
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idToRemove = parseInt(e.target.getAttribute('data-id'));
                removeItemFromCart(idToRemove);
            });
        });
    }

    // 2. Função para atualizar o preço total
    function updateTotalPrice() {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        cartTotalPriceEl.textContent = `R$ ${total.toFixed(2)}`;
    }

    // 3. Função para adicionar um item ao carrinho
    function addItemToCart(item) {
        cart.push({ ...item, id: itemId++ });
        renderCart();
    }
    
    // 4. Função para remover um item do carrinho
    function removeItemFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        renderCart();
    }

    // ===== EVENT LISTENERS (OUVINTES DE AÇÕES) =====

    // Evento para o formulário do bolo
// A CONDIÇÃO DE SEGURANÇA: Só execute este código SE o formBolo existir nesta página
if (formBolo) {
    formBolo.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página

        const massa = formBolo.querySelector('input[name="massa"]:checked');
        const recheio = formBolo.querySelector('input[name="recheio"]:checked');
        const tamanho = formBolo.querySelector('input[name="tamanho"]:checked');

        if (!massa || !recheio || !tamanho) {
            alert('Por favor, selecione todas as opções para o bolo.');
            return;
        }

        let boloPrice = PRECOS.MASSA + PRECOS.RECHEIO;
        if (tamanho.value.includes('P')) boloPrice += PRECOS.TAMANHO_P;
        if (tamanho.value.includes('M')) boloPrice += PRECOS.TAMANHO_M;
        if (tamanho.value.includes('G')) boloPrice += PRECOS.TAMANHO_G;

        const bolo = {
            name: 'Bolo Personalizado',
            details: `${massa.value}, ${recheio.value}, ${tamanho.value}`,
            price: boloPrice
        };
        
        addItemToCart(bolo);
        formBolo.reset(); // Limpa as seleções do formulário
    });
}
    
    // Eventos para os botões de adicionar doces
    addDoceButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const button = e.target;
        const doce = {
            name: button.getAttribute('data-name'),
            details: button.getAttribute('data-details'),
            price: parseFloat(button.getAttribute('data-price')) // Converte o texto em número
        };

        addItemToCart(doce);
    });
});
    
    // Evento para limpar o carrinho
    clearCartButton.addEventListener('click', () => {
        cart = [];
        renderCart();
    });

    // Evento para finalizar o pedido (será implementado na próxima etapa)
    checkoutButton.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Seu carrinho está vazio!');
            return;
        }
        // Lógica do WhatsApp virá aqui
        alert('Próxima etapa: Enviar para o WhatsApp!');
    });


    // ===== INICIALIZAÇÃO =====
    renderCart(); // Desenha o carrinho pela primeira vez

    // ===== LÓGICA DO MENU MOBILE =====
const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
const navList = document.querySelector('.nav-list');

mobileMenuIcon.addEventListener('click', () => {
    navList.classList.toggle('active');
    mobileMenuIcon.classList.toggle('toggle');
});
});