// Mensagem de carinho ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌸 Bem-vinda ao meu cantinho de projetos! 🌸');
    
    // Adicionar um toque delicado nos cards pendentes
    const pendingCards = document.querySelectorAll('.project-card.pending');
    pendingCards.forEach(card => {
        const btn = card.querySelector('.btn-disabled');
        if (btn) {
            btn.addEventListener('click', () => {
                // Mensagem suave para projetos em andamento
                showSoftMessage('✨ Este projeto está sendo preparado com carinho. Em breve estará disponível! ✨');
            });
        }
    });
});

// Função para mensagens suaves (não intrusivas)
function showSoftMessage(message) {
    // Criar elemento temporário de mensagem
    const msgDiv = document.createElement('div');
    msgDiv.textContent = message;
    msgDiv.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #fff0f3;
        color: #c28a9e;
        padding: 12px 24px;
        border-radius: 50px;
        font-family: 'Quicksand', sans-serif;
        font-size: 0.85rem;
        font-weight: 500;
        box-shadow: 0 4px 15px rgba(232, 164, 184, 0.2);
        border: 1px solid #f3b7cb;
        z-index: 1000;
        animation: fadeInOut 2.5s ease forwards;
        pointer-events: none;
    `;
    
    // Adicionar animação
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateX(-50%) translateY(20px); }
            15% { opacity: 1; transform: translateX(-50%) translateY(0); }
            85% { opacity: 1; transform: translateX(-50%) translateY(0); }
            100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(msgDiv);
    
    // Remover após a animação
    setTimeout(() => {
        msgDiv.remove();
        style.remove();
    }, 2500);
}

// Efeito hover suave nos links (já está no CSS, mas adiciona um detalhe extra)
document.querySelectorAll('.project-card a.btn').forEach(link => {
    link.addEventListener('mouseenter', (e) => {
        const icon = link.querySelector('i');
        if (icon) {
            icon.style.transform = 'translateX(3px)';
            icon.style.transition = 'transform 0.2s ease';
        }
    });
    
    link.addEventListener('mouseleave', (e) => {
        const icon = link.querySelector('i');
        if (icon) {
            icon.style.transform = 'translateX(0)';
        }
    });
});

// Tornar os cards interativos com um clique suave (opcional)
document.querySelectorAll('.project-card:not(.pending)').forEach(card => {
    card.addEventListener('click', (e) => {
        // Evitar que o clique no botão dispare duas vezes
        if (e.target.closest('.btn')) return;
        
        const link = card.querySelector('.btn');
        if (link && link.getAttribute('href')) {
            // Pequeno feedback visual
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        }
    });
});