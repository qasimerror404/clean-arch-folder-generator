# Setup Instructions

## Quick Start

Follow these steps to get the extension up and running:

### 1. Install Dependencies

```bash
cd /Users/qasimabbas/jt_projects/folder_extenstion
npm install
```

This will install all required dependencies including:
- VS Code extension types
- TypeScript
- js-yaml for YAML parsing
- ESLint for code quality

### 2. Compile the Extension

```bash
npm run compile
```

Or for continuous compilation:

```bash
npm run watch
```

### 3. Test the Extension

1. Open this folder in VS Code
2. Press `F5` (or go to Run → Start Debugging)
3. A new VS Code window will open with the extension loaded
4. Create a test folder in the new window
5. Right-click on the folder
6. You should see **"Generate Clean Architecture Structure"** in the context menu

### 4. Try It Out

#### Test with Predefined Template:
1. Right-click on a folder
2. Select "Generate Clean Architecture Structure" → "Generate from Template"
3. Choose "Feature-Based"
4. Enter a feature name (e.g., "authentication")
5. Check the generated structure!

#### Test with YAML:
1. Use the included `example_structure.yaml`
2. Right-click on a folder
3. Select "Generate Clean Architecture Structure" → "Generate from YAML File"
4. Select `example_structure.yaml`
5. Check the generated structure!

## Project Structure

```
folder_extenstion/
├── src/
│   ├── extension.ts          # Main entry point, command registration
│   ├── types.ts               # TypeScript type definitions
│   ├── templateManager.ts     # Predefined template management
│   ├── yamlParser.ts          # YAML file parsing
│   └── folderCreator.ts       # Folder/file creation logic
├── .vscode/
│   ├── launch.json            # Debug configuration
│   └── tasks.json             # Build tasks
├── package.json               # Extension manifest
├── tsconfig.json              # TypeScript configuration
├── example_structure.yaml     # Example YAML template
└── README.md                  # Documentation
```

## Key Features Implemented

✅ **Context Menu Integration**
- Right-click on folders to access generation options
- Submenu with "Generate from Template" and "Generate from YAML File"

✅ **Three Predefined Templates**
- Feature-Based: Basic data/domain/presentation structure
- Layer-Based: Enhanced with core layer and subdivisions
- Module-Based: Multi-feature modular architecture

✅ **YAML Support**
- Parse custom YAML structures
- Support for nested folders
- Support for file creation
- Validation before generation

✅ **User Experience**
- Progress notifications
- Detailed output channel
- Error handling and reporting
- Optional feature naming

## How the Extension Works

### 1. Context Menu Registration
In `package.json`, we register:
- Commands: `generateFromTemplate` and `generateFromYaml`
- Menus: Submenu under explorer context when right-clicking folders

### 2. Template Selection
`templateManager.ts` provides three predefined Clean Architecture templates with proper folder hierarchies.

### 3. YAML Parsing
`yamlParser.ts` reads and validates YAML files with structure:
```yaml
structure:
  - folder: name
    children: [...]
    files: [...]
```

### 4. Structure Creation
`folderCreator.ts` recursively creates folders and files, tracking success/errors.

## Packaging for Distribution

### Create VSIX Package

```bash
# Install vsce globally
npm install -g @vscode/vsce

# Package the extension
vsce package
```

This creates a `.vsix` file that can be installed in VS Code.

### Install VSIX

1. Open VS Code
2. Go to Extensions (Cmd+Shift+X / Ctrl+Shift+X)
3. Click "..." menu → "Install from VSIX..."
4. Select the generated `.vsix` file

## Publishing to Marketplace (Optional)

```bash
# Create publisher account at https://marketplace.visualstudio.com/
# Get Personal Access Token from Azure DevOps

# Login
vsce login <publisher-name>

# Publish
vsce publish
```

## Troubleshooting

### Extension Not Loading
- Make sure `npm run compile` completed without errors
- Check the Debug Console for error messages
- Try reloading the VS Code window (Cmd+R / Ctrl+R)

### Context Menu Not Appearing
- Make sure you're right-clicking on a **folder**, not a file
- The extension must be compiled and running
- Check that `explorerResourceIsFolder` condition is met

### YAML Parse Errors
- Verify YAML syntax using a validator
- Ensure `structure` root element exists
- Check indentation (use spaces, not tabs)

### Files Not Created
- Check write permissions on target folder
- Verify folder/file names are valid for your OS
- Check the Output channel for detailed errors

## Next Steps

1. **Customize Templates**: Edit `templateManager.ts` to add your own templates
2. **Add File Content**: Extend to support file content in YAML
3. **Add More Features**: Consider adding:
   - File content templates
   - Variable substitution (e.g., `{{featureName}}`)
   - Multiple YAML imports
   - Undo functionality

## Need Help?

- Check `README.md` for usage documentation
- Review `example_structure.yaml` for YAML format examples
- Check VS Code Extension API: https://code.visualstudio.com/api

Happy coding! 🚀

