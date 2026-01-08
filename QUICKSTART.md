# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Run the Extension

The extension is already compiled! Just press **F5** in VS Code to launch it.

A new VS Code window will open with your extension loaded.

### Step 2: Test It Out

In the new VS Code window:

1. Create or open a project folder
2. **Right-click on any folder** in the Explorer
3. Select **"Generate Clean Architecture Structure"**
4. Choose either:
   - **"Generate from Template"** - Quick preset structures
   - **"Generate from YAML File"** - Custom structures

### Step 3: Generate Your Structure

#### Option A: Using a Template

1. Select "Generate from Template"
2. Choose from:
   - 📁 **Feature-Based** - Simple data/domain/presentation
   - 🎯 **Layer-Based** - Full architecture with core layer
   - 📦 **Module-Based** - Multi-feature modules
3. Enter a feature name (optional, e.g., "authentication")
4. Done! Your structure is created

#### Option B: Using YAML

1. Select "Generate from YAML File"
2. Browse to `example_structure.yaml` (included in the extension folder)
3. Select it
4. Done! The example creates authentication and profile features

## 📁 What Gets Created?

### Feature-Based Template
```
your_feature/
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

### YAML Example
The included `example_structure.yaml` creates:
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
│   ├── entities/
│   ├── repositories/
│   └── usecases/
└── presentation/
    ├── pages/
    ├── widgets/
    └── bloc/

profile/
└── (similar structure)
```

## 🎨 Create Your Own YAML Template

Create a `.yaml` file with this structure:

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
```

Rules:
- `folder`: Creates a directory
- `children`: Nested folders
- `files`: Files to create in the folder

## 🔥 Pro Tips

1. **Start with Templates** - Learn the structure first
2. **Customize YAML** - Create reusable templates for your team
3. **Name Features** - Give each feature a descriptive name
4. **Check Output** - Click "View Details" to see exactly what was created

## ⚙️ Development Commands

Already done for you, but here's what you can do:

```bash
# Compile changes
npm run compile

# Watch for changes (auto-compile)
npm run watch

# Run linter
npm run lint

# Package for distribution
npm install -g @vscode/vsce
vsce package
```

## 🎯 Real-World Example

Want to create a complete authentication feature?

1. Right-click on your `lib/features` folder
2. Choose "Generate from Template" → "Feature-Based"
3. Enter "authentication"
4. You now have:
   - Data layer for API calls
   - Domain layer for business logic
   - Presentation layer for UI

Add your code to the generated folders and you're done!

## 📝 Next Steps

- Check `README.md` for full documentation
- Review `example_structure.yaml` for YAML examples
- Customize templates in `src/templateManager.ts`
- Share YAML templates with your team

## ❓ Need Help?

Everything working? Great! If not:

1. Make sure you compiled the extension (`npm run compile`)
2. Check you're right-clicking on a **folder**, not a file
3. View the Output channel for detailed logs
4. Check `SETUP.md` for troubleshooting

---

**You're all set! Start generating Clean Architecture structures! 🎉**

