/* =====================================================================
   INSTITUTO VANESSA SENA - Comportamentos do site (JavaScript puro)
   ---------------------------------------------------------------------
   O que este arquivo faz:
   1. Abre e fecha o menu no celular (botao "hamburguer")
   2. Marca o ano atual no rodape automaticamente
   3. Anima os elementos suavemente quando aparecem na tela
   4. Valida e envia o formulario de contato pelo WhatsApp

   DICA: o numero de WhatsApp usado no formulario esta na constante
   NUMERO_WHATSAPP logo abaixo. Troque ali se o numero mudar.
   ===================================================================== */

// Numero de WhatsApp da Vanessa (formato internacional, sem simbolos)
const NUMERO_WHATSAPP = '5579999458663';

// Espera a pagina carregar antes de executar qualquer coisa
document.addEventListener('DOMContentLoaded', function () {
  configurarMenuMobile();
  preencherAnoAtual();
  configurarAnimacoes();
  configurarFormularioContato();
});

/* 1. MENU MOBILE ---------------------------------------------------- */
function configurarMenuMobile() {
  const botaoMenu = document.querySelector('.abrir-menu');
  const corpo = document.body;
  if (!botaoMenu) return;

  // Clique no botao abre/fecha o menu (classe "menu-aberto" no body)
  botaoMenu.addEventListener('click', function () {
    const aberto = corpo.classList.toggle('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });

  // Ao clicar em qualquer link do menu, fecha a gaveta
  document.querySelectorAll('.navegacao a').forEach(function (link) {
    link.addEventListener('click', function () {
      corpo.classList.remove('menu-aberto');
      botaoMenu.setAttribute('aria-expanded', 'false');
    });
  });

  // Tecla Esc tambem fecha o menu no celular
  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && corpo.classList.contains('menu-aberto')) {
      corpo.classList.remove('menu-aberto');
      botaoMenu.setAttribute('aria-expanded', 'false');
      botaoMenu.focus();
    }
  });
}

/* 2. ANO ATUAL NO RODAPE -------------------------------------------- */
function preencherAnoAtual() {
  const elementoAno = document.getElementById('ano-atual');
  if (elementoAno) {
    elementoAno.textContent = new Date().getFullYear();
  }
}

/* 3. ANIMACOES AO ROLAR --------------------------------------------- */
function configurarAnimacoes() {
  const elementos = document.querySelectorAll('.aparecer');
  if (elementos.length === 0) return;

  // IntersectionObserver detecta quando o elemento entra na tela
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target); // anima apenas uma vez
      }
    });
  }, { threshold: 0.15 });

  elementos.forEach(function (el) { observador.observe(el); });
}

/* 4. FORMULARIO DE CONTATO ------------------------------------------ */
function configurarFormularioContato() {
  const formulario = document.getElementById('form-contato');
  if (!formulario) return;

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault(); // impede o recarregamento da pagina

    // Coleta os campos
    const nome = formulario.nome;
    const email = formulario.email;
    const telefone = formulario.telefone;
    const assunto = formulario.assunto;
    const mensagem = formulario.mensagem;

    let valido = true;

    // Valida cada campo obrigatorio
    if (!validarObrigatorio(nome)) valido = false;
    if (!validarEmail(email)) valido = false;
    if (!validarObrigatorio(telefone)) valido = false;
    if (!validarObrigatorio(mensagem)) valido = false;

    if (!valido) return; // se algo estiver errado, para aqui

    // Monta o texto que sera enviado pelo WhatsApp
    const texto =
      'Ola! Vim pelo site.%0A%0A' +
      '*Nome:* ' + encodeURIComponent(nome.value) + '%0A' +
      '*E-mail:* ' + encodeURIComponent(email.value) + '%0A' +
      '*Telefone:* ' + encodeURIComponent(telefone.value) + '%0A' +
      '*Assunto:* ' + encodeURIComponent(assunto.value) + '%0A' +
      '*Mensagem:* ' + encodeURIComponent(mensagem.value);

    // Abre o WhatsApp com a mensagem pronta
    window.open('https://wa.me/' + NUMERO_WHATSAPP + '?text=' + texto, '_blank');

    // Mostra aviso de sucesso e limpa o formulario
    const aviso = document.querySelector('.form-mensagem');
    if (aviso) {
      aviso.classList.add('sucesso');
      aviso.textContent = 'Obrigada pelo contato! Estamos abrindo o WhatsApp para finalizar seu envio.';
    }
    formulario.reset();
  });

  // Remove o aviso de erro assim que o usuario corrige o campo
  formulario.querySelectorAll('input, select, textarea').forEach(function (campo) {
    campo.addEventListener('input', function () {
      campo.closest('.campo').classList.remove('invalido');
    });
  });
}

// Marca um campo como invalido (mostra a mensagem de erro)
function marcarInvalido(campo) {
  campo.closest('.campo').classList.add('invalido');
}

// Verifica se um campo obrigatorio foi preenchido
function validarObrigatorio(campo) {
  if (campo.value.trim() === '') {
    marcarInvalido(campo);
    return false;
  }
  return true;
}

// Verifica se o e-mail tem um formato valido
function validarEmail(campo) {
  const padrao = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!padrao.test(campo.value.trim())) {
    marcarInvalido(campo);
    return false;
  }
  return true;
}
