// Seleciona a navbar
const navbar = document.querySelector(".navbar");

// Adiciona um evento de 'scroll' (rolagem) na janela
window.addEventListener("scroll", () => {
  // Verifica se a posição de rolagem vertical é maior que 50 pixels
  if (window.scrollY > 50) {
    // Se for, adiciona a classe que deixa a navbar escura e remove a transparente
    navbar.classList.add("navbar-scrolled");
    navbar.classList.remove("navbar-transparente");
  } else {
    // Se não, remove a classe escura e adiciona a transparente
    navbar.classList.remove("navbar-scrolled");
    navbar.classList.add("navbar-transparente");
  }
});
