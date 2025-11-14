document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (email && senha) {
    const demoNames = {
      "admin@escola.com": "Administrador",
      "fernanda@escola.com": "Fernanda (Enfermeira)",
      "roberto@escola.com": "Roberto (Médico)"
    };
    const nome = demoNames[email] || email.split('@')[0];
    localStorage.setItem('currentUserName', nome);

    showToast('Bem-vindo(a), ' + nome + '!', 'success', 2200);
    setTimeout(()=> { window.location.href = 'dashboard.html'; }, 800);
  } else {
    showToast('Preencha todos os campos corretamente!', 'error', 3500);
  }
});
