# Contributing to GitSwap

Thank you for considering contributing to GitSwap! This document provides guidelines for contributing to the project.

## 🤝 How to Contribute

### Reporting Issues

1. **Search existing issues** first to avoid duplicates
2. **Use issue templates** when creating new issues
3. **Provide detailed information**:
   - Browser and version
   - Extension version
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable

### Suggesting Features

1. **Check existing discussions** and feature requests
2. **Open a GitHub Discussion** first to gauge interest
3. **Describe the use case** and potential implementation
4. **Consider privacy implications** and user experience

### Code Contributions

#### Getting Started

1. **Fork the repository**
2. **Clone your fork**:
   ```bash
   git clone https://github.com/yourusername/gitswap.git
   cd gitswap
   ```
3. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

#### Development Setup

1. **Install dependencies** (optional, for validation):
   ```bash
   npm install
   ```

2. **Load extension for testing**:
   - **Chrome**: Load `chromium/` folder as unpacked extension
   - **Firefox**: Load `firefox/manifest.json` as temporary add-on

3. **Run validation**:
   ```bash
   npm run validate
   ```

#### Making Changes

1. **Follow the existing code style**:
   - Use consistent indentation (2 spaces)
   - Follow JavaScript best practices
   - Add comments for complex logic
   - Use meaningful variable names

2. **Test thoroughly**:
   - Test on both Chrome and Firefox
   - Use the test cases in `test-urls.md`
   - Verify popup functionality
   - Test keyboard shortcuts
   - Check error handling

3. **Update documentation** if needed:
   - Update README.md for new features
   - Add new test cases if applicable
   - Update store descriptions if needed

#### Code Standards

- **No external dependencies** in extension code
- **Browser compatibility**: Support Chrome/Chromium and Firefox
- **Privacy first**: No data collection or external requests
- **Error handling**: Graceful failure for all operations
- **Accessibility**: Ensure UI is accessible
- **Performance**: Minimal impact on browser performance

#### Commit Guidelines

1. **Use clear commit messages**:
   ```bash
   feat: add keyboard shortcut support
   fix: handle invalid URLs gracefully
   docs: update installation instructions
   ```

2. **Keep commits focused** - one feature/fix per commit
3. **Include context** in commit descriptions

#### Pull Request Process

1. **Update your branch** with latest main:
   ```bash
   git checkout main
   git pull upstream main
   git checkout your-branch
   git rebase main
   ```

2. **Create a pull request** with:
   - Clear title and description
   - Reference related issues
   - List of changes made
   - Testing instructions

3. **Respond to feedback** promptly and professionally

## 📋 Development Guidelines

### Browser Compatibility

- **Chrome/Chromium**: Use Manifest V3 format
- **Firefox**: Use Manifest V2 format (until V3 is fully supported)
- **Test on both browsers** before submitting
- **Handle browser differences** gracefully

### Security Considerations

- **Validate all inputs** from web pages and user input
- **Use minimal permissions** required for functionality
- **No eval() or similar** dynamic code execution
- **Sanitize URLs** and handle malformed input
- **Follow browser security best practices**

### Internationalization

- **Use message files** for all user-facing text
- **Support existing languages** (English, Spanish)
- **Consider adding new languages** with proper translation
- **Test UI layout** with different text lengths

### Testing

- **Manual testing required** - use test cases in `test-urls.md`
- **Cross-browser testing** on Chrome and Firefox
- **Edge case testing** with malformed URLs and edge cases
- **Performance testing** to ensure no browser slowdown
- **Privacy testing** to verify no data leakage

## 🔧 Technical Architecture

### File Structure

```
gitswap/
├── chromium/               # Chrome-specific files
├── firefox/                # Firefox-specific files
├── _locales/              # Shared localization files
├── icons/                 # Shared icon assets
├── store-assets/          # Store submission materials
├── scripts/               # Build and validation tools
└── docs/                  # Documentation
```

### Key Components

- **manifest.json**: Extension metadata and permissions
- **background.js**: URL processing and navigation logic
- **content.js**: Page interaction and keyboard shortcuts
- **popup.html/js**: User interface and settings
- **messages.json**: Internationalization strings

### Code Organization

- **Shared logic** should work on both browsers
- **Browser-specific code** should be clearly marked
- **Error handling** should be consistent across components
- **API compatibility** layers for browser differences

## 📝 Documentation

- **Update README.md** for user-facing changes
- **Update PRIVACY.md** if data handling changes
- **Add code comments** for complex logic
- **Update store descriptions** for new features
- **Keep CONTRIBUTING.md** current with process changes

## 🚀 Release Process

1. **Version numbering**: Use semantic versioning (X.Y.Z)
2. **Testing**: Thorough testing on both browsers
3. **Documentation**: Update all relevant documentation
4. **Store assets**: Update screenshots and descriptions if needed
5. **Release notes**: Document changes and improvements

## 💡 Need Help?

- **GitHub Discussions**: For questions and ideas
- **GitHub Issues**: For bugs and feature requests
- **Code Review**: Don't hesitate to ask for feedback

## 📄 Code of Conduct

By contributing, you agree to:

- Be respectful and inclusive
- Focus on constructive feedback
- Help maintain a welcoming community
- Follow the project's technical standards
- Respect privacy and security principles

Thank you for contributing to GitSwap! 🎉