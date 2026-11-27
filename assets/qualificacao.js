(function () {
  var form = document.getElementById('qualificacao');
  if (!form) return;

  var botao = document.getElementById('whatsapp');
  var whatsappBase = form.dataset.whatsapp;
  var rotulo = botao.textContent;
  var saindo = false;

  function resposta(nome) {
    var selecionada = form.querySelector('input[name="' + nome + '"]:checked');
    return selecionada ? selecionada.value : '';
  }

  function atualizarBotao() {
    var genero = resposta('genero');
    var idade = resposta('idade');
    var consentimento = form.querySelector('input[name="consentimento"]:checked');
    botao.disabled = !(genero && idade && consentimento);
  }

  form.addEventListener('change', atualizarBotao);
  form.addEventListener('submit', function (evento) {
    evento.preventDefault();
    atualizarBotao();
    if (botao.disabled || saindo) return;

    var destino = new URL(whatsappBase);
    var textoOriginal = destino.searchParams.get('text') || '';
    destino.searchParams.set(
      'text',
      textoOriginal +
        '\n\n*Respostas do formulário:*\n' +
        '• Atendimento é para você: ' + resposta('genero') + '\n' +
        '• Idade: ' + resposta('idade')
    );
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Contact', { content_name: form.dataset.loja });
    }

    saindo = true;
    botao.textContent = 'Abrindo o WhatsApp…';
    var abaWhatsApp = window.open(destino.href, '_blank');
    if (abaWhatsApp) {
      abaWhatsApp.opener = null;
      botao.textContent = 'WhatsApp aberto';
      return;
    }

    window.location.href = destino.href;
  });

  window.addEventListener('pageshow', function () {
    saindo = false;
    botao.textContent = rotulo;
  });
})();
