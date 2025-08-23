// content.js - Enhanced content script for better UX

// Compatibility layer for different browser APIs
const browserAPI = (typeof browser !== 'undefined') ? browser : chrome;

// Track if we've already processed this page
let isInitialized = false;
let isGitHubRelatedSite = false;

/**
 * Initialize the content script
 */
function init() {
    if (isInitialized) return;
    
    try {
        // Check if current page is GitHub-related
        isGitHubRelatedSite = checkIfGitHubRelated(window.location.href);
        
        if (isGitHubRelatedSite) {
            // Add visual indicators or prepare for enhanced functionality
            addPageIndicators();
            
            // Listen for keyboard shortcuts
            document.addEventListener('keydown', handleKeyboardShortcuts);
            
            // Send status to background script
            browserAPI.runtime.sendMessage({
                action: 'pageStatus',
                isGitHubRelated: true,
                url: window.location.href
            }).catch(error => {
                console.debug('Could not send message to background script:', error);
            });
        }
        
        isInitialized = true;
    } catch (error) {
        console.error('GitSwap content script initialization error:', error);
    }
}

/**
 * Check if current URL is GitHub-related
 * @param {string} url - The URL to check
 * @returns {boolean} - Whether the URL is GitHub-related
 */
function checkIfGitHubRelated(url) {
    try {
        const urlObj = new URL(url);
        const hostname = urlObj.hostname;
        
        return hostname === 'github.com' || 
               (hostname.endsWith('.github.io') && hostname.split('.').length === 3);
    } catch (error) {
        return false;
    }
}

/**
 * Add subtle visual indicators for GitSwap functionality
 */
function addPageIndicators() {
    // Add a small, non-intrusive indicator that GitSwap is available
    const indicator = document.createElement('div');
    indicator.id = 'gitswap-indicator';
    indicator.style.cssText = `
        position: fixed;
        top: 10px;
        right: 10px;
        width: 4px;
        height: 4px;
        background: #28a745;
        border-radius: 50%;
        z-index: 10000;
        opacity: 0.7;
        pointer-events: none;
        transition: opacity 0.3s ease;
    `;
    
    // Add tooltip on hover (for parent elements)
    const tooltip = document.createElement('div');
    tooltip.style.cssText = `
        position: fixed;
        top: 20px;
        right: 10px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 11px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
        z-index: 10001;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease;
        white-space: nowrap;
    `;
    tooltip.textContent = 'GitSwap available - Click icon or press Alt+G';
    
    document.body.appendChild(indicator);
    document.body.appendChild(tooltip);
    
    // Show tooltip on hover over indicator area
    const hoverArea = document.createElement('div');
    hoverArea.style.cssText = `
        position: fixed;
        top: 5px;
        right: 5px;
        width: 14px;
        height: 14px;
        z-index: 9999;
        pointer-events: auto;
    `;
    
    hoverArea.addEventListener('mouseenter', () => {
        tooltip.style.opacity = '1';
    });
    
    hoverArea.addEventListener('mouseleave', () => {
        tooltip.style.opacity = '0';
    });
    
    document.body.appendChild(hoverArea);
    
    // Remove indicator after 3 seconds to avoid clutter
    setTimeout(() => {
        try {
            if (indicator.parentNode) indicator.parentNode.removeChild(indicator);
            if (tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
            if (hoverArea.parentNode) hoverArea.parentNode.removeChild(hoverArea);
        } catch (error) {
            // Ignore cleanup errors
        }
    }, 3000);
}

/**
 * Handle keyboard shortcuts
 * @param {KeyboardEvent} event - The keyboard event
 */
function handleKeyboardShortcuts(event) {
    // Alt+G or Ctrl+Shift+G to trigger GitSwap
    if ((event.altKey && event.key === 'g') || 
        (event.ctrlKey && event.shiftKey && event.key === 'G')) {
        
        event.preventDefault();
        triggerGitSwap();
    }
}

/**
 * Trigger GitSwap functionality
 */
async function triggerGitSwap() {
    try {
        const response = await browserAPI.runtime.sendMessage({
            action: 'getTargetUrl',
            url: window.location.href
        });
        
        if (response && response.targetUrl) {
            // Swap instantáneo: siempre en la misma pestaña
            window.location.href = response.targetUrl;
            
            // Show brief success indicator
            showNotification('Switching to ' + (response.targetUrl.includes('github.com') ? 'repository' : 'GitHub Pages'));
        } else {
            showNotification('No target found for this page', 'warning');
        }
    } catch (error) {
        console.error('Error triggering GitSwap:', error);
        showNotification('GitSwap error occurred', 'error');
    }
}

/**
 * Show a brief notification to the user
 * @param {string} message - The message to show
 * @param {string} type - The type of notification ('success', 'warning', 'error')
 */
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'error' ? '#dc3545' : type === 'warning' ? '#ffc107' : '#28a745'};
        color: ${type === 'warning' ? '#000' : '#fff'};
        padding: 8px 16px;
        border-radius: 6px;
        font-size: 14px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
        z-index: 10002;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        opacity: 0;
        transition: opacity 0.3s ease;
        pointer-events: none;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.opacity = '1';
    });
    
    // Remove after 2 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            try {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            } catch (error) {
                // Ignore cleanup errors
            }
        }, 300);
    }, 2000);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Reinitialize on navigation for single-page applications
let currentUrl = window.location.href;
const observer = new MutationObserver(() => {
    if (window.location.href !== currentUrl) {
        currentUrl = window.location.href;
        isInitialized = false;
        setTimeout(init, 100); // Small delay to ensure page is ready
    }
});

observer.observe(document, { subtree: true, childList: true });