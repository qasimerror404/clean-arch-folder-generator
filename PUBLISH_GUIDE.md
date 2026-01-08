# Publishing to VS Code Marketplace - Complete Guide

## 📦 How to Publish Your Extension

This guide will walk you through publishing your extension to the official VS Code Marketplace.

---

## 🎯 Prerequisites

Before you can publish, you need:

1. ✅ A working extension (you have this!)
2. ✅ A Microsoft account
3. ✅ An Azure DevOps organization
4. ✅ A publisher account on VS Code Marketplace

---

## 📝 Step-by-Step Publishing Process

### Step 1: Prepare Your Extension

#### 1.1 Update package.json

Open `package.json` and update these fields:

```json
{
  "name": "clean-arch-folder-generator",
  "displayName": "Clean Architecture Folder Generator",
  "description": "Generate Clean Architecture folder structures easily",
  "version": "0.0.1",
  "publisher": "qasimerror404",  // ← Add this!
  "icon": "icon.png",                  // ← Optional: Add an icon
  "repository": {                       // ← Recommended
    "type": "git",
    "url": "https://github.com/yourusername/clean-arch-folder-generator"
  },
  "bugs": {                            // ← Recommended
    "url": "https://github.com/yourusername/clean-arch-folder-generator/issues"
  },
  "homepage": "https://github.com/yourusername/clean-arch-folder-generator#readme",
  "license": "MIT",                    // ← Add license
  "keywords": [                        // ← Add keywords for searchability
    "clean-architecture",
    "folder-generator",
    "scaffolding",
    "project-structure",
    "flutter",
    "dart"
  ]
}
```

#### 1.2 Create an Icon (Optional but Recommended)

Create a 128x128 PNG icon and save it as `icon.png` in the root folder.

```bash
# The icon should be:
# - 128x128 pixels
# - PNG format
# - Named icon.png
```

#### 1.3 Create/Update LICENSE

Create a `LICENSE` file:

```bash
cd /Users/qasimabbas/jt_projects/folder_extenstion
cat > LICENSE << 'EOF'
MIT License

Copyright (c) 2026 Qasim Error 404

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
EOF
```

#### 1.4 Update README.md (if needed)

Make sure your README.md has:
- Clear description
- Screenshots/GIFs (highly recommended!)
- Usage examples
- Installation instructions

---

### Step 2: Create Publisher Account

#### 2.1 Go to VS Code Marketplace

Visit: https://marketplace.visualstudio.com/manage

#### 2.2 Sign In with Microsoft Account

- Click "Sign in"
- Use your Microsoft account (or create one)

#### 2.3 Create a Publisher

1. Click "Create publisher"
2. Fill in the form:
   - **Publisher Name**: Must be unique (e.g., "qasim-abbas")
   - **Display Name**: Your display name
   - **Personal Access Token**: Leave empty for now
3. Click "Create"

**Important**: Remember your publisher name! You'll need it in package.json.

---

### Step 3: Get Personal Access Token (PAT)

#### 3.1 Go to Azure DevOps

Visit: https://dev.azure.com

#### 3.2 Create an Organization (if you don't have one)

1. Click "New organization"
2. Give it a name (e.g., "qasim-dev")
3. Select region
4. Complete CAPTCHA
5. Click "Continue"

#### 3.3 Create a Personal Access Token

1. Click on your profile icon (top right)
2. Select "Personal access tokens"
3. Click "+ New Token"
4. Fill in the form:
   - **Name**: "VS Code Publishing" (or any name)
   - **Organization**: Select "All accessible organizations"
   - **Expiration**: Choose duration (90 days, 1 year, or custom)
   - **Scopes**: Select "Custom defined"
     - Scroll down to **Marketplace**
     - Check ✅ **Manage** (this gives acquire, publish, and manage permissions)
5. Click "Create"
6. **IMPORTANT**: Copy the token immediately! You won't see it again.

```
Example PAT format:
abcdefghijklmnopqrstuvwxyz1234567890abcdefghijklmnopqrstuv
```

**⚠️ Save this token securely! You'll need it to publish.**

---

### Step 4: Install vsce (Publishing Tool)

```bash
# Install vsce globally
npm install -g @vscode/vsce
```

---

### Step 5: Update Your Extension Files

#### 5.1 Update package.json

```bash
cd /Users/qasimabbas/jt_projects/folder_extenstion
```

Edit `package.json` and add your publisher name:

```json
{
  "publisher": "qasimerror404"  // Replace with your actual publisher name
}
```

#### 5.2 Compile the Extension

```bash
npm run compile
```

---

### Step 6: Test Package Locally (Optional but Recommended)

Before publishing, test the package:

```bash
# Create a .vsix file locally
vsce package

# This creates: clean-arch-folder-generator-0.0.1.vsix
```

Test it:
1. Open VS Code
2. Extensions view (Cmd+Shift+X)
3. "..." menu → "Install from VSIX..."
4. Select the .vsix file
5. Test all features
6. If everything works, proceed to publish!

---

### Step 7: Publish to Marketplace

#### 7.1 Login to vsce

```bash
vsce login qasimerror404
```

When prompted, paste your Personal Access Token (PAT).

```
Personal Access Token for publisher 'qasimerror404': ****
```

Press Enter. You should see:
```
The Personal Access Token verification succeeded for the publisher 'qasimerror404'.
```

#### 7.2 Publish the Extension

```bash
vsce publish
```

You'll see output like:
```
Publishing qasim-abbas.clean-arch-folder-generator@0.0.1...
Successfully published qasim-abbas.clean-arch-folder-generator@0.0.1!
Your extension will live at https://marketplace.visualstudio.com/items?itemName=qasim-abbas.clean-arch-folder-generator (might take a few minutes for it to show up).
```

**🎉 Congratulations! Your extension is published!**

---

## 📊 After Publishing

### Verify Publication

1. Visit: https://marketplace.visualstudio.com/items?itemName=qasimerror404.clean-arch-folder-generator
2. Check that everything looks correct
3. Try installing it from VS Code Marketplace

### Install from Marketplace

1. Open VS Code
2. Go to Extensions (Cmd+Shift+X / Ctrl+Shift+X)
3. Search for "Clean Architecture Folder Generator"
4. Click "Install"

---

## 🔄 Updating Your Extension

### Update Version

Edit `package.json`:
```json
{
  "version": "0.0.2"  // Increment version
}
```

### Publish Update

```bash
# Option 1: Publish with automatic version bump
vsce publish patch   # 0.0.1 → 0.0.2
vsce publish minor   # 0.0.1 → 0.1.0
vsce publish major   # 0.0.1 → 1.0.0

# Option 2: Publish with current version
vsce publish
```

---

## 🎨 Making Your Extension Stand Out

### 1. Add Screenshots/GIFs

Create a folder for media:
```bash
mkdir media
```

Add screenshots and update README.md:
```markdown
## Screenshots

![Context Menu](media/screenshot-context-menu.png)
![Template Selection](media/screenshot-template.png)
![Generated Structure](media/screenshot-result.png)
```

### 2. Create a Demo GIF

Use tools like:
- **LICEcap** (Windows/Mac): https://www.cockos.com/licecap/
- **Kap** (Mac): https://getkap.co/
- **ScreenToGif** (Windows): https://www.screentogif.com/

Show:
1. Right-click on folder
2. Select menu option
3. Choose template
4. Show generated structure

### 3. Add Badges to README

```markdown
[![Version](https://img.shields.io/visual-studio-marketplace/v/YOUR-PUBLISHER.clean-arch-folder-generator)](https://marketplace.visualstudio.com/items?itemName=YOUR-PUBLISHER.clean-arch-folder-generator)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/YOUR-PUBLISHER.clean-arch-folder-generator)](https://marketplace.visualstudio.com/items?itemName=YOUR-PUBLISHER.clean-arch-folder-generator)
[![Rating](https://img.shields.io/visual-studio-marketplace/r/YOUR-PUBLISHER.clean-arch-folder-generator)](https://marketplace.visualstudio.com/items?itemName=YOUR-PUBLISHER.clean-arch-folder-generator)
```

### 4. Add Categories

Update `package.json`:
```json
{
  "categories": [
    "Snippets",
    "Other",
    "Programming Languages"
  ]
}
```

---

## 🔐 Security Best Practices

### Store PAT Securely

**Never commit your PAT to Git!**

```bash
# Add to .gitignore
echo ".env" >> .gitignore
echo "*.pat" >> .gitignore
```

### Use Environment Variable

```bash
# Store PAT in environment variable
export VSCE_PAT='your-personal-access-token'

# Publish using environment variable
vsce publish
```

---

## 📋 Pre-Publishing Checklist

Before publishing, verify:

- [ ] ✅ `package.json` has publisher name
- [ ] ✅ Version number is correct (start with 0.0.1 or 1.0.0)
- [ ] ✅ README.md is complete and clear
- [ ] ✅ LICENSE file exists
- [ ] ✅ Icon added (optional but recommended)
- [ ] ✅ Repository URL added to package.json
- [ ] ✅ Keywords added for searchability
- [ ] ✅ Extension compiles without errors
- [ ] ✅ Tested locally with `vsce package`
- [ ] ✅ No sensitive information in code
- [ ] ✅ .vscodeignore is properly configured

---

## 🚀 Quick Command Reference

```bash
# Install vsce
npm install -g @vscode/vsce

# Login (one time)
vsce login qasimerror404

# Package locally for testing
vsce package

# Publish to marketplace
vsce publish

# Publish with version bump
vsce publish patch   # 0.0.1 → 0.0.2
vsce publish minor   # 0.0.1 → 0.1.0  
vsce publish major   # 0.0.1 → 1.0.0

# Unpublish (if needed)
vsce unpublish qasimerror404.clean-arch-folder-generator

# Show extension info
vsce show qasimerror404.clean-arch-folder-generator
```

---

## ⚠️ Common Issues

### Issue: "Missing publisher name"
**Solution**: Add `"publisher": "your-name"` to package.json

### Issue: "PAT verification failed"
**Solution**: 
1. Verify PAT has Marketplace "Manage" permissions
2. Check PAT hasn't expired
3. Make sure "All accessible organizations" was selected

### Issue: "Extension name already exists"
**Solution**: Change the `name` field in package.json to something unique

### Issue: "Icon not showing"
**Solution**: 
1. Ensure icon.png is 128x128
2. Add `"icon": "icon.png"` to package.json
3. Republish with new version

---

## 📊 Monitoring Your Extension

### View Statistics

Visit your publisher page:
```
https://marketplace.visualstudio.com/manage/publishers/qasimerror404
```

You can see:
- Install count
- Download count
- Ratings & reviews
- Version history

### Respond to Reviews

Users can leave reviews. Check them regularly and respond to:
- Bug reports
- Feature requests
- Questions

---

## 🎯 Next Steps After Publishing

1. **Share it**: 
   - Tweet about it
   - Post on Reddit (r/vscode)
   - Share on LinkedIn
   - Write a blog post

2. **Gather Feedback**:
   - Ask users for reviews
   - Monitor GitHub issues
   - Join VS Code extension community

3. **Iterate**:
   - Fix bugs
   - Add requested features
   - Improve documentation
   - Add more templates

---

## 📚 Additional Resources

- **VS Code Publishing Docs**: https://code.visualstudio.com/api/working-with-extensions/publishing-extension
- **Marketplace**: https://marketplace.visualstudio.com/
- **Azure DevOps**: https://dev.azure.com/
- **vsce Documentation**: https://github.com/microsoft/vscode-vsce

---

## 🎉 Summary

To publish your extension:

1. ✅ Update package.json with publisher name
2. ✅ Create publisher account on marketplace.visualstudio.com
3. ✅ Get PAT from dev.azure.com (with Marketplace Manage permissions)
4. ✅ Install vsce: `npm install -g @vscode/vsce`
5. ✅ Login: `vsce login qasimerror404`
6. ✅ Publish: `vsce publish`
7. ✅ Share and celebrate! 🎊

**Good luck with your extension! 🚀**

