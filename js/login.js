document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const usuario = document.getElementById('usuario').value;
  const senha = document.getElementById('senha').value;

  if (usuario === 'admin' && senha === '123') {
    window.location.href = 'dashboard.html';
  } else {
    document.getElementById('loginError').innerText =
      'Usuário ou senha inválidos';
  }
});
