// O checkout é ligado por produto; aqui o botão só confirma o clique.
document.querySelectorAll('button.cta').forEach((b) => {
  b.addEventListener('click', () => { b.textContent = 'Quero começar'; });
});
