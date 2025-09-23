#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const browser = process.argv[2];
if (!browser || !['chromium', 'firefox'].includes(browser)) {
    console.error('Usage: node validate-manifest.js [chromium|firefox]');
    process.exit(1);
}

const manifestPath = path.join(__dirname, '..', browser, 'manifest.json');

try {
    console.log(`Validating ${browser} manifest...`);
    
    // Check if manifest exists
    if (!fs.existsSync(manifestPath)) {
        throw new Error(`Manifest not found at ${manifestPath}`);
    }
    
    // Parse manifest
    const manifestContent = fs.readFileSync(manifestPath, 'utf8');
    const manifest = JSON.parse(manifestContent);
    
    // Validate basic structure
    validateBasicStructure(manifest, browser);
    
    // Validate files exist
    validateFilesExist(manifest, browser);
    
    // Validate locales
    validateLocales(manifest, browser);
    
    console.log(`✅ ${browser} manifest validation passed`);
    
} catch (error) {
    console.error(`❌ ${browser} manifest validation failed:`);
    console.error(error.message);
    process.exit(1);
}

function validateBasicStructure(manifest, browser) {
    const expectedVersion = browser === 'chromium' ? 3 : 2;
    
    if (manifest.manifest_version !== expectedVersion) {
        throw new Error(`Expected manifest_version ${expectedVersion}, got ${manifest.manifest_version}`);
    }
    
    if (!manifest.name || !manifest.version || !manifest.description) {
        throw new Error('Missing required fields: name, version, or description');
    }
    
    if (manifest.version !== '1.0.1') {
        throw new Error(`Expected version 1.0.1, got ${manifest.version}`);
    }
    
    // Check localization
    if (manifest.name !== '__MSG_extensionName__') {
        throw new Error('Name should use localization: __MSG_extensionName__');
    }
    
    // Check permissions
    const expectedPermissions = ['activeTab', 'storage'];
    if (!manifest.permissions || !manifest.permissions.every(p => expectedPermissions.includes(p))) {
        throw new Error(`Invalid permissions. Expected: ${expectedPermissions.join(', ')}`);
    }
    
    // Browser-specific validation
    if (browser === 'chromium') {
        if (!manifest.action || !manifest.background?.service_worker) {
            throw new Error('Chrome manifest missing action or service_worker');
        }
    } else {
        if (!manifest.browser_action || !manifest.background?.scripts) {
            throw new Error('Firefox manifest missing browser_action or background scripts');
        }
    }
}

function validateFilesExist(manifest, browser) {
    const basePath = path.join(__dirname, '..', browser);
    
    // Check background script
    const bgScript = browser === 'chromium' 
        ? manifest.background.service_worker
        : manifest.background.scripts[0];
    
    if (!fs.existsSync(path.join(basePath, bgScript))) {
        throw new Error(`Background script not found: ${bgScript}`);
    }
    
    // Check content scripts
    if (manifest.content_scripts) {
        for (const cs of manifest.content_scripts) {
            for (const script of cs.js || []) {
                if (!fs.existsSync(path.join(basePath, script))) {
                    throw new Error(`Content script not found: ${script}`);
                }
            }
        }
    }
    
    // Check popup
    const popup = browser === 'chromium' 
        ? manifest.action?.default_popup
        : manifest.browser_action?.default_popup;
    
    if (popup && !fs.existsSync(path.join(basePath, popup))) {
        throw new Error(`Popup file not found: ${popup}`);
    }
    
    // Check icons
    const iconSets = [manifest.icons];
    if (browser === 'chromium' && manifest.action?.default_icon) {
        iconSets.push(manifest.action.default_icon);
    }
    if (browser === 'firefox' && manifest.browser_action?.default_icon) {
        iconSets.push(manifest.browser_action.default_icon);
    }
    
    for (const iconSet of iconSets) {
        if (iconSet) {
            for (const [size, iconPath] of Object.entries(iconSet)) {
                if (!fs.existsSync(path.join(basePath, iconPath))) {
                    throw new Error(`Icon not found: ${iconPath} (${size}px)`);
                }
            }
        }
    }
}

function validateLocales(manifest, browser) {
    const basePath = path.join(__dirname, '..', browser);
    const localesPath = path.join(basePath, '_locales');
    
    if (!manifest.default_locale) {
        throw new Error('Missing default_locale');
    }
    
    if (!fs.existsSync(localesPath)) {
        throw new Error('_locales directory not found');
    }
    
    // Check default locale exists
    const defaultLocalePath = path.join(localesPath, manifest.default_locale, 'messages.json');
    if (!fs.existsSync(defaultLocalePath)) {
        throw new Error(`Default locale messages.json not found: ${manifest.default_locale}`);
    }
    
    // Validate messages structure
    const messages = JSON.parse(fs.readFileSync(defaultLocalePath, 'utf8'));
    const requiredMessages = ['extensionName', 'extensionDescription', 'actionTitle'];
    
    for (const msg of requiredMessages) {
        if (!messages[msg] || !messages[msg].message) {
            throw new Error(`Missing required message: ${msg}`);
        }
    }
    
    console.log(`📍 Validated locales: ${fs.readdirSync(localesPath).join(', ')}`);
}

console.log('Manifest validation complete.');
