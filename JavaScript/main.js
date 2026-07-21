function openTab(evt, tabId) {
    // 1. Quitamos la clase 'active' de todos los contenidos y botones
    document.querySelectorAll('.tabcontent, .tablinks').forEach(el => {
        el.classList.remove('active');
    });

    // 2. Agregamos la clase 'active' solo al contenido y al botón clickeado
    document.getElementById(tabId).classList.add('active');
    evt.currentTarget.classList.add('active');
}