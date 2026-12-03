const formulario = document.getElementById('formulario-endereco');
const campoCep = document.getElementById('campo-cep');
const mensagemStatus = document.getElementById('mensagem-status');

const campoLogradouro = document.getElementById('campo-logradouro');
const campoBairro = document.getElementById('campo-bairro');
const campoCidade = document.getElementById('campo-cidade');
const campoEstado = document.getElementById('campo-estado');
const campoNumero = document.getElementById('campo-numero');

function limparCampos() {
  campoLogradouro.value = '';
  campoBairro.value = '';
  campoCidade.value = '';
  campoEstado.value = '';
}

function exibirMensagem(texto, tipo) {
  mensagemStatus.textContent = texto;
  mensagemStatus.className = 'mensagem';

  if (tipo) {
    mensagemStatus.classList.add(tipo); 
  }
}

async function buscarCep(evento) {
  evento.preventDefault(); 

  
  const cepLimpo = campoCep.value.replace(/\D/g, '');


  if (cepLimpo.length !== 8) {
    limparCampos();
    exibirMensagem('CEP inválido. Digite exatamente 8 números.', 'erro');
    return;
  }

  const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;

  try {
    exibirMensagem('Buscando endereço...', 'carregando');

    const resposta = await fetch(url);
    const dados = await resposta.json();

  
    if (dados.erro) {
      limparCampos();
      exibirMensagem('CEP não encontrado.', 'erro');
      return;
    }

    
    campoLogradouro.value = dados.logradouro;
    campoBairro.value = dados.bairro;
    campoCidade.value = dados.localidade;
    campoEstado.value = dados.uf;

    exibirMensagem('', ''); 
    campoNumero.focus(); 
  } catch (erro) {
    limparCampos();
    exibirMensagem('Falha de conexão. Verifique sua internet.', 'erro');
  }
}

formulario.addEventListener('submit', buscarCep);