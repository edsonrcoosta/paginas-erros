// script.js - JavaScript comum para todas as páginas de erro

// Criar chuva de código binário
function createBinaryRain() {
    const binaryRain = document.getElementById('binaryRain');
    const digits = ['0', '1'];
    
    // Limpar qualquer conteúdo existente
    binaryRain.innerHTML = '';
    
    for (let i = 0; i < 40; i++) {
        const digit = document.createElement('div');
        digit.className = 'binary-digit';
        digit.textContent = digits[Math.floor(Math.random() * digits.length)];
        digit.style.left = Math.random() * 100 + 'vw';
        digit.style.animationDuration = (Math.random() * 10 + 5) + 's';
        digit.style.animationDelay = (Math.random() * 5) + 's';
        digit.style.opacity = Math.random() * 0.5 + 0.1;
        binaryRain.appendChild(digit);
    }
}

// Efeito de digitação para o título
function typeWriterEffect() {
    const title = document.querySelector('.error-title');
    if (!title) return;
    
    const originalText = title.textContent;
    title.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            title.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Iniciar efeito de digitação após um breve delay
    setTimeout(typeWriter, 500);
}

// Aplicar cores específicas baseadas na classe do body
function applyColorScheme() {
    const bodyClass = document.body.className;
    const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
    
    // Atualizar elementos com a cor primária
    const elementsToUpdate = document.querySelectorAll('.binary-digit, .cyber-grid, .cyber-circle, .scan-line');
    
    elementsToUpdate.forEach(element => {
        if (element.classList.contains('binary-digit')) {
            element.style.color = `rgba(${hexToRgb(primaryColor)}, 0.3)`;
        }
    });
}

// Converter hex para rgb
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
        `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
        : '59, 130, 246'; // Fallback para azul
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    createBinaryRain();
    typeWriterEffect();
    applyColorScheme();
    
    // Adicionar event listeners aos botões
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function() {
            // Efeito de clique
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Simular ação baseada no texto do botão
            const buttonText = this.textContent.trim();
            if (buttonText.includes('Login') || buttonText.includes('Tentar')) {
                simulateLoading();
            } else if (buttonText.includes('Home') || buttonText.includes('Inicial')) {
                // Redirecionar para página inicial (simulado)
                setTimeout(() => {
                    alert('Redirecionando para a página inicial...');
                }, 500);
            }
        });
    });
});

// Simular carregamento
function simulateLoading() {
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    if (!progressFill || !progressText) return;
    
    let progress = parseInt(progressFill.style.width) || 0;
    const interval = setInterval(() => {
        progress += 5;
        progressFill.style.width = progress + '%';
        progressText.textContent = `Processando... ${progress}%`;
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                progressText.textContent = 'Processo concluído!';
                // Simular sucesso após conclusão
                setTimeout(() => {
                    alert('Ação concluída com sucesso!');
                    // Resetar progresso
                    progressFill.style.width = '0%';
                    progressText.textContent = 'Iniciando... 0%';
                }, 500);
            }, 500);
        }
    }, 200);
}