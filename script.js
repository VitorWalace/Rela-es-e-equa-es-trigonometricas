// Variáveis globais
let canvas, ctx;
let pontuacao = 0;

// Inicialização quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    initCirculoTrigonometrico();
    initCalculadora();
    initNavegacao();
});

// Inicializar círculo trigonométrico
function initCirculoTrigonometrico() {
    canvas = document.getElementById('circuloCanvas');
    ctx = canvas.getContext('2d');
    
    const slider = document.getElementById('anguloSlider');
    const anguloValue = document.getElementById('anguloValue');
    
    // Event listeners
    slider.addEventListener('input', function() {
        const angulo = parseInt(this.value);
        anguloValue.textContent = angulo + '°';
        desenharCirculo(angulo);
        atualizarValores(angulo);
    });
    
    // Botões de ângulos predefinidos
    const angleButtons = document.querySelectorAll('.angle-btn');
    angleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const angulo = parseInt(this.dataset.angle);
            slider.value = angulo;
            anguloValue.textContent = angulo + '°';
            desenharCirculo(angulo);
            atualizarValores(angulo);
        });
    });
    
    // Desenhar círculo inicial
    desenharCirculo(0);
    atualizarValores(0);
}

// Função para desenhar o círculo trigonométrico
function desenharCirculo(anguloGraus) {
    // Limpar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const raio = 150;
    
    // Converter graus para radianos
    const anguloRad = (anguloGraus * Math.PI) / 180;
    
    // Desenhar círculo principal
    ctx.beginPath();
    ctx.arc(centerX, centerY, raio, 0, 2 * Math.PI);
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Desenhar eixos
    ctx.beginPath();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    // Eixo X
    ctx.moveTo(50, centerY);
    ctx.lineTo(canvas.width - 50, centerY);
    // Eixo Y
    ctx.moveTo(centerX, 50);
    ctx.lineTo(centerX, canvas.height - 50);
    ctx.stroke();
    
    // Calcular posição do ponto
    const x = Math.cos(anguloRad);
    const y = Math.sin(anguloRad);
    const pontoX = centerX + x * raio;
    const pontoY = centerY - y * raio; // Inverte Y para canvas
    
    // Desenhar linha do centro ao ponto
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(pontoX, pontoY);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Desenhar ponto
    ctx.beginPath();
    ctx.arc(pontoX, pontoY, 8, 0, 2 * Math.PI);
    ctx.fillStyle = '#ef4444';
    ctx.fill();
    
    // Desenhar projeções
    // Projeção X (cosseno)
    ctx.beginPath();
    ctx.moveTo(pontoX, pontoY);
    ctx.lineTo(pontoX, centerY);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    
    // Projeção Y (seno)
    ctx.beginPath();
    ctx.moveTo(pontoX, pontoY);
    ctx.lineTo(centerX, pontoY);
    ctx.strokeStyle = '#7c3aed';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Desenhar arco do ângulo
    if (anguloGraus > 0) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, 30, 0, -anguloRad, true);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    
    // Adicionar labels
    ctx.fillStyle = '#1e293b';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    
    // Labels dos eixos
    ctx.fillText('1', canvas.width - 40, centerY - 10);
    ctx.fillText('-1', 60, centerY - 10);
    ctx.fillText('1', centerX + 10, 60);
    ctx.fillText('-1', centerX + 10, canvas.height - 50);
    
    // Coordenadas do ponto
    ctx.fillStyle = '#ef4444';
    ctx.font = '12px Arial';
    ctx.fillText(`(${x.toFixed(3)}, ${y.toFixed(3)})`, pontoX + 20, pontoY - 10);
}

// Atualizar valores das funções trigonométricas
function atualizarValores(anguloGraus) {
    const anguloRad = (anguloGraus * Math.PI) / 180;
    
    const seno = Math.sin(anguloRad);
    const cosseno = Math.cos(anguloRad);
    let tangente = Math.tan(anguloRad);
    
    // Verificar se tangente é infinita
    if (Math.abs(tangente) > 1000) {
        tangente = anguloGraus % 180 === 90 ? '∞' : '-∞';
    } else {
        tangente = tangente.toFixed(3);
    }
    
    // Atualizar display
    document.getElementById('senoValue').textContent = seno.toFixed(3);
    document.getElementById('cossenoValue').textContent = cosseno.toFixed(3);
    document.getElementById('tangenteValue').textContent = tangente;
    document.getElementById('coordX').textContent = cosseno.toFixed(3);
    document.getElementById('coordY').textContent = seno.toFixed(3);
}

// Inicializar calculadora
function initCalculadora() {
    const calcularBtn = document.getElementById('calcularBtn');
    const anguloInput = document.getElementById('anguloInput');
    
    calcularBtn.addEventListener('click', calcularFuncoes);
    
    // Permitir cálculo ao pressionar Enter
    anguloInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calcularFuncoes();
        }
    });
}

// Função para calcular todas as funções trigonométricas
function calcularFuncoes() {
    const anguloInput = document.getElementById('anguloInput');
    const unidade = document.getElementById('unidadeAngulo').value;
    
    let angulo = parseFloat(anguloInput.value);
    
    if (isNaN(angulo)) {
        alert('Por favor, digite um ângulo válido!');
        return;
    }
    
    // Converter para radianos se necessário
    let anguloRad = unidade === 'graus' ? (angulo * Math.PI) / 180 : angulo;
    
    // Calcular funções
    const seno = Math.sin(anguloRad);
    const cosseno = Math.cos(anguloRad);
    const tangente = Math.tan(anguloRad);
    
    // Calcular funções recíprocas
    const secante = 1 / cosseno;
    const cossecante = 1 / seno;
    const cotangente = 1 / tangente;
    
    // Função para formatar resultado
    function formatarResultado(valor) {
        if (!isFinite(valor)) {
            return '∞';
        }
        if (Math.abs(valor) < 0.0001) {
            return '0.000';
        }
        return valor.toFixed(3);
    }
    
    // Atualizar display
    document.getElementById('resultSeno').textContent = formatarResultado(seno);
    document.getElementById('resultCosseno').textContent = formatarResultado(cosseno);
    document.getElementById('resultTangente').textContent = formatarResultado(tangente);
    document.getElementById('resultSecante').textContent = formatarResultado(secante);
    document.getElementById('resultCossecante').textContent = formatarResultado(cossecante);
    document.getElementById('resultCotangente').textContent = formatarResultado(cotangente);
}

// Função para verificar respostas dos exercícios
function verificarResposta(nomeExercicio, respostaCorreta, idCard) {
    const opcoes = document.getElementsByName(nomeExercicio);
    let respostaSelecionada = null;
    
    // Encontrar resposta selecionada
    for (let opcao of opcoes) {
        if (opcao.checked) {
            respostaSelecionada = opcao.value;
            break;
        }
    }
    
    if (!respostaSelecionada) {
        alert('Por favor, selecione uma resposta!');
        return;
    }
    
    const feedbackDiv = document.querySelector(`#${idCard} .feedback`);
    const button = document.querySelector(`#${idCard} button`);
    
    if (respostaSelecionada === respostaCorreta) {
        feedbackDiv.textContent = '✅ Correto! Parabéns!';
        feedbackDiv.className = 'feedback correct show';
        button.disabled = true;
        button.style.opacity = '0.6';
        pontuacao++;
    } else {
        feedbackDiv.textContent = '❌ Incorreto. Tente novamente!';
        feedbackDiv.className = 'feedback incorrect show';
        
        // Mostrar a resposta correta após alguns segundos
        setTimeout(() => {
            feedbackDiv.textContent = `💡 A resposta correta é: ${respostaCorreta}`;
            button.disabled = true;
            button.style.opacity = '0.6';
        }, 2000);
    }
    
    // Atualizar pontuação
    document.getElementById('pontos').textContent = pontuacao;
}

// Navegação suave
function initNavegacao() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Compensa header fixo
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Funções auxiliares para conversões
function grausParaRadianos(graus) {
    return (graus * Math.PI) / 180;
}

function radianosParaGraus(radianos) {
    return (radianos * 180) / Math.PI;
}

// Função para calcular ângulos especiais
function obterAngulosEspeciais() {
    return {
        0: { seno: 0, cosseno: 1, tangente: 0 },
        30: { seno: 0.5, cosseno: Math.sqrt(3)/2, tangente: Math.sqrt(3)/3 },
        45: { seno: Math.sqrt(2)/2, cosseno: Math.sqrt(2)/2, tangente: 1 },
        60: { seno: Math.sqrt(3)/2, cosseno: 0.5, tangente: Math.sqrt(3) },
        90: { seno: 1, cosseno: 0, tangente: Infinity },
        180: { seno: 0, cosseno: -1, tangente: 0 },
        270: { seno: -1, cosseno: 0, tangente: Infinity },
        360: { seno: 0, cosseno: 1, tangente: 0 }
    };
}

// Função para resolver equações trigonométricas simples
function resolverEquacaoSeno(valor, intervalo = [0, 2 * Math.PI]) {
    if (Math.abs(valor) > 1) {
        return []; // Sem solução
    }
    
    const anguloPrincipal = Math.asin(valor);
    const anguloSupl = Math.PI - anguloPrincipal;
    
    const solucoes = [];
    
    // Adicionar todas as soluções no intervalo
    for (let k = -10; k <= 10; k++) {
        const sol1 = anguloPrincipal + 2 * k * Math.PI;
        const sol2 = anguloSupl + 2 * k * Math.PI;
        
        if (sol1 >= intervalo[0] && sol1 <= intervalo[1]) {
            solucoes.push(sol1);
        }
        if (sol2 >= intervalo[0] && sol2 <= intervalo[1] && sol2 !== sol1) {
            solucoes.push(sol2);
        }
    }
    
    return solucoes.sort((a, b) => a - b);
}

function resolverEquacaoCosseno(valor, intervalo = [0, 2 * Math.PI]) {
    if (Math.abs(valor) > 1) {
        return []; // Sem solução
    }
    
    const anguloPrincipal = Math.acos(valor);
    const anguloNegativo = -anguloPrincipal;
    
    const solucoes = [];
    
    // Adicionar todas as soluções no intervalo
    for (let k = -10; k <= 10; k++) {
        const sol1 = anguloPrincipal + 2 * k * Math.PI;
        const sol2 = anguloNegativo + 2 * k * Math.PI;
        
        if (sol1 >= intervalo[0] && sol1 <= intervalo[1]) {
            solucoes.push(sol1);
        }
        if (sol2 >= intervalo[0] && sol2 <= intervalo[1] && sol2 !== sol1) {
            solucoes.push(sol2);
        }
    }
    
    return solucoes.sort((a, b) => a - b);
}

// Adicionar animações aos elementos quando ficam visíveis
function initAnimacoes() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    // Observar elementos para animação
    const elementos = document.querySelectorAll('.teoria-card, .exercicio-card, .calc-input, .calc-results');
    elementos.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Inicializar animações quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initAnimacoes, 100);
});

// Função para mostrar dicas nos exercícios
function mostrarDica(exercicio) {
    const dicas = {
        'ex1': 'Lembre-se: sen(30°) = 1/2 e cos(60°) = 1/2',
        'ex2': 'Use a identidade: sen²(x) + cos²(x) = 1',
        'ex3': 'No ângulo de 45°, seno e cosseno são iguais',
        'ex4': 'sen(x) = √2/2 corresponde aos ângulos 45° e 135°'
    };
    
    if (dicas[exercicio]) {
        alert('💡 Dica: ' + dicas[exercicio]);
    }
}

// Função para resetar exercícios
function resetarExercicios() {
    const exercicios = ['ex1', 'ex2', 'ex3', 'ex4'];
    
    exercicios.forEach(ex => {
        const opcoes = document.getElementsByName(ex);
        opcoes.forEach(opcao => opcao.checked = false);
        
        const card = document.querySelector(`#exercicio${ex.slice(-1)}`);
        const feedback = card.querySelector('.feedback');
        const button = card.querySelector('button');
        
        feedback.className = 'feedback';
        feedback.textContent = '';
        button.disabled = false;
        button.style.opacity = '1';
    });
    
    pontuacao = 0;
    document.getElementById('pontos').textContent = pontuacao;
}

// Adicionar botão de reset aos exercícios
document.addEventListener('DOMContentLoaded', function() {
    const pontuacaoDiv = document.querySelector('.pontuacao');
    const resetButton = document.createElement('button');
    resetButton.textContent = 'Resetar Exercícios';
    resetButton.style.marginTop = '1rem';
    resetButton.style.padding = '0.75rem 1.5rem';
    resetButton.style.backgroundColor = '#ef4444';
    resetButton.style.color = 'white';
    resetButton.style.border = 'none';
    resetButton.style.borderRadius = '0.5rem';
    resetButton.style.cursor = 'pointer';
    resetButton.style.fontWeight = '600';
    resetButton.addEventListener('click', resetarExercicios);
    
    pontuacaoDiv.appendChild(resetButton);
});

// Adicionar suporte para teclado na navegação
document.addEventListener('keydown', function(e) {
    // Atalhos de teclado
    if (e.ctrlKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                document.querySelector('a[href="#teoria"]').click();
                break;
            case '2':
                e.preventDefault();
                document.querySelector('a[href="#circulo"]').click();
                break;
            case '3':
                e.preventDefault();
                document.querySelector('a[href="#calculadora"]').click();
                break;
            case '4':
                e.preventDefault();
                document.querySelector('a[href="#exercicios"]').click();
                break;
        }
    }
});

// Mostrar atalhos de teclado
console.log(`
🔧 Atalhos de Teclado:
Ctrl+1: Ir para Teoria
Ctrl+2: Ir para Círculo Trigonométrico
Ctrl+3: Ir para Calculadora
Ctrl+4: Ir para Exercícios
`);

// Easter egg - sequência de Fibonacci nos ângulos
let sequenciaFib = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
let fibIndex = 0;

document.addEventListener('keydown', function(e) {
    if (e.key === 'f' && e.shiftKey) {
        const slider = document.getElementById('anguloSlider');
        if (slider && fibIndex < sequenciaFib.length) {
            const angulo = sequenciaFib[fibIndex] * 2; // Multiplicado por 2 para melhor visualização
            if (angulo <= 360) {
                slider.value = angulo;
                slider.dispatchEvent(new Event('input'));
                fibIndex++;
            } else {
                fibIndex = 0;
            }
        }
    }
});