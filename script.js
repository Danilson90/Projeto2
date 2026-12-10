const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

const containerCardapio = document.getElementById('lista-cardapio');
const selectCategoria = document.getElementById('filtro-categoria');
const inputBusca = document.getElementById('busca-lanche');
const cartCount = document.getElementById('cart-count');

let totalItens = 0;
let timeoutBusca = null;

// Gera um preço simulado determinístico a partir do ID do item
function gerarPrecoSimulado(id) {
  const num = Number(id) || 10;
  const valor = 18.9 + (num % 28) + ((num % 9) * 0.5);
  return Number(valor.toFixed(2));
}

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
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
                onclick="adicionarAoCarrinho()"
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

    // Quando filtra por categoria, /filter.php não retorna strInstructions; preenche categoria no objeto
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

function adicionarAoCarrinho() {
  totalItens++;
  cartCount.textContent = totalItens;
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









//################################################################################################//








