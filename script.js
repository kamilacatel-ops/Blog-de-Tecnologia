// Seleciona o botão de modo escuro
const toggleButton = document.getElementById('toggle-dark-mode');

// Adiciona o evento de clique para alternar o tema do blog
toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Adiciona interação aos botões de "Ler mais" nos cards
const readButtons = document.querySelectorAll('.read-btn');

readButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
        // Encontra o título do card correspondente ao botão clicado
        const cardTitle = event.target.parentElement.querySelector('h2').textContent;
        alert(`Você clicou para ler mais sobre: "${cardTitle}". Conteúdo completo em breve!`);
    });
});