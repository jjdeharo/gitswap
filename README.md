# GitSwap

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
[![Chrome Web Store](https://img.shields.io/badge/Chrome-Web%20Store-green.svg)](https://chromewebstore.google.com/detail/gitswap/amjgpclcdgafkgonkclbfhnepkelplid?hl=es)
[![Firefox Add-ons](https://img.shields.io/badge/Firefox-Add--ons-orange.svg)](https://addons.mozilla.org/es-ES/firefox/addon/gitswap/)

A browser extension that makes it effortless to switch between GitHub repositories and their corresponding GitHub Pages websites.

[English](#english) | [Español](#español)

---

## English

### 🚀 Features

- **Instant Swap**: One-click instant navigation between GitHub repositories and their GitHub Pages sites
- **Smart Detection**: Automatically detects when you're on a compatible GitHub page  
- **Multiple Access Methods**: Browser button and keyboard shortcuts (Alt+G, Ctrl+Shift+G)
- **True Swap Behavior**: Always navigates in the same tab for authentic page swapping
- **Visual Feedback**: Subtle notifications confirm successful navigation
- **Privacy-First**: No data collection, all processing happens locally
- **Cross-Browser**: Available for Chrome/Chromium and Firefox
- **Internationalization**: Supports English and Spanish

### 📖 How It Works

GitSwap intelligently converts between these URL patterns:

- **Repository → GitHub Pages**: `github.com/user/repo` → `user.github.io/repo`
- **GitHub Pages → Repository**: `user.github.io/repo` → `github.com/user/repo`
- **User Pages**: Handles both project sites and main user/organization pages

### 🛠️ Installation

#### Chrome/Chromium
1. Download the latest release or build from source
2. Open `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the `chromium/` folder

#### Firefox
1. Download the latest release or build from source
2. Open `about:debugging`
3. Click "This Firefox"
4. Click "Load Temporary Add-on"
5. Select the `manifest.json` file from the `firefox/` folder

### 💻 Development

#### Prerequisites
- Node.js 14+ (for validation scripts)
- Chrome/Chromium or Firefox for testing

#### Setup
```bash
git clone https://github.com/username/gitswap.git
cd gitswap

# Validate manifests
npm run validate

# Test manually using test cases
npm test
```

#### Project Structure
```
gitswap/
├── chromium/              # Chrome extension files
│   ├── manifest.json      # Chrome Manifest V3
│   ├── popup.html         # Extension popup UI
│   ├── popup.js           # Popup functionality
│   ├── src/
│   │   ├── background.js  # Service worker
│   │   └── content.js     # Content script
│   ├── icons/             # Extension icons
│   └── _locales/          # Internationalization
├── firefox/               # Firefox extension files
│   ├── manifest.json      # Firefox Manifest V2
│   └── [same structure]
├── store-assets/          # Store submission materials
├── scripts/               # Build and validation scripts
└── docs/                  # Documentation
```

### 🧪 Testing

Run the validation suite:
```bash
npm run validate
```

For manual testing, see [`test-urls.md`](test-urls.md) for comprehensive test cases.

### 📦 Building

```bash
# Build both extensions
npm run build

# Package for distribution
npm run package
```

### 🗒️ Release Notes

- 1.0.1: Preserve subfolders and files when switching between GitHub repo and GitHub Pages (supports tree/blob paths). No permission changes. See CHANGELOG.md for details.

### 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly using the provided test cases
5. Submit a pull request

### 📄 Privacy Policy

GitSwap is designed with privacy in mind:
- ✅ No data collection or tracking
- ✅ No external servers or analytics
- ✅ All processing happens locally
- ✅ Limited permissions (GitHub domains only)

See [PRIVACY.md](PRIVACY.md) for full details.

### 📝 License

This project is licensed under the GNU General Public License v3.0 - see the [LICENSE](LICENSE) file for details.

---

## Español

### 🚀 Características

- **Intercambio Instantáneo**: Navegación instantánea de un clic entre repositorios de GitHub y sus sitios de GitHub Pages
- **Detección Inteligente**: Detecta automáticamente cuando estás en una página compatible de GitHub
- **Múltiples Métodos de Acceso**: Botón del navegador y atajos de teclado (Alt+G, Ctrl+Shift+G)
- **Comportamiento de Swap Auténtico**: Siempre navega en la misma pestaña para un verdadero intercambio de páginas
- **Retroalimentación Visual**: Notificaciones sutiles confirman la navegación exitosa
- **Privacidad Primero**: Sin recolección de datos, todo el procesamiento ocurre localmente
- **Multi-navegador**: Disponible para Chrome/Chromium y Firefox
- **Internacionalización**: Soporta inglés y español

### 📖 Cómo Funciona

GitSwap convierte inteligentemente entre estos patrones de URL:

- **Repositorio → GitHub Pages**: `github.com/usuario/repo` → `usuario.github.io/repo`
- **GitHub Pages → Repositorio**: `usuario.github.io/repo` → `github.com/usuario/repo`
- **Páginas de Usuario**: Maneja tanto sitios de proyecto como páginas principales de usuario/organización

### 🛠️ Instalación

#### Chrome/Chromium
1. Descarga la última versión o compila desde el código fuente
2. Abre `chrome://extensions/`
3. Habilita "Modo de desarrollador"
4. Haz clic en "Cargar extensión sin empaquetar" y selecciona la carpeta `chromium/`

#### Firefox
1. Descarga la última versión o compila desde el código fuente
2. Abre `about:debugging`
3. Haz clic en "Este Firefox"
4. Haz clic en "Cargar complemento temporal"
5. Selecciona el archivo `manifest.json` de la carpeta `firefox/`

### 💻 Desarrollo

Consulta la sección en inglés para instrucciones detalladas de desarrollo.

### 🤝 Contribuir

¡Las contribuciones son bienvenidas! Por favor lee las pautas de contribución y envía un pull request.

### 📝 Licencia

Este proyecto está licenciado bajo la Licencia Pública General de GNU v3.0 - consulta el archivo [LICENSE](LICENSE) para más detalles.

---

## 🗒️ Notas de la Versión

- 1.0.1: Ahora se preservan subcarpetas y archivos al cambiar entre el repositorio de GitHub y GitHub Pages (soporte de rutas tree/blob). Sin cambios de permisos. Consulta CHANGELOG.md para más información.

## 📞 Support

- **Bug Reports**: [GitHub Issues](https://github.com/jjdeharo/gitswap/issues)
- **Feature Requests**: [GitHub Discussions](https://github.com/jjdeharo/gitswap/discussions)
- **Documentation**: [Wiki](https://github.com/jjdeharo/gitswap/wiki)

## 🌟 Star History

If you find GitSwap useful, please give it a star ⭐ on GitHub!
