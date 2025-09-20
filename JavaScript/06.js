let senha;

do {
  senha = prompt("Digite a senha correta:");
  if (senha !== "1234") {
    alert("Senha incorreta, tente novamente!");
  }
} while (senha !== "1234");

alert("Senha correta! Bem-vindo!");