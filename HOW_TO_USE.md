# How to Use - Complete Guide

## 🎯 Your Extension is Ready!

Everything is compiled, tested, and ready to go. Here's how to use it.

---

## 🚀 Quick Test (5 Minutes)

### Step 1: Launch the Extension
1. Make sure you're in this folder in VS Code
2. Press **F5** (or Run → Start Debugging)
3. A new VS Code window opens with "Extension Development Host" in the title

### Step 2: Create a Test Folder
In the new window:
1. Open any folder (or create a new one)
2. Create a test folder called "features" or "src"

### Step 3: Generate Structure
1. **Right-click** on your test folder
2. Look for **"Generate Clean Architecture Structure"** in the context menu
3. Click it to see the submenu:
   - Generate from Template
   - Generate from YAML File

### Step 4: Try Template Generation
1. Click **"Generate from Template"**
2. You'll see three options:
   ```
   📁 Feature-Based - Organize by features (data/domain/presentation)
   🎯 Layer-Based - Traditional layered architecture
   📦 Module-Based - Self-contained feature modules
   ```
3. Select **"Feature-Based"**
4. Enter a feature name: `authentication`
5. Press Enter
6. 🎉 Watch your structure being created!

### Step 5: View Results
You should now see:
```
features/
└── authentication/
    ├── data/
    │   ├── datasources/
    │   ├── repositories/
    │   └── models/
    ├── domain/
    │   ├── entities/
    │   ├── repositories/
    │   └── usecases/
    └── presentation/
        ├── pages/
        ├── widgets/
        └── bloc/
```

---

## 📄 Testing YAML Generation

### Step 1: Locate Example File
The extension includes `example_structure.yaml` in:
```
/Users/qasimabbas/jt_projects/folder_extenstion/example_structure.yaml
```

### Step 2: Generate from YAML
1. Right-click on a folder
2. Select **"Generate Clean Architecture Structure"** → **"Generate from YAML File"**
3. Browse to `example_structure.yaml`
4. Click "Select YAML Structure File"
5. 🎉 Watch it create authentication + profile features with files!

### Result
You'll get:
```
authentication/
├── data/
│   ├── datasources/
│   │   ├── auth_remote_datasource.dart
│   │   └── auth_local_datasource.dart
│   ├── repositories/
│   │   └── auth_repository_impl.dart
│   └── models/
│       ├── user_model.dart
│       └── token_model.dart
├── domain/
│   └── (similar structure)
└── presentation/
    └── (similar structure)

profile/
└── (complete structure)
```

---

## 🎨 Creating Custom YAML Templates

### Basic Template
Create a file called `my_template.yaml`:

```yaml
structure:
  - folder: my_feature
    children:
      - folder: data
        files:
          - repository.dart
          - model.dart
      - folder: domain
        files:
          - entity.dart
          - usecase.dart
      - folder: presentation
        files:
          - page.dart
          - widget.dart
```

### Advanced Template (Nested)
```yaml
structure:
  - folder: features
    children:
      - folder: user_management
        children:
          - folder: data
            children:
              - folder: datasources
                files:
                  - user_remote_datasource.dart
                  - user_local_datasource.dart
              - folder: repositories
                files:
                  - user_repository_impl.dart
          - folder: domain
            children:
              - folder: entities
                files:
                  - user.dart
              - folder: usecases
                files:
                  - get_user.dart
                  - update_user.dart
```

### YAML Rules
- `structure`: Root array (required)
- `folder`: Creates a directory
- `children`: Nested folders/files
- `files`: Array of file names to create
- Unlimited nesting depth

---

## 🏗️ Real-World Examples

### Flutter App Structure
```yaml
structure:
  - folder: lib
    children:
      - folder: features
        children:
          - folder: authentication
            children:
              - folder: data
                files:
                  - auth_repository_impl.dart
              - folder: domain
                files:
                  - auth_repository.dart
              - folder: presentation
                children:
                  - folder: bloc
                    files:
                      - auth_bloc.dart
                      - auth_event.dart
                      - auth_state.dart
```

### Node.js Backend Structure
```yaml
structure:
  - folder: src
    children:
      - folder: controllers
        files:
          - userController.js
          - authController.js
      - folder: models
        files:
          - User.js
          - Token.js
      - folder: routes
        files:
          - userRoutes.js
          - authRoutes.js
      - folder: middleware
        files:
          - auth.js
          - validation.js
```

### React Component Library
```yaml
structure:
  - folder: components
    children:
      - folder: Button
        files:
          - Button.jsx
          - Button.module.css
          - Button.test.jsx
          - index.js
      - folder: Input
        files:
          - Input.jsx
          - Input.module.css
          - Input.test.jsx
          - index.js
```

---

## ⚙️ Configuration

### Set Default Template
1. Open VS Code Settings (Cmd+, / Ctrl+,)
2. Search for "Clean Architecture"
3. Set `cleanArchFolderGenerator.defaultTemplate` to:
   - `feature` (default)
   - `layer`
   - `module`

Or edit `settings.json`:
```json
{
  "cleanArchFolderGenerator.defaultTemplate": "layer"
}
```

---

## 🎯 Pro Tips

### 1. Team Templates
Create a `templates/` folder in your project:
```
my-project/
├── templates/
│   ├── feature.yaml
│   ├── api.yaml
│   └── component.yaml
└── src/
```

Share with your team via Git!

### 2. Feature Naming
When prompted for a feature name:
- Use snake_case: `user_management`
- Use kebab-case: `user-management`
- Use PascalCase: `UserManagement`

The extension will create a folder with that exact name.

### 3. Skip Feature Name
Press Enter without typing to generate at the current level:
```
current_folder/
├── data/
├── domain/
└── presentation/
```

### 4. Multiple Features
Generate one feature, then right-click the same parent folder and generate another!

### 5. Check Output
Click "View Details" after generation to see:
- All created folders
- All created files
- Any errors

---

## 🐛 Troubleshooting

### Context Menu Doesn't Appear
- ✅ Make sure you right-click a **folder**, not a file
- ✅ Extension must be compiled (`npm run compile`)
- ✅ Try reloading the Extension Host window (Cmd+R / Ctrl+R)

### Extension Won't Load
- ✅ Check Debug Console for errors
- ✅ Make sure `npm install` completed
- ✅ Verify `out/` folder exists with .js files

### YAML Parse Error
- ✅ Check YAML syntax (use a validator)
- ✅ Ensure `structure:` root element exists
- ✅ Use spaces for indentation, not tabs
- ✅ Quote special characters if needed

### Files Not Created
- ✅ Check write permissions
- ✅ Existing files won't be overwritten (by design)
- ✅ Check Output channel for detailed errors

### Template Not Working
- ✅ Try compiling again: `npm run compile`
- ✅ Check `src/templateManager.ts` for template definitions
- ✅ Restart the extension host window

---

## 📦 Distribution

### Package the Extension
```bash
# Install packaging tool
npm install -g @vscode/vsce

# Package as VSIX
cd /Users/qasimabbas/jt_projects/folder_extenstion
vsce package

# Result: clean-arch-folder-generator-0.0.1.vsix
```

### Install VSIX
1. Open VS Code
2. Extensions view (Cmd+Shift+X / Ctrl+Shift+X)
3. Click "..." menu → "Install from VSIX..."
4. Select the `.vsix` file
5. Reload VS Code

### Share with Team
- Email the `.vsix` file
- Put it in a shared drive
- Upload to your internal repository

### Publish to Marketplace (Optional)
```bash
# Create account at https://marketplace.visualstudio.com/
# Get Personal Access Token

# Login
vsce login <qasimerror404>

# Publish
vsce publish
```

---

## 🎓 Understanding the Templates

### Feature-Based (Simple & Fast)
**Use When:**
- Starting a new feature
- Small to medium projects
- Need basic Clean Arch structure

**Creates:**
```
feature_name/
├── data/        ← External layer (API, DB)
├── domain/      ← Business logic (pure)
└── presentation/← UI layer (Flutter, React, etc)
```

### Layer-Based (Complete & Organized)
**Use When:**
- Large projects
- Need additional layers
- Want clear separation

**Creates:**
```
project/
├── data/         ← Data sources & repos
├── domain/       ← Pure business logic
├── presentation/ ← UI components
└── core/         ← Shared utilities
```

### Module-Based (Modular & Scalable)
**Use When:**
- Multi-feature apps
- Microservices
- Want feature isolation

**Creates:**
```
lib/
└── src/
    ├── features/
    │   ├── auth/     ← Self-contained
    │   └── profile/  ← Self-contained
    └── core/         ← Shared
```

---

## 🎉 You're All Set!

### Next Steps
1. ✅ Test with templates
2. ✅ Test with YAML
3. ✅ Create your own templates
4. ✅ Share with your team
5. ✅ Package as VSIX (optional)

### Need More Info?
- **README.md** - Full documentation
- **SETUP.md** - Setup instructions
- **QUICKSTART.md** - Quick reference
- **ARCHITECTURE.md** - How it works internally
- **PROJECT_SUMMARY.md** - Complete overview

### Enjoy!
You now have a powerful tool to generate Clean Architecture structures in seconds! 🚀

---

**Happy Coding! 🎨**

