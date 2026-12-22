  /**
 * Alterna la visibilidad del menú de navegación móvil (site-nav).
 * Sincronizado con la clase '.navOpen' de tu archivo style.css.
 */
function cambiarClase() {
    const cambio = document.getElementById('site-nav');
    
    // 🛠️ OPTIMIZACIÓN: Verificación de seguridad antes de ejecutar el toggle
    if (cambio) {
        cambio.classList.toggle('navOpen');
    }
}

