const themeBtn = document.querySelector('#theme-toggle');
const body = document.body;

// Función para actualizar el icono según el tema
function updateIcon() {
    if (body.classList.contains('dark-mode')) {
        themeBtn.textContent = '☀️'; // Sol para volver a claro
    } else {
        themeBtn.textContent = '🌙'; // Luna para volver a oscuro
    }
}

// Cargar preferencia guardada
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    updateIcon();
}

themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
    updateIcon(); // Cambia el icono al pulsar
});