// script.js
// Adicionando interatividade básica para a Landing Page

document.addEventListener('DOMContentLoaded', () => {
    // 1. Efeito de scroll suave nos links de navegação
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove classe ativa de todos
            navLinks.forEach(l => l.classList.remove('active'));
            // Adiciona classe ativa no clicado
            this.classList.add('active');

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Interatividade nos cards de Recursos (Destacar ao passar o mouse ou clicar)
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Se for um card claro, ele ganha a borda de destaque
            if(card.classList.contains('card-light')) {
                featureCards.forEach(c => {
                    if(c.classList.contains('card-light')) {
                        c.classList.remove('active-card');
                    }
                });
                card.classList.add('active-card');
            }
        });
    });

    // 3. Efeito simples no Header ao fazer scroll
    const header = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(30, 59, 77, 0.95)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            header.style.padding = '15px 8%';
        } else {
            header.style.backgroundColor = 'transparent';
            header.style.boxShadow = 'none';
            header.style.padding = '24px 8%';
        }
    });
});
