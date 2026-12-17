const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// CONFIGURAÇÃO DO SEU PIX (Altere para os dados da lanchonete)
const PIX_CONFIG = {
  chave: '00000000000', // CPF, CNPJ, E-mail, Telefone (+5551...) ou Chave Aleatória
  nome: 'BIZU LANCHES',  // Máximo 25 caracteres, sem acentos
  cidade: 'PORTO ALEGRE' // Máximo 15 caracteres, sem acentos
};

const containerCardapio = document.getElementById('lista-cardapio');
const selectCategoria = document.getElementById('filtro-categoria');
const inputBusca = document.getElementById('busca-lanche');
const cartCount = document.getElementById('cart-count');

let carrinho = JSON.parse(localStorage.getItem('bizu_carrinho')) || [];
let timeoutBusca = null;

function gerarPrecoSimulado(id) {
  const num = Number(id) || 10;
  const valor = 18.9 + (num % 28) + ((num % 9) * 0.5);
  return Number(valor.toFixed(2));
}

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function renderizarErro(mensagem) {
  containerCardapio.innerHTML = `
    <div class="col-12">
      <div class="alert alert-danger text-center mb-0">${mensagem}</div>
    </div>
  `;
}

function renderizarCards(itens) {
  if (!itens || itens.length === 0) {
    renderizarErro('Nenhum item encontrado para esse filtro ou busca.');
    return;
  }

  containerCardapio.innerHTML = itens.slice(0, 12).map(item => {
    const preco = gerarPrecoSimulado(item.idMeal);
    const categoria = item.strCategory || 'Especial';
    const origem = item.strArea ? ` • ${item.strArea}` : '';
    const nomeSeguro = item.strMeal.replace(/'/g, "\\'");

    return `
      <div class="col-12 col-sm-6 col-lg-3">
        <div class="card h-100 shadow-sm border-0">
          <img
            src="${item.strMealThumb}"
            class="card-img-top"
            alt="${item.strMeal}"
            style="height: 190px; object-fit: cover;"
            loading="lazy"
          >
          <div class="card-body d-flex flex-column">
            <span class="badge bg-light text-dark border align-self-start mb-2">
              ${categoria}${origem}
            </span>
            <h5 class="card-title fw-bold fs-6">${item.strMeal}</h5>
            <p class="card-text text-muted small flex-grow-1">
              ${item.strInstructions ? item.strInstructions.slice(0, 85) + '...' : 'Preparo especial da casa.'}
            </p>
            <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
              <span class="fs-6 fw-bolder text-danger">${formatarMoeda(preco)}</span>
              <button
                type="button"
                class="btn btn-danger btn-sm rounded-pill px-3"
                onclick="adicionarAoCarrinho('${item.idMeal}', '${nomeSeguro}', ${preco}, '${item.strMealThumb}')"
              >
                <i class="bi bi-plus-lg"></i> Adicionar
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ==========================================
// LÓGICA DO CARRINHO
// ==========================================

function adicionarAoCarrinho(id, nome, preco, imagem) {
  const existente = carrinho.find(item => item.id === id);
  if (existente) {
    existente.qtd++;
  } else {
    carrinho.push({ id, nome, preco, imagem, qtd: 1 });
  }
  atualizarCarrinho();
}

function alterarQtd(id, delta) {
  const item = carrinho.find(i => i.id === id);
  if (!item) return;

  item.qtd += delta;
  if (item.qtd <= 0) {
    carrinho = carrinho.filter(i => i.id !== id);
  }
  atualizarCarrinho();
}

function calcularTotal() {
  return carrinho.reduce((acc, item) => acc + (item.preco * item.qtd), 0);
}

function atualizarCarrinho() {
  localStorage.setItem('bizu_carrinho', JSON.stringify(carrinho));

  const totalQtd = carrinho.reduce((acc, item) => acc + item.qtd, 0);
  cartCount.textContent = totalQtd;

  const listaEl = document.getElementById('carrinho-itens');
  const totalEl = document.getElementById('carrinho-total');
  const btnPix = document.getElementById('btn-finalizar-pix');

  if (carrinho.length === 0) {
    listaEl.innerHTML = '<p class="text-muted text-center mt-5">Sua sacola está vazia.</p>';
    totalEl.textContent = 'R$ 0,00';
    btnPix.disabled = true;
    return;
  }

  btnPix.disabled = false;
  totalEl.textContent = formatarMoeda(calcularTotal());

  listaEl.innerHTML = carrinho.map(item => `
    <div class="d-flex align-items-center gap-2 border-bottom py-2">
      <img src="${item.imagem}" alt="${item.nome}" class="rounded" style="width: 55px; height: 55px; object-fit: cover;">
      <div class="flex-grow-1">
        <h6 class="mb-0 fs-6 fw-semibold">${item.nome}</h6>
        <small class="text-danger fw-bold">${formatarMoeda(item.preco * item.qtd)}</small>
      </div>
      <div class="btn-group btn-group-sm">
        <button class="btn btn-outline-secondary" onclick="alterarQtd('${item.id}', -1)">-</button>
        <span class="btn btn-light disabled text-dark fw-bold">${item.qtd}</span>
        <button class="btn btn-outline-secondary" onclick="alterarQtd('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join('');
}

// ==========================================
// GERADOR DE PIX (PADRÃO BACEN + API QR CODE)
// ==========================================

function montarCampoPix(id, valor) {
  const tamanho = String(valor.length).padStart(2, '0');
  return `${id}${tamanho}${valor}`;
}

function calcularCRC16(payload) {
  let crc = 0xFFFF;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
    }
  }
  return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
}

function gerarPayloadPix(valor) {
  const valorFormatado = valor.toFixed(2);
  const gui = montarCampoPix('00', 'br.gov.bcb.pix');
  const chave = montarCampoPix('01', PIX_CONFIG.chave);
  const infoConta = montarCampoPix('26', gui + chave);

  const payloadSemCRC =
    montarCampoPix('00', '01') +
    infoConta +
    montarCampoPix('52', '0000') +
    montarCampoPix('53', '986') +
    montarCampoPix('54', valorFormatado) +
    montarCampoPix('58', 'BR') +
    montarCampoPix('59', PIX_CONFIG.nome) +
    montarCampoPix('60', PIX_CONFIG.cidade) +
    montarCampoPix('62', montarCampoPix('05', 'BIZU')) +
    '6304';

  return payloadSemCRC + calcularCRC16(payloadSemCRC);
}

function abrirPagamentoPix() {
  const total = calcularTotal();
  const payloadPix = gerarPayloadPix(total);

  // API gratuita que transforma o texto do Pix em imagem de QR Code
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(payloadPix)}`;

  document.getElementById('pix-valor').textContent = formatarMoeda(total);
  document.getElementById('pix-qrcode').src = qrUrl;
  document.getElementById('pix-copia-cola').value = payloadPix;

  // Fecha o carrinho e abre o modal do Pix
  const offcanvasEl = document.getElementById('carrinhoOffcanvas');
  const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
  if (offcanvas) offcanvas.hide();

  const modalPix = new bootstrap.Modal(document.getElementById('modalPix'));
  modalPix.show();
}

function copiarCodigoPix() {
  const input = document.getElementById('pix-copia-cola');
  input.select();
  navigator.clipboard.writeText(input.value);
  alert('Código Pix copiado!');
}

function confirmarPagamento() {
  carrinho = [];
  atualizarCarrinho();

  const modalEl = document.getElementById('modalPix');
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();

  alert('Pedido confirmado! Já estamos preparando seu lanche.');
}

// ==========================================
// CARREGAMENTO DO CARDÁPIO (SEU CÓDIGO ORIGINAL)
// ==========================================

async function carregarCategorias() {
  try {
    const resposta = await fetch(`${BASE_URL}/categories.php`);
    const dados = await resposta.json();

    if (dados.categories) {
      dados.categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.strCategory;
        option.textContent = cat.strCategory;
        selectCategoria.appendChild(option);
      });
    }
  } catch (erro) {
    console.error('Erro ao carregar categorias:', erro);
  }
}

async function carregarCardapio({ termo = '', categoria = '' } = {}) {
  containerCardapio.innerHTML = `
    <div class="col-12 text-center py-4">
      <div class="spinner-border text-danger" role="status"></div>
      <p class="mt-2 text-muted">Atualizando cardápio...</p>
    </div>
  `;

  try {
    let url = `${BASE_URL}/search.php?s=`;

    if (termo.trim() !== '') {
      url = `${BASE_URL}/search.php?s=${encodeURIComponent(termo.trim())}`;
    } else if (categoria !== '') {
      url = `${BASE_URL}/filter.php?c=${encodeURIComponent(categoria)}`;
    }

    const resposta = await fetch(url);
    const dados = await resposta.json();
    const meals = dados.meals || [];

    const normalizados = meals.map(m => ({
      ...m,
      strCategory: m.strCategory || categoria || 'Especial'
    }));

    renderizarCards(normalizados);
  } catch (erro) {
    renderizarErro('Não foi possível carregar o cardápio no momento.');
    console.error('Erro ao buscar API:', erro);
  }
}

inputBusca.addEventListener('input', (e) => {
  clearTimeout(timeoutBusca);
  const valor = e.target.value;
  timeoutBusca = setTimeout(() => {
    selectCategoria.value = '';
    carregarCardapio({ termo: valor });
  }, 300);
});

selectCategoria.addEventListener('change', (e) => {
  inputBusca.value = '';
  carregarCardapio({ categoria: e.target.value });
});

carregarCategorias();
carregarCardapio();
atualizarCarrinho();
// ==========================================
// SISTEMA DE LOGIN E CADASTRO
// ==========================================

// Alternar entre login e cadastro

function alternarFormulario(tipo) {

    const formLogin = document.getElementById('form-login');
    const formCadastro = document.getElementById('form-cadastro');

    const abaLogin = document.getElementById('aba-login');
    const abaCadastro = document.getElementById('aba-cadastro');

    document.getElementById('mensagem-login').innerHTML = '';

    if (tipo === 'login') {

        formLogin.classList.remove('d-none');
        formCadastro.classList.add('d-none');

        abaLogin.classList.add('active');
        abaCadastro.classList.remove('active');

    } else {

        formCadastro.classList.remove('d-none');
        formLogin.classList.add('d-none');

        abaCadastro.classList.add('active');
        abaLogin.classList.remove('active');

    }
}


// Recuperar usuários cadastrados

function obterUsuarios() {

    return JSON.parse(localStorage.getItem('bizu_usuarios')) || [];

}


// ==========================================
// CADASTRO
// ==========================================

document.getElementById('form-cadastro')
.addEventListener('submit', function(e) {

    e.preventDefault();

    const nome = document.getElementById('cadastro-nome').value.trim();
    const telefone = document.getElementById('cadastro-telefone').value.trim();
    const email = document.getElementById('cadastro-email').value.trim().toLowerCase();
    const senha = document.getElementById('cadastro-senha').value;
    const endereco = document.getElementById('cadastro-endereco').value.trim();

    const mensagem = document.getElementById('mensagem-login');

    const usuarios = obterUsuarios();

    // Verificar se o e-mail já existe

    const usuarioExiste = usuarios.some(usuario => usuario.email === email);

    if (usuarioExiste) {

        mensagem.innerHTML = `
            <div class="alert alert-warning">
                Este e-mail já está cadastrado.
            </div>
        `;

        return;
    }

    // Criar usuário

    const novoUsuario = {
        id: Date.now(),
        nome,
        telefone,
        endereco,
        email,
        senha
    };

    usuarios.push(novoUsuario);

    localStorage.setItem('bizu_usuarios', JSON.stringify(usuarios));

    mensagem.innerHTML = `
        <div class="alert alert-success">
            Cadastro realizado com sucesso!
            Agora você pode entrar.
        </div>
    `;

    document.getElementById('form-cadastro').reset();

    setTimeout(() => {

        alternarFormulario('login');

        document.getElementById('login-email').value = email;

    }, 1200);

});


// ==========================================
// LOGIN
// ==========================================

document.getElementById('form-login')
.addEventListener('submit', function(e) {

    e.preventDefault();

    const email = document.getElementById('login-email').value.trim().toLowerCase();

    const senha = document.getElementById('login-senha').value;

    const mensagem = document.getElementById('mensagem-login');

    const usuarios = obterUsuarios();

    // Verificar usuário

    const usuario = usuarios.find(usuario =>
        usuario.email === email && usuario.senha === senha
    );

    if (!usuario) {

        mensagem.innerHTML = `
            <div class="alert alert-danger">
                E-mail ou senha incorretos.
            </div>
        `;

        return;
    }

    // Salvar sessão

    localStorage.setItem('bizu_usuario_logado', JSON.stringify({
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        telefone: usuario.telefone
    }));

    mensagem.innerHTML = `
        <div class="alert alert-success">
            Bem-vindo(a), ${usuario.nome}!
        </div>
    `;

    atualizarBotaoLogin();

    document.getElementById('form-login').reset();

    setTimeout(() => {

        const modal = bootstrap.Modal.getInstance(
            document.getElementById('modalLogin')
        );

        if (modal) modal.hide();

    }, 1000);

});


// ==========================================
// ATUALIZAR BOTÃO DA NAVBAR
// ==========================================

function atualizarBotaoLogin() {

    const botao = document.querySelector('.btn-login');

    const usuario = JSON.parse(
        localStorage.getItem('bizu_usuario_logado')
    );

    if (usuario) {

        botao.innerHTML = `
            <i class="bi bi-person-check-fill me-1"></i>
            Olá, ${usuario.nome.split(' ')[0]}
        `;

    } else {

        botao.innerHTML = `
            <i class="bi bi-person-circle me-1"></i>
            Entrar / Cadastrar
        `;

    }

}


// ==========================================
// VERIFICAR LOGIN AO ABRIR O SITE
// ==========================================

atualizarBotaoLogin();