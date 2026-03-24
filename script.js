function mostrarSecao(event, id) {
    // 1. Esconde todas as seções
    const secoes = document.querySelectorAll(".secao");
    secoes.forEach(secao => {
        secao.classList.remove("ativa");
    });
    
    // 2. Remove o destaque (negrito) de todos os links
    const links = document.querySelectorAll(".nav-link");
    links.forEach(link => {
        link.classList.remove("ativo");
    });

    // 3. Mostra apenas a seção clicada
    const secaoAlvo = document.getElementById(id);
    if (secaoAlvo) {
        secaoAlvo.classList.add("ativa");
    }

    // 4. Aplica o negrito ao botão clicado
    event.currentTarget.classList.add("ativo");
}

// SISTEMA DE TEMA CLARO/ESCURO
function toggleTema() {
    const body = document.body;
    const btnTema = document.getElementById('btnTema');
    
    body.classList.toggle('dark-theme');
    
    // Atualizar ícone do botão
    if (body.classList.contains('dark-theme')) {
        btnTema.textContent = '☀️';
        localStorage.setItem('tema', 'escuro');
    } else {
        btnTema.textContent = '🌙';
        localStorage.setItem('tema', 'claro');
    }
}

// Carregar tema salvo ao iniciar
window.addEventListener('DOMContentLoaded', function() {
    const temaSalvo = localStorage.getItem('tema');
    const btnTema = document.getElementById('btnTema');
    
    if (temaSalvo === 'escuro') {
        document.body.classList.add('dark-theme');
        btnTema.textContent = '☀️';
    } else {
        btnTema.textContent = '🌙';
    }
});

let currentSlide = 0;
let autoplayInterval;

function irSlide(n) {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot-line");
    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));
    slides[n].classList.add("active");
    dots[n].classList.add("active");
    currentSlide = n;
    resetAutoplay();
}

function proximoSlide() {
    const slides = document.querySelectorAll(".slide");
    currentSlide = (currentSlide + 1) % slides.length;
    irSlide(currentSlide);
}

function slideAnterior() {
    const slides = document.querySelectorAll(".slide");
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    irSlide(currentSlide);
}

function resetAutoplay() {
    clearInterval(autoplayInterval);
    autoplayInterval = setInterval(proximoSlide, 5000);
}

// Inicia autoplay
autoplayInterval = setInterval(proximoSlide, 5000);

// VALIDAÇÃO E ENVIO DO FORMULÁRIO
function validarFormulario(e) {
    e.preventDefault();
    
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Validação dos campos
    if (nome === "") {
        mostrarModal("Erro", "❌ Por favor, preencha seu nome!", "erro");
        return;
    }
    
    if (email === "") {
        mostrarModal("Erro", "❌ Por favor, preencha seu e-mail!", "erro");
        return;
    }
    
    if (!emailRegex.test(email)) {
        mostrarModal("Erro", "❌ Por favor, digite um e-mail válido (exemplo: seu@email.com)", "erro");
        return;
    }
    
    if (mensagem === "") {
        mostrarModal("Erro", "❌ Por favor, escreva uma mensagem!", "erro");
        return;
    }
    
    // Se chegou aqui, o formulário é válido
    mostrarModal("Sucesso", "✅ Mensagem enviada com sucesso!\nEntraremos em contato em breve!", "sucesso");
    
    // Limpar os campos
    document.getElementById("form").reset();
}

// MODAL DE FEEDBACK
function mostrarModal(titulo, mensagem, tipo) {
    const modal = document.getElementById("modalFeedback");
    const modalTitulo = document.getElementById("modalTitulo");
    const modalMensagem = document.getElementById("modalMensagem");
    const modalContent = document.querySelector(".modal-content");
    
    modalTitulo.textContent = titulo;
    modalMensagem.textContent = mensagem;
    
    // Remover classes anteriores
    modalContent.classList.remove("modal-erro", "modal-sucesso");
    
    // Adicionar classe según o tipo
    if (tipo === "erro") {
        modalContent.classList.add("modal-erro");
    } else if (tipo === "sucesso") {
        modalContent.classList.add("modal-sucesso");
    }
    
    modal.classList.add("ativo");
}

function fecharModal() {
    const modal = document.getElementById("modalFeedback");
    modal.classList.remove("ativo");
}

// Fechar modal ao clicar fora
window.addEventListener("click", function(event) {
    const modal = document.getElementById("modalFeedback");
    if (event.target === modal) {
        fecharModal();
    }
});

// Inicializar listener do formulário
document.getElementById("form")?.addEventListener("submit", validarFormulario);