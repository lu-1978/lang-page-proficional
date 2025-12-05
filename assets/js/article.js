// ===========================
// Article Page JavaScript
// ===========================

// Mobile Menu Toggle (reusa do script.js)
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });

    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    });
}

// ===========================
// Comment Form Handler
// ===========================
const commentForm = document.querySelector('.comment-form');
if (commentForm) {
    commentForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const comment = this.querySelector('textarea').value;

        // Validation
        if (name.trim() === '' || email.trim() === '' || comment.trim() === '') {
            alert('Por favor, preencha todos os campos!');
            return;
        }

        // Show success message
        const button = this.querySelector('button');
        const originalText = button.textContent;
        button.textContent = '✓ Comentário enviado com sucesso!';
        button.style.backgroundColor = '#43e97b';

        // Reset form
        this.reset();

        // Restore button after 3 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.style.backgroundColor = '';
        }, 3000);
    });
}

// ===========================
// Newsletter Form Handler
// ===========================
const newsletterForm = document.querySelector('.article-cta .newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;

        if (email.trim() === '') {
            alert('Por favor, insira um email válido!');
            return;
        }

        const button = this.querySelector('button');
        const originalText = button.textContent;
        button.textContent = '✓ Inscrição realizada!';

        this.reset();

        setTimeout(() => {
            button.textContent = originalText;
        }, 3000);
    });
}

// ===========================
// Share Buttons Functionality
// ===========================
const shareButtons = document.querySelectorAll('.share-btn');
shareButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const title = 'Confira este artigo do Digital Blog';
        const url = window.location.href;
        const shareType = this.title;

        let shareUrl = '';

        switch (shareType) {
            case 'Facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                break;
            case 'Twitter':
                shareUrl = `https://twitter.com/intent/tweet?text=${title}&url=${url}`;
                break;
            case 'LinkedIn':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                break;
            case 'WhatsApp':
                shareUrl = `https://wa.me/?text=${title} ${url}`;
                break;
        }

        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    });
});

// ===========================
// Related Posts Click Handler
// ===========================
const relatedLinks = document.querySelectorAll('.related-item a');
relatedLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        // Por enquanto, redireciona para a página principal
        // Em um blog real, isso levaria para o post específico
        e.preventDefault();
        alert('Este é um link de exemplo. Em um blog real, este levaria para o artigo completo.');
    });
});

// ===========================
// Tag Click Handler
// ===========================
const tags = document.querySelectorAll('.tags-list a');
tags.forEach(tag => {
    tag.addEventListener('click', function (e) {
        e.preventDefault();
        const tagName = this.textContent;
        alert(`Filtrar por: ${tagName}`);
        // Em um blog real, isso filtraria posts por tag
    });
});

// ===========================
// Reading Progress Bar (Opcional)
// ===========================
window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = window.scrollY;
    const scrollPercent = (scrolled / windowHeight) * 100;

    // Aqui você poderia adicionar uma barra de progresso visual
    // const progressBar = document.querySelector('.progress-bar');
    // if (progressBar) {
    //     progressBar.style.width = scrollPercent + '%';
    // }
});

// ===========================
// Table of Contents (Opcional)
// ===========================
function generateTableOfContents() {
    const headings = document.querySelectorAll('.article-body h2, .article-body h3');
    if (headings.length === 0) return;

    let toc = '<div class="table-of-contents"><h3>Índice</h3><ul>';
    
    headings.forEach((heading, index) => {
        const id = `heading-${index}`;
        heading.id = id;
        
        const level = heading.tagName === 'H2' ? 0 : 1;
        const indent = level > 0 ? 'style="margin-left: 20px;"' : '';
        
        toc += `<li ${indent}><a href="#${id}">${heading.textContent}</a></li>`;
    });

    toc += '</ul></div>';
    
    // Inserir no sidebar se tiver espaço
    const sidebar = document.querySelector('.article-sidebar');
    if (sidebar && headings.length > 3) {
        sidebar.insertAdjacentHTML('afterbegin', toc);
    }
}

// Gerar índice ao carregar
document.addEventListener('DOMContentLoaded', generateTableOfContents);

// ===========================
// Smooth Scrolling
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// Console Message
// ===========================
console.log('%c📖 Você está lendo um artigo do Digital Blog!', 'font-size: 16px; color: #00d4ff; font-weight: bold;');
console.log('%cObrigado por visitar nosso blog de tecnologia! 🚀', 'font-size: 12px; color: #666;');
