// background.js

// Compatibilidad: usar 'chrome' si 'browser' no está disponible (para Chromium)
const browserAPI = (typeof browser !== 'undefined') ? browser : chrome;

// Escucha mensajes desde el content script para determinar la URL de destino
browserAPI.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "getTargetUrl") {
        try {
            // Validar que la URL sea válida
            if (!message.url || typeof message.url !== 'string') {
                sendResponse({ targetUrl: null, error: 'Invalid URL provided' });
                return false;
            }
            
            const targetUrl = determineTargetUrl(message.url);
            sendResponse({ targetUrl: targetUrl, error: null });
        } catch (error) {
            console.error('Error processing getTargetUrl:', error);
            sendResponse({ targetUrl: null, error: 'Failed to process URL' });
        }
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
        // Validar formato básico de URL
        if (!url || typeof url !== 'string') {
            throw new Error('Invalid URL format');
        }
        
        const urlObj = new URL(url);
        const hostname = urlObj.hostname;
        const pathname = urlObj.pathname;
        
        // Validar que sea HTTP/HTTPS
        if (!['http:', 'https:'].includes(urlObj.protocol)) {
            return null;
        }
        
        // Caso 1: Estamos en un repositorio de GitHub (ej. https://github.com/usuario/repo)
        if (hostname === 'github.com') {
            const pathParts = pathname.split('/').filter(p => p && p.trim());
            
            if (pathParts.length >= 2) {
                const user = pathParts[0];
                const repo = pathParts[1];
                
                // Validar nombres de usuario y repositorio (básico)
                if (isValidGitHubName(user) && isValidGitHubName(repo)) {
                    const afterRepo = pathParts.slice(2);
                    // Mapeo avanzado: preservar subrutas de carpetas/archivos cuando sea posible
                    if (afterRepo.length >= 2 && (afterRepo[0] === 'tree' || afterRepo[0] === 'blob')) {
                        const type = afterRepo[0];
                        const branch = afterRepo[1];
                        const subPath = afterRepo.slice(2).join('/');
                        const pagesBase = repo === `${user}.github.io` 
                            ? `https://${user}.github.io`
                            : `https://${user}.github.io/${repo}`;

                        if (subPath) {
                            if (type === 'tree') {
                                // Carpeta → carpeta en Pages (servirá index.html si existe)
                                targetUrl = `${pagesBase}/${subPath.replace(/^\//,'')}/`;
                            } else {
                                // Archivo → mismo archivo en Pages
                                targetUrl = `${pagesBase}/${subPath.replace(/^\//,'')}`;
                            }
                        } else {
                            // Sin subruta tras branch
                            targetUrl = `${pagesBase}/`;
                        }
                    } else {
                        // Caso especial: repositorio principal de GitHub Pages (user.github.io)
                        if (repo === `${user}.github.io`) {
                            targetUrl = `https://${user}.github.io/`;
                        } else {
                            // Repositorio normal de proyecto
                            targetUrl = `https://${user}.github.io/${repo}/`;
                        }
                    }
                }
            }
        }
        // Caso 2: Estamos en GitHub Pages (ej. https://usuario.github.io/repo)
        else if (hostname.endsWith('.github.io') && hostname.split('.').length === 3) {
            const parts = hostname.split('.');
            const user = parts[0];
            
            if (isValidGitHubName(user)) {
                const pathParts = pathname.split('/').filter(p => p && p.trim());
                
                const DEFAULT_BRANCH = 'main';
                if (pathParts.length >= 1) {
                    // Caso 2a: https://usuario.github.io/repositorio[/subruta]
                    const repo = pathParts[0];
                    const subPath = pathParts.slice(1).join('/');
                    if (isValidGitHubName(repo)) {
                        if (subPath) {
                            // Heurística: si parece archivo con extensión, usar blob; si no, tree
                            const looksLikeFile = /\.[a-z0-9]{1,8}$/i.test(subPath);
                            const kind = looksLikeFile ? 'blob' : 'tree';
                            targetUrl = `https://github.com/${user}/${repo}/${kind}/${DEFAULT_BRANCH}/${subPath}`;
                        } else {
                            targetUrl = `https://github.com/${user}/${repo}`;
                        }
                    }
                } else {
                    // Caso 2b: https://usuario.github.io/ (página principal)
                    targetUrl = `https://github.com/${user}/${user}.github.io`;
                }
            }
        }
        
    } catch (e) {
        console.error("Error al analizar la URL:", e);
        return null;
    }
    
    return targetUrl;
}

/**
 * Valida si un nombre es válido para GitHub (usuario o repositorio)
 * @param {string} name - El nombre a validar
 * @returns {boolean} - Si el nombre es válido
 */
function isValidGitHubName(name) {
    if (!name || typeof name !== 'string') return false;
    
    // GitHub usernames: alphanumeric and hyphens only
    // GitHub repo names: alphanumeric, hyphens, dots, and underscores
    // - Cannot start or end with hyphens
    // - Cannot have consecutive hyphens
    // - Must be reasonable length (1-100 characters for repos)
    const regex = /^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,98}[a-zA-Z0-9])?$/;
    return regex.test(name) && !name.includes('--');
}

// Función para abrir la URL (siempre en la misma pestaña para swap instantáneo)
async function openTargetUrl(currentTab, targetUrl) {
    if (!targetUrl || !currentTab) {
        console.error('Invalid parameters for openTargetUrl');
        return;
    }
    
    try {
        // Validar URL antes de abrir
        new URL(targetUrl);
        
        // Swap instantáneo: siempre en la misma pestaña
        await browserAPI.tabs.update(currentTab.id, { url: targetUrl });
    } catch (error) {
        console.error('Error opening target URL:', error);
    }
}

/**
 * Obtiene la configuración almacenada
 * @returns {Promise<Object>} - La configuración del usuario
 */
async function getStorageSettings() {
    try {
        const result = await browserAPI.storage.sync.get(['openInNewTab']);
        return {
            openInNewTab: result.openInNewTab === true // default to false (same tab)
        };
    } catch (error) {
        console.error('Error getting settings:', error);
        return { openInNewTab: false }; // default to same tab for true "swap"
    }
}

// Escuchar cuando se haga clic en el icono de la barra de herramientas
// Nota: Con popup habilitado, este listener solo se ejecutará si no hay popup
// Se mantiene como fallback
const actionAPI = browserAPI.action || browserAPI.browserAction;
if (actionAPI && actionAPI.onClicked) {
    actionAPI.onClicked.addListener(async (tab) => {
        try {
            // Validar que tenemos información de la pestaña
            if (!tab || !tab.url) {
                console.error('Invalid tab information');
                return;
            }
            
            // Determinar la URL de destino basada en la URL actual de la pestaña
            const currentUrl = tab.url;
            const targetUrl = determineTargetUrl(currentUrl);
            
            if (targetUrl) {
                await openTargetUrl(tab, targetUrl);
            } else {
                console.log('No target URL found for:', currentUrl);
            }
        } catch (error) {
            console.error('Error handling action click:', error);
        }
    });
} else {
    console.warn("No se pudo registrar el listener para el clic del icono de la barra de herramientas.");
}
