# Quick Start: Publishing to VS Code Marketplace

## 🚀 5-Minute Publishing Guide

Follow these steps to publish your extension to the VS Code Marketplace.

---

## ✅ Step-by-Step (Quick Version)

### 1️⃣ Update Your Extension (2 minutes)

**Edit `package.json`:**
```json
{
  "publisher": "your-unique-publisher-name",  // ← Change this!
  "author": {
    "name": "Qasim Error 404"  // ← Change this!
  }
}
```

**Optional but Recommended:**
- Add a 128x128 PNG icon named `icon.png` in the root folder
- Add `"icon": "icon.png"` to package.json

---

### 2️⃣ Create Publisher Account (3 minutes)

1. **Go to**: https://marketplace.visualstudio.com/manage
2. **Sign in** with Microsoft account
3. **Click "Create publisher"**
4. **Fill in**:
   - Publisher name (must be unique, e.g., "qasim-abbas")
   - Display name
5. **Remember your publisher name** - use it in package.json!

---

### 3️⃣ Get Personal Access Token (3 minutes)

1. **Go to**: https://dev.azure.com
2. **Create organization** (if you don't have one)
3. **Click your profile** → "Personal access tokens"
4. **Click "+ New Token"**
5. **Configure**:
   - Name: "VS Code Publishing"
   - Organization: "All accessible organizations"
   - Expiration: 90 days (or more)
   - Scopes: Custom defined → ✅ **Marketplace > Manage**
6. **Create** and **COPY THE TOKEN** (you won't see it again!)

```
Example token: abcdef1234567890abcdef1234567890abcdef1234567890abc
```

---

### 4️⃣ Install Publishing Tool (30 seconds)

```bash
npm install -g @vscode/vsce
```

---

### 5️⃣ Publish! (1 minute)

```bash
cd /Users/qasimabbas/jt_projects/folder_extenstion

# Compile your extension
npm run compile

# Login (paste your PAT when prompted)
vsce login qasimerror404

# Publish!
vsce publish
```

**That's it! Your extension is now live! 🎉**

---

## 📋 Minimal Checklist

Before publishing, verify:

- [ ] `"publisher"` in package.json matches your marketplace publisher name
- [ ] `npm run compile` works without errors
- [ ] Extension tested (press F5 in VS Code)
- [ ] README.md is clear and has examples

---

## 🔄 Updating Your Extension

When you want to release an update:

```bash
# Method 1: Auto-increment version
vsce publish patch   # 0.0.1 → 0.0.2
vsce publish minor   # 0.0.1 → 0.1.0
vsce publish major   # 0.0.1 → 1.0.0

# Method 2: Manual version
# 1. Edit version in package.json
# 2. Run: vsce publish
```

---

## 📊 After Publishing

Your extension will be at:
```
https://marketplace.visualstudio.com/items?itemName=YOUR-PUBLISHER.clean-arch-folder-generator
```

It may take a few minutes to appear.

### Install from Marketplace

1. Open VS Code
2. Extensions view (Cmd+Shift+X / Ctrl+Shift+X)
3. Search: "Clean Architecture Folder Generator"
4. Click "Install"

---

## ⚠️ Common Issues

### "Missing publisher name"
```json
// Add to package.json
{
  "publisher": "qasimerror404"
}
```

### "PAT verification failed"
- Make sure PAT has **Marketplace > Manage** permissions
- Select **"All accessible organizations"** when creating PAT

### "Extension name already exists"
```json
// Change the name in package.json
{
  "name": "clean-arch-folder-generator-yourname"
}
```

---

## 📚 Detailed Guides

For more information, see:
- **PUBLISH_GUIDE.md** - Complete publishing guide
- **PUBLISHING_CHECKLIST.md** - Full checklist
- **VS Code Docs**: https://code.visualstudio.com/api/working-with-extensions/publishing-extension

---

## 🎯 What to Update Before Publishing

### Minimum Required:
```json
{
  "publisher": "qasimerror404"  // ← REQUIRED
}
```

### Recommended:
```json
{
  "publisher": "qasimerror404",
  "author": {
    "name": "Qasim Error 404",
    "email": "your@email.com"
  },
  "icon": "icon.png",
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/repo"
  }
}
```

---

## 🎨 Making It Stand Out

### 1. Add Screenshots to README

```markdown
## Features

![Context Menu](media/screenshot1.png)
![Generation](media/screenshot2.png)
```

### 2. Create a Demo GIF

Use tools like:
- **Kap** (Mac): https://getkap.co/
- **ScreenToGif** (Windows): https://www.screentogif.com/
- **LICEcap** (Mac/Windows): https://www.cockos.com/licecap/

Show:
1. Right-click folder
2. Select menu
3. Choose template
4. Show result

### 3. Add Keywords

Already added in your package.json! These help users find your extension:
- clean-architecture
- folder-generator
- scaffolding
- flutter
- dart
- template

---

## 🚀 Quick Command Reference

```bash
# Install vsce
npm install -g @vscode/vsce

# Login (one time)
vsce login qasimerror404

# Test locally first
vsce package  # Creates .vsix file

# Publish to marketplace
vsce publish

# Publish with version bump
vsce publish patch   # Bug fixes (0.0.1 → 0.0.2)
vsce publish minor   # New features (0.0.1 → 0.1.0)
vsce publish major   # Breaking changes (0.0.1 → 1.0.0)
```

---

## 🎉 You're Ready!

Your extension has:
- ✅ Complete source code
- ✅ All dependencies installed
- ✅ Compiles without errors
- ✅ Professional documentation
- ✅ LICENSE file (MIT)
- ✅ Keywords for discoverability
- ✅ Ready for publishing!

**Just update your publisher name and publish!** 🚀

---

## 📞 Need Help?

1. Check **PUBLISH_GUIDE.md** for detailed instructions
2. Use **PUBLISHING_CHECKLIST.md** to track your progress
3. Visit: https://code.visualstudio.com/api/working-with-extensions/publishing-extension

**Good luck! 🎊**

