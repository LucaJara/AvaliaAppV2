// Variáveis globais para elementos da página
let iniciarBtn, limparBtn, uploadImagem, logoImg, nomeEventoInput, responsavelEventoInput, instituicaoEnsinoInput;
let avaliacaoDiv, mensagemDiv, fullscreenBtn, encerrarBtn, opcoesBtns, feedbackForm, encerramentoDiv;
let downloadResultadosBtn, retornarPrincipalBtn, tituloAvaliacao, container, retomarDialog, retomarSim, retomarNao;

// Variáveis globais
let avaliacoes = [];
let feedbacks = [];
let senhaPadrao = "";
let nomeEvento = "";
let responsavelEvento = "";
let instituicaoEnsino = "";
let urlImagemCarregada = "";

// Senha mestre para encerramento de emergência
// const SENHA_MESTRE = "admin123"; // Senha mestre padrão (REMOVIDO POR SEGURANÇA)

const logoOriginal = "imagens/ufms.png";

// Função para inicializar elementos da página
function inicializarElementos() {
  iniciarBtn = document.getElementById('iniciarBtn');
  limparBtn = document.getElementById('limparBtn');
  uploadImagem = document.getElementById('uploadImagem');
  logoImg = document.getElementById('logo');
  nomeEventoInput = document.getElementById('nomeEvento');
  responsavelEventoInput = document.getElementById('responsavelEvento');
  instituicaoEnsinoInput = document.getElementById('instituicaoEnsino');
  avaliacaoDiv = document.getElementById('avaliacao');
  mensagemDiv = document.getElementById('mensagem');
  fullscreenBtn = document.getElementById('fullscreenBtn');
  encerrarBtn = document.getElementById('encerrarBtn');
  opcoesBtns = document.querySelectorAll('.opcao');
  feedbackForm = document.getElementById('feedbackForm');
  encerramentoDiv = document.getElementById('encerramento');
  downloadResultadosBtn = document.getElementById('downloadResultados');
  retornarPrincipalBtn = document.getElementById('retornarPrincipal');
  tituloAvaliacao = document.getElementById('tituloAvaliacao');
  container = document.getElementById('container');
  retomarDialog = document.getElementById('retomarDialog');
  retomarSim = document.getElementById('retomarSim');
  retomarNao = document.getElementById('retomarNao');
  
  // Definir logo original
  if (logoImg) {
    logoImg.src = logoOriginal;
  }
}

// Função para salvar dados no localStorage
function salvarDados() {
  const dados = {
    nomeEvento,
    responsavelEvento,
    instituicaoEnsino,
    urlImagemCarregada,
    avaliacoes,
    feedbacks,
    senhaPadrao
  };
  localStorage.setItem('avaliaAppDados', JSON.stringify(dados));
}

// Função para carregar dados do localStorage
function carregarDados() {
  const dados = JSON.parse(localStorage.getItem('avaliaAppDados'));
  if (dados) {
    nomeEvento = dados.nomeEvento || "";
    responsavelEvento = dados.responsavelEvento || "";
    instituicaoEnsino = dados.instituicaoEnsino || "";
    urlImagemCarregada = dados.urlImagemCarregada || "";
    avaliacoes = dados.avaliacoes || [];
    feedbacks = dados.feedbacks || [];
    senhaPadrao = dados.senhaPadrao || "";
  }
}



// Função para adicionar event listeners
function adicionarEventListeners() {
  // Evento para limpar dados
  if (limparBtn) {
    limparBtn.addEventListener('click', () => {
      if (confirm('Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.')) {
        // Limpar localStorage
        localStorage.removeItem('avaliaAppDados');
        
        // Resetar variáveis globais
        avaliacoes = [];
        feedbacks = [];
        senhaPadrao = "";
        nomeEvento = "";
        responsavelEvento = "";
        instituicaoEnsino = "";
        urlImagemCarregada = "";
        
        // Resetar campos do formulário
        if (nomeEventoInput) nomeEventoInput.value = "";
        if (responsavelEventoInput) responsavelEventoInput.value = "";
        if (instituicaoEnsinoInput) instituicaoEnsinoInput.value = "";
        if (logoImg) logoImg.src = logoOriginal;
        
        alert('Dados limpos com sucesso!');
      }
    });
  }

  // Evento para iniciar avaliação
  if (iniciarBtn) {
    iniciarBtn.addEventListener('click', () => {
      nomeEvento = nomeEventoInput.value.trim();
      responsavelEvento = responsavelEventoInput.value.trim();
      instituicaoEnsino = instituicaoEnsinoInput.value.trim();

      if (!nomeEvento || !responsavelEvento || !instituicaoEnsino) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
      }

      senhaPadrao = prompt("Defina a senha para encerrar a avaliação:");
      if (!senhaPadrao) {
        alert('A senha é obrigatória para encerrar a avaliação.');
        return;
      }

      // Salvar dados incluindo a imagem atual
      const dados = {
        nomeEvento,
        responsavelEvento,
        instituicaoEnsino,
        urlImagemCarregada: logoImg.src,
        avaliacoes: [],
        feedbacks: [],
        senhaPadrao
      };
      localStorage.setItem('avaliaAppDados', JSON.stringify(dados));

      // Atualizar variáveis globais
      avaliacoes = [];
      feedbacks = [];
      urlImagemCarregada = logoImg.src;

      container.style.display = 'none';
      avaliacaoDiv.style.display = 'flex';
      tituloAvaliacao.textContent = `Deixe a sua avaliação para ${nomeEvento}`;
    });
  }

  // Evento para upload de imagem
  if (uploadImagem) {
    uploadImagem.addEventListener('change', (event) => {
      const file = event.target.files[0];
      const reader = new FileReader();

      reader.onload = (e) => {
        logoImg.src = e.target.result;
        urlImagemCarregada = e.target.result;
        salvarDados();
      };

      if (file) {
        reader.readAsDataURL(file);
      }
    });
  }

  // Evento para tela cheia
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    });
  }

  // Evento para avaliações
  if (opcoesBtns) {
    opcoesBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const avaliacao = btn.dataset.avaliacao;
        const data = new Date();
        const novaAvaliacao = {
          id: Date.now(),
          responsavelEvento: responsavelEvento,
          instituicaoEnsino: instituicaoEnsino,
          dataEvento: data.toLocaleDateString(),
          horaResposta: data.toLocaleTimeString(),
          avaliacao: avaliacao,
          feedback: null
        };
        avaliacoes.push(novaAvaliacao);
        salvarDados();

        // Mostrar mensagem de agradecimento
        mensagemDiv.style.display = 'block';

        // Criar e mostrar o diálogo de feedback
        const feedbackDialog = document.createElement('div');
        feedbackDialog.id = 'feedbackDialog';
        feedbackDialog.style.cssText = `
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background-color: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          z-index: 1001;
          text-align: center;
        `;
        
        feedbackDialog.innerHTML = `
          <p>Deseja enviar um feedback?</p>
          <div style="margin-top: 15px;">
            <button id="simFeedback" style="margin-right: 10px;">Sim</button>
            <button id="naoFeedback">Não</button>
          </div>
        `;
        
        document.body.appendChild(feedbackDialog);

        // Configurar timeout para fechar automaticamente
        let timeoutId = setTimeout(() => {
          document.body.removeChild(feedbackDialog);
          mensagemDiv.style.display = 'none';
        }, 3000);

        // Evento para o botão Sim
        document.getElementById('simFeedback').addEventListener('click', () => {
          clearTimeout(timeoutId);
          document.body.removeChild(feedbackDialog);
          mensagemDiv.style.display = 'none';
          
          // Esconder os ícones de avaliação
          document.querySelectorAll('.opcao').forEach(opcao => {
            opcao.style.display = 'none';
          });
          
          feedbackForm.style.display = 'block';
          feedbackForm.dataset.avaliacaoId = novaAvaliacao.id;
        });

        // Evento para o botão Não
        document.getElementById('naoFeedback').addEventListener('click', () => {
          clearTimeout(timeoutId);
          document.body.removeChild(feedbackDialog);
          mensagemDiv.style.display = 'none';
        });
      });
    });
  }

  // Evento para encerrar avaliação
  if (encerrarBtn) {
    encerrarBtn.addEventListener('click', () => {
      const senhaDigitada = prompt("Digite a senha para encerrar a avaliação:");

      if (senhaDigitada === senhaPadrao) {
        if (confirm("Deseja realmente encerrar a avaliação?")) {
          avaliacaoDiv.style.display = 'none';
          encerramentoDiv.style.display = 'flex';
        }
      } else {
        alert("Senha incorreta. A avaliação não foi encerrada.");
      }
    });
  }

  // Evento para enviar feedback
  const enviarFeedbackBtn = document.getElementById('enviarFeedback');
  if (enviarFeedbackBtn) {
    enviarFeedbackBtn.addEventListener('click', () => {
      const nomeUsuario = document.getElementById('nomeUsuario').value.trim();
      const emailUsuario = document.getElementById('emailUsuario').value.trim();
      const comentarioUsuario = document.getElementById('comentarioUsuario').value.trim();
      const avaliacaoId = feedbackForm.dataset.avaliacaoId;

      if (comentarioUsuario) {
        const data = new Date();
        const feedback = {
          nomeUsuario: nomeUsuario || 'Anônimo',
          emailUsuario: emailUsuario || '',
          comentario: comentarioUsuario,
          dataFeedback: data.toLocaleDateString(),
          horaFeedback: data.toLocaleTimeString()
        };

        // Encontra a avaliação correspondente e adiciona o feedback
        const avaliacaoIndex = avaliacoes.findIndex(a => a.id === parseInt(avaliacaoId));
        if (avaliacaoIndex !== -1) {
          avaliacoes[avaliacaoIndex].feedback = feedback;
        }

        // Limpar o formulário
        document.getElementById('nomeUsuario').value = '';
        document.getElementById('emailUsuario').value = '';
        document.getElementById('comentarioUsuario').value = '';
        
        // Esconder o formulário de feedback
        feedbackForm.style.display = 'none';
        
        // Mostrar os ícones de avaliação novamente
        document.querySelectorAll('.opcao').forEach(opcao => {
          opcao.style.display = 'block';
        });
        
        // Mostrar mensagem de sucesso
        alert('Feedback registrado com sucesso!');
        salvarDados();
      } else {
        alert('Por favor, insira um comentário.');
      }
    });
  }

  // Evento para retornar à tela principal
  if (retornarPrincipalBtn) {
    retornarPrincipalBtn.addEventListener('click', () => {
      resetarAplicacao();
    });
  }

  // Evento para download dos resultados
  if (downloadResultadosBtn) {
    downloadResultadosBtn.addEventListener('click', () => {
      if (avaliacoes.length === 0) {
        alert('Não há avaliações para exportar.');
        return;
      }

      const csvContent = gerarCSV(avaliacoes);
      downloadCSV(csvContent);
    });
  }
}

// Função para gerar o conteúdo do CSV
function gerarCSV(avaliacoes) {
  let csvContent = "data:text/csv;charset=utf-8,";
  
  // Cabeçalho das avaliações com feedback
  csvContent += "Avaliações\n";
  csvContent += "Responsável,Instituição,Data,Hora,Avaliação,Nome do Avaliador,Email do Avaliador,Comentário\n";
  csvContent += avaliacoes.map(item => {
    const feedback = item.feedback || {};
    return `${item.responsavelEvento},${item.instituicaoEnsino},${item.dataEvento},${item.horaResposta},${item.avaliacao},${feedback.nomeUsuario || ''},${feedback.emailUsuario || ''},${feedback.comentario || ''}`;
  }).join("\n");

  return csvContent;
}

// Função para fazer o download do CSV
function downloadCSV(csvContent) {
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  const nomeArquivo = `${nomeEvento}_avaliacao.csv`;
  link.setAttribute("download", nomeArquivo);
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Função para resetar a aplicação
function resetarAplicacao() {
  container.style.display = 'flex';
  encerramentoDiv.style.display = 'none';
  avaliacoes = [];
  feedbacks = [];
  senhaPadrao = "";
  nomeEvento = "";
  nomeEventoInput.value = "";
  responsavelEvento = "";
  responsavelEventoInput.value = "";
  instituicaoEnsino = "";
  instituicaoEnsinoInput.value = "";
  
  // Limpeza completa do cache das respostas armazenadas
  localStorage.removeItem('avaliaAppDados');
  localStorage.removeItem('avaliacaoEmAndamento');
  
  logoImg.src = logoOriginal;
}

function showRetomarDialog(evento) {
  console.log('showRetomarDialog chamada com:', evento);
  const eventoNome = document.getElementById('eventoNome');
  console.log('Elemento eventoNome encontrado:', eventoNome);
  if (eventoNome) {
    eventoNome.textContent = evento;
    console.log('Texto do evento definido como:', evento);
  }
  console.log('Elemento retomarDialog encontrado:', retomarDialog);
  if (retomarDialog) {
    retomarDialog.style.display = 'flex';
    console.log('Diálogo de retomar exibido');
  } else {
    console.log('ERRO: Elemento retomarDialog não encontrado');
  }
}

function hideRetomarDialog() {
  retomarDialog.style.display = 'none';
}

retomarSim.addEventListener('click', () => {
  hideRetomarDialog();
  const dados = JSON.parse(localStorage.getItem('avaliaAppDados'));
  if (dados) {
    // Restaurar variáveis globais
    nomeEvento = dados.nomeEvento || "";
    responsavelEvento = dados.responsavelEvento || "";
    instituicaoEnsino = dados.instituicaoEnsino || "";
    senhaPadrao = dados.senhaPadrao || "";
    avaliacoes = dados.avaliacoes || [];
    feedbacks = dados.feedbacks || [];
    urlImagemCarregada = dados.urlImagemCarregada || "";
    
    // Restaurar campos de entrada
    nomeEventoInput.value = nomeEvento;
    responsavelEventoInput.value = responsavelEvento;
    instituicaoEnsinoInput.value = instituicaoEnsino;
    
    // Carregar a imagem do evento
    if (dados.urlImagemCarregada) {
      logoImg.src = dados.urlImagemCarregada;
    } else {
      logoImg.src = logoOriginal;
    }
    
    // Mostrar tela de avaliação
    container.style.display = 'none';
    avaliacaoDiv.style.display = 'flex';
    tituloAvaliacao.textContent = `Deixe a sua avaliação para ${nomeEvento}`;
  }
});

retomarNao.addEventListener('click', () => {
  hideRetomarDialog();
  // Limpar dados e iniciar nova avaliação
  resetarAplicacao();
});

// Inicializar aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
  inicializarElementos();

  const dadosSalvos = localStorage.getItem('avaliaAppDados');
  if (dadosSalvos) {
    const dados = JSON.parse(dadosSalvos);
    if (dados.nomeEvento) {
      // Exibe o diálogo de retomada sobre qualquer tela
      retomarDialog.style.display = 'flex';
      const eventoNome = document.getElementById('eventoNome');
      if (eventoNome) {
        eventoNome.textContent = dados.nomeEvento;
      }

      retomarSim.onclick = () => {
        retomarDialog.style.display = 'none';
        carregarDados();
        container.style.display = 'none';
        avaliacaoDiv.style.display = 'flex';
        tituloAvaliacao.textContent = `Deixe a sua avaliação para ${nomeEvento}`;
      };

      retomarNao.onclick = () => {
        localStorage.removeItem('avaliaAppDados');
        retomarDialog.style.display = 'none';
        resetarAplicacao();
      };

      return; // Aguarda decisão do usuário
    }
  }

  // Fluxo normal se não há pesquisa em andamento
  adicionarEventListeners();
  carregarDados();
});

