// background.js

// Compatibilidad: usar 'chrome' si 'browser' no está disponible (para Chromium)
const browserAPI = (typeof browser !== 'undefined') ? browser : chrome;

// Escucha mensajes desde el content script para determinar la URL de destino
browserAPI.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "getTargetUrl") {
        // Usado por el content script o para otras consultas
        const targetUrl = determineTargetUrl(message.url);
        sendResponse({ targetUrl: targetUrl });
        // En Manifest V3, para respuestas asíncronas, se debe devolver true o usar Promise
        // Como aquí es síncrono, no es necesario.
        return false;
    }
});

/**
 * Determina la URL de destino basada en la URL actual.
 * @param {string} url - La URL actual.
 * @returns {string|null} - La URL de destino o null si no se puede determinar.
 */
function determineTargetUrl(url) {
    let targetUrl = null;
    
    try {
        const urlObj = new URL(url);
        const hostname = urlObj.hostname;
        const pathname = urlObj.pathname;
        
        // Caso 1: Estamos en un repositorio de GitHub (ej. https://github.com/usuario/repo)
        if (hostname === 'github.com') {
            const pathParts = pathname.split('/').filter(p => p); // Filtra partes vacías
            if (pathParts.length >= 2) {
                const user = pathParts[0];
                const repo = pathParts[1];
                // Asumimos formato estándar de GitHub Pages: https://usuario.github.io/repositorio
                targetUrl = `https://${user}.github.io/${repo}/`;
            }
        }
        // Caso 2: Estamos en GitHub Pages (ej. https://usuario.github.io/repo o https://usuario.github.io/)
        else if (hostname.endsWith('.github.io')) {
            const parts = hostname.split('.');
            const user = parts[0];
            const pathParts = pathname.split('/').filter(p => p);
            
            if (pathParts.length >= 1) {
                // Caso 2a: https://usuario.github.io/repositorio
                const repo = pathParts[0];
                targetUrl = `https://github.com/${user}/${repo}`;
            } else {
                // Caso 2b: https://usuario.github.io/ (página principal de usuario/organización)
                // Por convención, el repo suele llamarse igual que el sitio
                targetUrl = `https://github.com/${user}/${user}.github.io`;
            }
        }
        // Caso 3: Página personalizada que podría ser de GitHub Pages
        // Esta es más compleja y requeriría información adicional.
        // Por ahora, lo dejamos sin implementar.
        
    } catch (e) {
        console.error("Error al analizar la URL:", e);
    }
    
    return targetUrl;
}

// Función para abrir la URL en una nueva pestaña
function openTargetUrl(currentTab, targetUrl) {
    if (targetUrl) {
        // Siempre abrir en una nueva pestaña
        browserAPI.tabs.create({ url: targetUrl, openerTabId: currentTab.id });
    }
}

// Escuchar cuando se haga clic en el icono de la barra de herramientas
// La forma de acceder a esta acción cambia entre MV2 y MV3
// En MV2: browserAPI.browserAction.onClicked
// En MV3: browserAPI.action.onClicked
// Vamos a intentar ambas para compatibilidad
const actionAPI = browserAPI.action || browserAPI.browserAction;
if (actionAPI && actionAPI.onClicked) {
    actionAPI.onClicked.addListener((tab) => {
        // Determinar la URL de destino basada en la URL actual de la pestaña
        const currentUrl = tab.url;
        const targetUrl = determineTargetUrl(currentUrl);
        openTargetUrl(tab, targetUrl);
    });
} else {
    console.warn("No se pudo registrar el listener para el clic del icono de la barra de herramientas.");
}