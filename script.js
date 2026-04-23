const icons = document.querySelectorAll('.fun-icon');
        const btn = document.getElementById('btnAction');
        const title = document.getElementById('title');
        const input = document.getElementById('nameInput');

        icons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.filter = 'drop-shadow(0 0 15px currentColor)';
            });

            icon.addEventListener('mouseleave', () => {
                icon.style.filter = 'none';
            });

            icon.addEventListener('click', () => {
                icon.classList.toggle('active-spin');
                const som = new Audio('https://www.soundjay.com/buttons/sounds/button-4.mp3');
            });
        });

btn.addEventListener('click', () => {
const nome = input.value;
    if(nome === "") {
        alert("Por favor, digite seu nome primeiro!");
    } else {
                title.innerText = `Bem-vindo ao curso, ${nome}!`;
                title.style.color = "#ff4757";

                icons.forEach(icon => {
                    icon.style.transform = 'translateY(-50px) scale(1.2)';
                    setTimeout(() => {
                        icon.style.transform = 'translateY(0) scale(1)';
                    }, 500);
                });
            }
});