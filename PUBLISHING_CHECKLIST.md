# Publishing Checklist ✅

Use this checklist before publishing your extension to the VS Code Marketplace.

---

## 📋 Pre-Publishing Checklist

### 1. Extension Information
- [ ] Update `"publisher"` in package.json with your publisher name
- [ ] Update `"author"` name in package.json
- [ ] Set correct `"version"` (recommend starting with 1.0.0 for first public release)
- [ ] Add/update `"description"` (short and clear)
- [ ] Add `"keywords"` for discoverability
- [ ] Update `"repository"` URL (if you have a GitHub repo)
- [ ] Add `"bugs"` URL for issue tracking
- [ ] Add `"homepage"` URL

### 2. Documentation
- [ ] README.md is complete and professional
  - [ ] Clear description of what it does
  - [ ] Screenshots or GIFs showing it in action
  - [ ] Installation instructions
  - [ ] Usage examples
  - [ ] Features list
  - [ ] Requirements (if any)
- [ ] LICENSE file exists (MIT license included)
- [ ] CHANGELOG.md created (optional but recommended)

### 3. Visual Assets
- [ ] Icon added (128x128 PNG, named `icon.png`)
  - [ ] Icon looks good in both light and dark themes
  - [ ] `"icon": "icon.png"` added to package.json
- [ ] Screenshots added to README
- [ ] Demo GIF created (highly recommended)

### 4. Code Quality
- [ ] All TypeScript files compile without errors
  ```bash
  npm run compile
  ```
- [ ] No ESLint warnings or errors
  ```bash
  npm run lint
  ```
- [ ] Extension tested in VS Code (press F5)
- [ ] All features working as expected
- [ ] No console errors

### 5. Security
- [ ] No hardcoded secrets or API keys
- [ ] No personal information in code
- [ ] Dependencies are up to date and secure
- [ ] .gitignore includes sensitive files

### 6. Package Configuration
- [ ] .vscodeignore properly configured
  - [ ] Excludes src/ folder
  - [ ] Excludes test files
  - [ ] Excludes unnecessary files
- [ ] package.json has correct entry point (`main`)
- [ ] All required dependencies in package.json

### 7. Testing
- [ ] Test packaging locally:
  ```bash
  vsce package
  ```
- [ ] Install .vsix file and test in VS Code
- [ ] Test all commands/features
- [ ] Test with different folder structures
- [ ] Test error cases

---

## 🚀 Publishing Steps

### Step 1: Create Accounts
- [ ] Microsoft account created
- [ ] Azure DevOps organization created
- [ ] VS Code Marketplace publisher created
- [ ] Publisher name matches package.json

### Step 2: Get Personal Access Token
- [ ] Go to https://dev.azure.com
- [ ] Create Personal Access Token
- [ ] Scope: **Marketplace > Manage** ✅
- [ ] Organization: **All accessible organizations**
- [ ] Token saved securely (you won't see it again!)

### Step 3: Install Publishing Tool
```bash
npm install -g @vscode/vsce
```
- [ ] vsce installed globally

### Step 4: Login
```bash
vsce login qasimerror404
```
- [ ] Logged in successfully with PAT

### Step 5: Final Check
- [ ] All code committed to Git (if using version control)
- [ ] Working directory is clean
- [ ] Version number is correct
- [ ] Compile one last time:
  ```bash
  npm run compile
  ```

### Step 6: Publish!
```bash
vsce publish
```
- [ ] Published successfully
- [ ] Extension visible on marketplace
- [ ] All information displays correctly

---

## ✅ Post-Publishing

### Immediate
- [ ] Visit your extension page on marketplace
- [ ] Verify all information is correct
- [ ] Test installation from marketplace
- [ ] Share on social media

### Within First Week
- [ ] Monitor for bug reports
- [ ] Respond to reviews/questions
- [ ] Create GitHub releases (if applicable)
- [ ] Update documentation based on feedback

### Ongoing
- [ ] Plan next version features
- [ ] Keep dependencies updated
- [ ] Respond to issues/PRs
- [ ] Release updates regularly

---

## 📊 Quick Commands Reference

```bash
# Compile
npm run compile

# Lint
npm run lint

# Package locally
vsce package

# Login
vsce login qasimerror404

# Publish
vsce publish

# Publish with version bump
vsce publish patch   # 1.0.0 → 1.0.1
vsce publish minor   # 1.0.0 → 1.1.0
vsce publish major   # 1.0.0 → 2.0.0
```

---

## 🎯 Recommended package.json Updates

Before publishing, make sure your package.json looks like this:

```json
{
  "name": "clean-arch-folder-generator",
  "displayName": "Clean Architecture Folder Generator",
  "description": "Generate Clean Architecture folder structures easily",
  "version": "1.0.0",
  "publisher": "qasimerror404",
  "author": {
    "name": "Qasim Error 404",
    "email": "your.email@example.com"
  },
  "icon": "icon.png",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/clean-arch-folder-generator"
  },
  "bugs": {
    "url": "https://github.com/yourusername/clean-arch-folder-generator/issues"
  },
  "homepage": "https://github.com/yourusername/clean-arch-folder-generator#readme",
  "keywords": [
    "clean-architecture",
    "folder-generator",
    "scaffolding",
    "project-structure",
    "flutter",
    "dart",
    "template",
    "yaml"
  ],
  "categories": [
    "Snippets",
    "Other"
  ]
}
```

---

## 🎨 Tips for Success

1. **Great README**: First impression matters!
2. **Screenshots**: Show, don't just tell
3. **Demo GIF**: 30 seconds showing the key feature
4. **Keywords**: Use relevant keywords for search
5. **Regular Updates**: Show the extension is maintained
6. **Respond Quickly**: Answer questions and fix bugs promptly

---

## ⚠️ Common Mistakes to Avoid

- ❌ Missing publisher name
- ❌ No icon or bad quality icon
- ❌ Poor README with no examples
- ❌ Hardcoded values in code
- ❌ Not testing the packaged version
- ❌ Using wrong PAT permissions
- ❌ Forgetting to update version number

---

## 📞 Need Help?

- **Publishing Guide**: See `PUBLISH_GUIDE.md`
- **VS Code Docs**: https://code.visualstudio.com/api/working-with-extensions/publishing-extension
- **vsce on GitHub**: https://github.com/microsoft/vscode-vsce

---

**Good luck with your publication! 🚀**

Print this checklist and check off items as you complete them!

