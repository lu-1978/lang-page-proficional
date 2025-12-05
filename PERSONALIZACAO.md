# 🎨 Guia de Personalização - Digital Blog

## Como Personalizar Seu Blog

### 1. Mudar Cores

Todas as cores estão definidas em variáveis CSS no arquivo `assets/css/style.css`. Para mudar as cores, edite a seção `:root`:

```css
:root {
    --primary-color: #00d4ff;      /* Cor principal (ciano) */
    --primary-dark: #0099cc;       /* Cor principal escura */
    --secondary-color: #764ba2;    /* Cor secundária (roxo) */
    --text-dark: #1a1a1a;          /* Texto escuro */
    --text-light: #666666;         /* Texto claro */
    --bg-light: #f8f9fa;           /* Fundo claro */
    --bg-white: #ffffff;           /* Fundo branco */
    --border-color: #e0e0e0;       /* Cor das bordas */
}
```

**Exemplo:** Para mudar a cor primária para verde:
```css
--primary-color: #00ff88;
--primary-dark: #00cc6a;
```

---

### 2. Modificar a Logo

A logo é um SVG localizado em `index.html`. Para customizá-la:

#### Localizar a Logo:
```html
<svg class="logo-svg" viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
    <g id="tech-symbol">
        <!-- Elementos do circuito aqui -->
    </g>
    <text>Digital Blog</text>
</svg>
```

#### Alterar o Texto:
```html
<tspan>Seu</tspan><tspan fill="#00d4ff">Nome</tspan>
```

#### Mudar Cores da Logo:
```html
<circle cx="30" cy="30" r="8" fill="#00d4ff"/>  <!-- Cor de preenchimento -->
```

#### Usar Imagem em vez de SVG:
```html
<img src="assets/images/logo.png" alt="Logo" class="logo-img">
```

E adicione CSS:
```css
.logo-img {
    height: 60px;
    width: auto;
}
```

---

### 3. Adicionar Novos Posts

Localize a seção `.posts-grid` em `index.html` e copie um card existente:

```html
<article class="post-card">
    <div class="post-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
    <div class="post-content">
        <span class="post-category">Sua Categoria</span>
        <h3>Título do Post</h3>
        <p>Descrição breve do post...</p>
        <div class="post-meta">
            <span class="date">Data aqui</span>
            <a href="article.html" class="read-more">Ler Mais →</a>
        </div>
    </div>
</article>
```

#### Gradientes Populares para Posts:
```css
/* Roxo-Rosa */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Rosa-Vermelho */
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);

/* Azul Ciano */
background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);

/* Verde */
background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);

/* Laranja-Amarelo */
background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);

/* Rosa Claro */
background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
```

---

### 4. Modificar Categorias

Localize a seção `.categories-grid` em `index.html`:

```html
<div class="category-card">
    <div class="category-icon">🤖</div>
    <h3>Nome da Categoria</h3>
    <p>X artigos</p>
</div>
```

#### Emojis Recomendados:
- Inteligência Artificial: 🤖
- Programação: 💻
- Segurança: 🔒
- Cloud: ☁️
- Mobile: 📱
- DevOps: 🚀
- Web: 🌐
- Design: 🎨
- Tutorial: 📚
- Notícia: 📰

---

### 5. Alterar Conteúdo do Header

#### Logo e Tagline:
```html
<div class="logo">
    <svg><!-- seu logo aqui --></svg>
    <span class="tagline">Seu tagline aqui</span>
</div>
```

#### Links de Navegação:
```html
<ul class="nav-links">
    <li><a href="#home">Home</a></li>
    <li><a href="#sobre">Sobre</a></li>
    <li><a href="#blog">Blog</a></li>
    <li><a href="#contato">Contato</a></li>
</ul>
```

---

### 6. Customizar Footer

Edite a seção `.footer` em `index.html`:

```html
<div class="footer-section">
    <h4>Seu Título</h4>
    <p>Seu conteúdo aqui</p>
</div>
```

---

### 7. Mudar Fontes

A fonte padrão é 'Segoe UI'. Para mudar, edite em `style.css`:

```css
body {
    font-family: 'Sua Nova Fonte', Arial, sans-serif;
}
```

#### Fontes Recomendadas:
- Inter
- Roboto
- Open Sans
- Poppins
- Montserrat

Para usar do Google Fonts, adicione em `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

E use em CSS:
```css
body {
    font-family: 'Poppins', sans-serif;
}
```

---

### 8. Personalizar Hero Section

Edite a section `.hero` em `index.html`:

```html
<section class="hero">
    <div class="hero-content">
        <h1>Seu Título</h1>
        <p>Sua Descrição</p>
        <button class="cta-btn">Seu CTA</button>
    </div>
</section>
```

E o CSS em `style.css`:
```css
.hero {
    background: linear-gradient(135deg, #sua-cor 0%, #outra-cor 100%);
    padding: 120px 20px;
}
```

---

### 9. Adicionar Imagens

1. Coloque suas imagens em `assets/images/`
2. Use no HTML:
```html
<img src="assets/images/sua-imagem.jpg" alt="Descrição">
```

---

### 10. Alterar Textos e Conteúdo

Os textos principais estão em:
- `index.html` - Página inicial
- `article.html` - Exemplo de página de artigo
- `README.md` - Documentação

Basta fazer busca e substituir (Ctrl+H no VS Code) para alterar textos globalmente.

---

## 📱 Responsividade

As quebras de responsividade estão em:
- **768px**: Tablets
- **480px**: Smartphones

Você pode ajustar em `style.css`:

```css
@media (max-width: 768px) {
    /* Estilos para tablet */
}

@media (max-width: 480px) {
    /* Estilos para mobile */
}
```

---

## 🔧 Dicas de Performance

1. **Otimize imagens**: Use ferramentas como TinyPNG
2. **Minifique CSS/JS**: Use ferramentas online
3. **Lazy loading**: Adicione `loading="lazy"` em imagens
4. **Cache**: Configure cache no servidor

---

## 🚀 Próximos Passos

1. Adicionar mais posts
2. Criar página "Sobre"
3. Integrar formulário de contato real
4. Adicionar sistema de comentários
5. Implementar busca
6. Adicionar dark mode
7. Integrar com backend

---

## 📞 Suporte

Para mais ajuda, consulte:
- `README.md` - Documentação principal
- `index.html` - Estrutura HTML
- `assets/css/style.css` - Estilos CSS
- `assets/js/script.js` - Funcionalidades JavaScript

---

**Última atualização:** Dezembro 2025
