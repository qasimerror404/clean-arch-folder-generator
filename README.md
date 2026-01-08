# Clean Architecture Folder Generator

A VS Code extension that helps you quickly generate Clean Architecture folder structures for your projects. Perfect for Flutter, Dart, or any project following Clean Architecture principles.

## Features

- 🎯 **Context Menu Integration**: Right-click on any folder to generate structures
- 📦 **Predefined Templates**: Choose from Feature-Based, Layer-Based, or Module-Based structures
- 📄 **YAML Support**: Define custom structures using YAML files
- ⚡ **Fast & Easy**: Generate complex folder hierarchies in seconds
- 🎨 **Clean Architecture**: Follows best practices with data/domain/presentation layers

## Usage

### Method 1: Using Predefined Templates

1. Right-click on a folder in VS Code Explorer
2. Select **"Generate Clean Architecture Structure"** → **"Generate from Template"**
3. Choose from available templates:
   - **Feature-Based**: Organize by features (data/domain/presentation)
   - **Layer-Based**: Traditional layered architecture
   - **Module-Based**: Self-contained feature modules
4. Optionally enter a feature name
5. Done! Your structure is created instantly

### Method 2: Using Custom YAML Files

1. Create a YAML file with your desired structure (see format below)
2. Right-click on a folder in VS Code Explorer
3. Select **"Generate Clean Architecture Structure"** → **"Generate from YAML File"**
4. Select your YAML file
5. Done! Your custom structure is created

## YAML Format

Create a YAML file with the following structure:

```yaml
structure:
  - folder: feature_name
    children:
      - folder: data
        children:
          - folder: datasources
            files:
              - remote_datasource.dart
              - local_datasource.dart
          - folder: repositories
            files:
              - repository_impl.dart
          - folder: models
            files:
              - model.dart
      
      - folder: domain
        children:
          - folder: entities
            files:
              - entity.dart
          - folder: repositories
            files:
              - repository.dart
          - folder: usecases
            files:
              - usecase.dart
      
      - folder: presentation
        children:
          - folder: pages
            files:
              - page.dart
          - folder: widgets
            files:
              - widget.dart
          - folder: bloc
            files:
              - bloc.dart
              - event.dart
              - state.dart
```

### YAML Structure Rules:

- **folder**: Creates a directory
- **children**: Array of nested folders/files
- **files**: Array of file names to create in the current folder

## Templates

### Feature-Based Structure
```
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

### Layer-Based Structure
```
├── data/
│   ├── datasources/
│   │   ├── local/
│   │   └── remote/
│   ├── repositories/
│   └── models/
├── domain/
│   ├── entities/
│   ├── repositories/
│   ├── usecases/
│   └── failures/
├── presentation/
│   ├── pages/
│   ├── widgets/
│   ├── bloc/
│   └── providers/
└── core/
    ├── utils/
    ├── constants/
    └── network/
```

### Module-Based Structure
```
├── lib/
│   └── src/
│       ├── features/
│       │   ├── authentication/
│       │   │   ├── data/
│       │   │   ├── domain/
│       │   │   └── presentation/
│       │   └── profile/
│       │       ├── data/
│       │       ├── domain/
│       │       └── presentation/
│       └── core/
│           ├── error/
│           ├── network/
│           ├── usecases/
│           └── utils/
└── test/
    ├── features/
    └── core/
```

## Installation

### From VSIX (Recommended)

1. Download the `.vsix` file
2. Open VS Code
3. Go to Extensions view (Cmd+Shift+X / Ctrl+Shift+X)
4. Click the "..." menu → "Install from VSIX..."
5. Select the downloaded file

### From Source

1. Clone this repository
2. Run `npm install`
3. Run `npm run compile`
4. Press F5 to open a new VS Code window with the extension loaded

## Development

```bash
# Install dependencies
npm install

# Install additional dependencies
npm install js-yaml @types/js-yaml

# Compile TypeScript
npm run compile

# Watch for changes
npm run watch

# Run extension (F5 in VS Code)
```

## Configuration

Configure default settings in VS Code Settings:

```json
{
  "cleanArchFolderGenerator.defaultTemplate": "feature"
}
```

Options: `"feature"`, `"layer"`, `"module"`

## Requirements

- VS Code 1.75.0 or higher

## Examples

Check out `example_structure.yaml` in the extension directory for a complete example of authentication and profile features.

## Tips

1. **Start Small**: Begin with predefined templates to understand the structure
2. **Customize**: Create your own YAML templates for repeated patterns
3. **Team Sharing**: Share YAML files with your team for consistent project structures
4. **Version Control**: Keep YAML templates in your project repository

## Known Issues

- Existing files/folders are not overwritten (by design for safety)
- Very large structures may take a moment to generate

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Release Notes

### 0.0.1

- Initial release
- Context menu integration
- Three predefined templates (Feature, Layer, Module)
- YAML file support
- Progress notifications
- Detailed output channel

---

**Enjoy generating Clean Architecture structures! 🚀**

