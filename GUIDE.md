# 📘 GUIDE.md — Guia de Desenvolvimento do Projeto Confeitaria Rocha & Silva

Este guia é seu **manual de bordo** para construir e finalizar o site.  
Ele foi pensado para que você aprenda programação web na prática, evoluindo com cada etapa.

---

## 🛠 Estrutura dos Arquivos
- `README.md` → Apresentação pública do projeto (GitHub/Portfólio).  
- `GUIDE.md` → Guia de aprendizado e execução (você + tutoria).  
- `exchange.md` → Área de troca com IA (Gemini/ChatGPT) para colar código e prompts.  

---

## 🚀 Roadmap de Desenvolvimento

### Fase 1 — Estrutura Base
- Criar páginas HTML: `index.html`, `sobre.html`, `contato.html`, `cardapio.html`.  
- Criar pastas `assets/css`, `assets/js`, `assets/images`.  
- Configurar `style.css` e `script.js`.  
- Testar responsividade inicial (mobile-first).  
👉 **Use o exchange.md** para validar HTML + CSS.

### Fase 2 — Menu e Navegação
- Implementar menu desktop.  
- Criar menu mobile (hambúrguer) com animação abrir/fechar.  
- Fechar menu ao clicar em link.  
👉 Testar no celular e no DevTools (Chrome).

### Fase 3 — Página Cardápio (Orçamento)
- Estrutura: seleção de bolo (massa, recheio, tamanho).  
- Produtos adicionais (doces, bolo de pote).  
- Criar carrinho lateral com resumo do pedido.  
- Implementar adicionar/remover itens.  
👉 Usar o Gemini para revisar HTML + CSS + JS.

### Fase 4 — Página Sobre
- Adicionar história da confeitaria + foto.  
- Layout com grid responsivo.  
- Texto atrativo + botão “Conheça Mais”.

### Fase 5 — Página Contato
- Criar formulário simples (nome, e-mail, mensagem).  
- Botão de contato direto pelo WhatsApp.  
- Garantir acessibilidade básica (labels, inputs claros).

### Fase 6 — Integração WhatsApp
- Função em `script.js`:  
  - Ler itens do carrinho.  
  - Montar mensagem.  
  - Abrir no WhatsApp com número da confeitaria.  
👉 Testar em celular real.

### Fase 7 — Revisão Final e Deploy
- Verificar **responsividade completa**.  
- Revisar **acessibilidade** (alt em imagens, contraste).  
- Testar em navegadores diferentes.  
- Deploy no **Netlify**.  
👉 Atualizar README com link online.

---

## 📦 Caixa de Ferramentas de Prompts

### Correção de Estrutura
> Analise meu index.html e style.css. Quero garantir que não há erros de sintaxe e que o design está responsivo. Me dê ajustes e explique a lógica.

### Menu Mobile
> Analise meu index.html e style.css. Quero que o menu mobile (hambúrguer) abra/feche com animação e se feche ao clicar em um link. Atualize o código e explique.

### Cardápio / Orçamento
> Analise cardapio.html, style.css e script.js. Quero garantir que o carrinho funciona (adicionar, remover, calcular total, limpar). Me dê ajustes e explique.

### WhatsApp
> Analise meu script.js. Quero que a função de finalizar pedido monte a mensagem e abra o WhatsApp Web/App. Atualize e explique.

---

## ✅ Boas Práticas
- **Commits pequenos e claros** no GitHub (ex: `feat: adicionar menu mobile`).  
- Testar **sempre no navegador** após cada alteração.  
- Usar **mobile-first**: desenvolver pensando primeiro no celular.  
- Garantir que todas as imagens tenham `alt`.  
- Separar bem responsabilidades: HTML (estrutura), CSS (estilo), JS (funcionalidade).  

---

## 🔗 Fluxo Diário de Trabalho
1. Abra o **exchange.md**.  
2. Copie o prompt da fase que está trabalhando.  
3. Cole os arquivos correspondentes no bloco de código.  
4. Envie para o Gemini.  
5. Aplique ajustes no VS Code.  
6. Teste no navegador.  
7. Faça commit no GitHub.  
8. Marque a fase como concluída no GUIDE.  

---

💡 **Dica final**: não pule etapas. Esse projeto é sua vitrine de aprendizado.  
Ao seguir esse fluxo, você terá um site **profissional, responsivo e funcional**, pronto para mostrar ao mundo.  
