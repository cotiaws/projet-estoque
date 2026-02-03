document.getElementById('produtoForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const mensagem = document.getElementById('mensagem');
  mensagem.classList.remove('d-none');

  this.reset();
});
