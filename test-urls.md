# GitSwap Test Cases

## Test URLs for Manual Validation

### GitHub Repository URLs (should navigate to GitHub Pages)

#### Valid Test Cases
1. **Standard project repository**
   - Input: `https://github.com/facebook/react`
   - Expected: `https://facebook.github.io/react/`

2. **User/Organization main repository** 
   - Input: `https://github.com/microsoft/vscode`
   - Expected: `https://microsoft.github.io/vscode/`

3. **Repository with path segments**
   - Input: `https://github.com/twbs/bootstrap/tree/main/scss`
   - Expected: `https://twbs.github.io/bootstrap/`

4. **Repository with query parameters**
   - Input: `https://github.com/vuejs/vue?tab=readme-ov-file`
   - Expected: `https://vuejs.github.io/vue/`

#### Edge Cases
5. **Single segment path**
   - Input: `https://github.com/torvalds`
   - Expected: No target (not enough path segments)

6. **Deep path in repository**
   - Input: `https://github.com/angular/angular/blob/main/packages/core/src/render3/component.ts`
   - Expected: `https://angular.github.io/angular/`

### GitHub Pages URLs (should navigate to repository)

#### Valid Test Cases  
7. **Standard project GitHub Pages**
   - Input: `https://getbootstrap.com/` (if it were bootstrap.github.io)
   - Simulated: `https://twbs.github.io/bootstrap/`
   - Expected: `https://github.com/twbs/bootstrap`

8. **User/Organization main page**
   - Input: `https://pages.github.com/` (if it were github.github.io)
   - Simulated: `https://github.github.io/`
   - Expected: `https://github.com/github/github.github.io`

9. **Project page with subpath**
   - Input: `https://facebook.github.io/react/docs/getting-started.html`
   - Expected: `https://github.com/facebook/react`

#### Edge Cases
10. **User main site (no project)**
    - Input: `https://username.github.io/`
    - Expected: `https://github.com/username/username.github.io`

11. **Subdomain variations**
    - Input: `https://docs.github.io/` (invalid - should be user.github.io)
    - Expected: No target (invalid GitHub Pages format)

### Invalid URLs (should return null)

12. **Non-GitHub domains**
    - Input: `https://gitlab.com/user/repo`
    - Expected: No target

13. **Invalid protocols**
    - Input: `ftp://github.com/user/repo`
    - Expected: No target

14. **Malformed GitHub URLs**
    - Input: `https://github.com/`
    - Expected: No target

15. **Invalid GitHub Pages format**
    - Input: `https://pages.github.io.com/user/repo`
    - Expected: No target

## Manual Testing Checklist

### Popup Interface Testing
- [ ] Popup opens correctly on GitHub repository pages
- [ ] Popup opens correctly on GitHub Pages sites  
- [ ] Current URL displays correctly
- [ ] Target URL displays correctly and is accurate
- [ ] "No target found" message shows on non-GitHub pages
- [ ] "Go to target" button works and navigates correctly
- [ ] "Copy URL" button copies target URL to clipboard
- [ ] Copy feedback shows "Copied!" temporarily
- [ ] New tab toggle works and saves setting
- [ ] Settings persist between browser sessions

### Keyboard Shortcuts Testing
- [ ] Alt+G triggers navigation on GitHub pages
- [ ] Ctrl+Shift+G triggers navigation on GitHub pages
- [ ] Keyboard shortcuts don't interfere with page functionality
- [ ] Success notification appears on successful navigation
- [ ] Warning notification appears when no target found

### Content Script Testing
- [ ] Green indicator dot appears on compatible pages
- [ ] Indicator tooltip shows on hover
- [ ] Indicator disappears after 3 seconds
- [ ] Content script handles page navigation (SPA)
- [ ] No visual interference with page layout

### Error Handling Testing
- [ ] Extension handles invalid URLs gracefully
- [ ] No console errors on normal operation
- [ ] Fallback behavior works when storage is unavailable
- [ ] Extension works in incognito/private browsing mode

### Cross-Browser Testing
- [ ] All features work in Chrome/Chromium
- [ ] All features work in Firefox
- [ ] Manifest differences don't cause issues
- [ ] Storage API compatibility works correctly

### Performance Testing
- [ ] No noticeable page load delay
- [ ] Popup opens quickly (<100ms)
- [ ] URL processing is fast
- [ ] Memory usage remains low
- [ ] No impact on browser performance

## Validation Steps

1. **Load extension in developer mode**
   - Chrome: Load unpacked extension from `/chromium` folder
   - Firefox: Load temporary add-on from `/firefox/manifest.json`

2. **Test each URL category systematically**
   - Navigate to test URLs
   - Verify expected behavior
   - Check console for errors

3. **Test UI interactions**
   - Click all buttons
   - Test keyboard shortcuts  
   - Verify visual feedback

4. **Test edge cases**
   - Network offline scenarios
   - Rapid navigation between pages
   - Multiple tabs with extension active

5. **Verify store requirements**
   - Check all required permissions work
   - Verify no extra permissions requested
   - Test privacy policy compliance

## Automated Testing Considerations

For future development, consider implementing:
- Unit tests for URL parsing logic
- Integration tests for browser API interactions
- E2E tests for complete user workflows
- Automated screenshot generation for store assets