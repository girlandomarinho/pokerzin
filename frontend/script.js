const loginForm = document.getElementById("loginForm");
const cadastroForm = document.getElementById("cadastroForm");
const cadastroContainer = document.getElementById("cadastroContainer");
const loginContainer = document.getElementById("loginContainer");
const showCadastro = document.getElementById("showCadastro");
const showLogin = document.getElementById("showLogin");

// Exibir mensagens na tela
function showMessage(container, message, success = false) {
  let msgDiv = container.querySelector(".message");
  if (!msgDiv) {
    msgDiv = document.createElement("p");
    msgDiv.classList.add("message");
    container.appendChild(msgDiv);
  }
  msgDiv.textContent = message;
  msgDiv.style.color = success ? "lightgreen" : "red";
}

// Alternar entre login/cadastro
showCadastro.addEventListener("click", (e) => {
  e.preventDefault();
  loginContainer.classList.add("hidden");
  cadastroContainer.classList.remove("hidden");
});

showLogin.addEventListener("click", (e) => {
  e.preventDefault();
  cadastroContainer.classList.add("hidden");
  loginContainer.classList.remove("hidden");
});

// Login
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const login = document.getElementById("login").value.trim();
  const senha = document.getElementById("senha").value.trim();

  const response = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ login, senha })
  });

  const data = await response.json();
  showMessage(loginContainer, data.message, data.success);

  if (data.success) {
    localStorage.setItem("user", login); // salva usuário logado
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  }
});

// Cadastro
cadastroForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const novoLogin = document.getElementById("novoLogin").value.trim();
  const novaSenha = document.getElementById("novaSenha").value.trim();

  const response = await fetch("http://localhost:3000/cadastro", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ login: novoLogin, senha: novaSenha })
  });

  const data = await response.json();
  showMessage(cadastroContainer, data.message, data.success);
});