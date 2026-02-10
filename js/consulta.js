document.getElementById('btnPesquisar').addEventListener('click', function () {
  
  const pesquisa = document.getElementById('campoPesquisa').value.toLowerCase();
  const resultado = document.getElementById('resultado');
  const mensagemNenhum = document.getElementById('mensagemNenhum');

  // Limpa resultados anteriores
  resultado.innerHTML = '';
  mensagemNenhum.classList.add('d-none');

  if (pesquisa === 'notebook') {

    resultado.innerHTML = `
      <ul class="list-group" id="listaProdutos">
        <li class="list-group-item">
          <strong>Notebook Dell Inspiron</strong> - 16GB RAM
        </li>
        <li class="list-group-item">
          <strong>Notebook Lenovo ThinkPad</strong> - 32GB RAM
        </li>
      </ul>
    `;

  } else {
    mensagemNenhum.classList.remove('d-none');
  }
});
