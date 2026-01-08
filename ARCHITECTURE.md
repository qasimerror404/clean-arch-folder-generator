# Extension Architecture

## 📐 System Flow

```
┌─────────────────────────────────────────────────────────────┐
│                        VS Code UI                            │
│  (User right-clicks folder in Explorer)                     │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Context Menu                              │
│  "Generate Clean Architecture Structure"                    │
│    ├─ Generate from Template                                │
│    └─ Generate from YAML File                               │
└───────────────┬─────────────────────┬───────────────────────┘
                │                     │
        ┌───────▼─────────┐   ┌───────▼──────────┐
        │  From Template  │   │  From YAML File  │
        └───────┬─────────┘   └───────┬──────────┘
                │                     │
                ▼                     ▼
        ┌───────────────┐     ┌──────────────┐
        │ QuickPick UI  │     │ File Dialog  │
        │ - Feature     │     │ Select .yaml │
        │ - Layer       │     └──────┬───────┘
        │ - Module      │            │
        └───────┬───────┘            │
                │                    │
                ▼                    ▼
        ┌──────────────────┐  ┌─────────────┐
        │ TemplateManager  │  │ YamlParser  │
        │ getTemplate()    │  │ parseYaml() │
        └────────┬─────────┘  └──────┬──────┘
                 │                   │
                 └─────────┬─────────┘
                           │
                           ▼
                ┌──────────────────────┐
                │   FolderCreator      │
                │ createStructure()    │
                │   ├─ createNode()    │
                │   ├─ createFolder()  │
                │   └─ createFile()    │
                └──────────┬───────────┘
                           │
                           ▼
                ┌──────────────────────┐
                │    File System       │
                │  Folders & Files     │
                │      Created         │
                └──────────┬───────────┘
                           │
                           ▼
                ┌──────────────────────┐
                │   Notifications      │
                │ ✅ Success message   │
                │ 📊 View Details      │
                │ ❌ Error handling    │
                └──────────────────────┘
```

## 🏗️ Module Architecture

```
┌────────────────────────────────────────────────────────────┐
│                      extension.ts                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ activate()                                            │  │
│  │  - Initialize managers                                │  │
│  │  - Register commands                                  │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ handleGenerateFromTemplate()                         │  │
│  │  - Get target folder                                  │  │
│  │  - Show template picker                               │  │
│  │  - Get feature name (optional)                        │  │
│  │  - Call FolderCreator                                 │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ handleGenerateFromYaml()                             │  │
│  │  - Get target folder                                  │  │
│  │  - Show file dialog                                   │  │
│  │  - Validate YAML                                      │  │
│  │  - Parse YAML                                         │  │
│  │  - Call FolderCreator                                 │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────┘
                           │
          ┌────────────────┼────────────────┐
          │                │                │
          ▼                ▼                ▼
┌──────────────────┐ ┌──────────┐ ┌─────────────────┐
│ TemplateManager  │ │YamlParser│ │ FolderCreator   │
├──────────────────┤ ├──────────┤ ├─────────────────┤
│ - templates Map  │ │ - load   │ │ - createdFolders│
│                  │ │ - parse  │ │ - createdFiles  │
│ + getTemplate()  │ │ - validate│ │ - errors        │
│ + getAllTemplates│ │          │ │                 │
│ + getNames()     │ │          │ │ + createStruct()│
└──────────────────┘ └──────────┘ │ + createNode()  │
                                   │ + createFolder()│
                                   │ + createFile()  │
                                   └─────────────────┘
          │                │                │
          └────────────────┼────────────────┘
                           │
                           ▼
                    ┌──────────┐
                    │ types.ts │
                    ├──────────┤
                    │ FolderNode
                    │ FileNode
                    │ YamlStructure
                    │ Template
                    │ TemplateType
                    └──────────┘
```

## 🔄 Data Flow

### Template Generation Flow
```
User Action
    ↓
Right-click folder (URI passed to command)
    ↓
Show QuickPick: ["Feature", "Layer", "Module"]
    ↓
User selects: "Feature"
    ↓
TemplateManager.getTemplate("feature")
    ↓
Returns: Template { name, description, structure: FolderNode[] }
    ↓
Show InputBox: "Enter feature name"
    ↓
User enters: "authentication"
    ↓
Construct basePath: targetPath + "authentication"
    ↓
FolderCreator.createStructure(basePath, template.structure)
    ↓
Recursively create:
    - authentication/data/datasources/
    - authentication/data/repositories/
    - authentication/data/models/
    - authentication/domain/entities/
    - authentication/domain/repositories/
    - authentication/domain/usecases/
    - authentication/presentation/pages/
    - authentication/presentation/widgets/
    - authentication/presentation/bloc/
    ↓
Return CreationResult { success, createdFolders, createdFiles, errors }
    ↓
Show notification: "✅ Successfully created 9 folders"
    ↓
Optional: Show detailed output in Output Channel
```

### YAML Generation Flow
```
User Action
    ↓
Right-click folder (URI passed to command)
    ↓
Show OpenDialog: "Select YAML file"
    ↓
User selects: "example_structure.yaml"
    ↓
YamlParser.validateYamlStructure(yamlPath)
    ↓
Valid? → YamlParser.parseYamlFile(yamlPath)
    ↓
Returns: FolderNode[]
    ↓
FolderCreator.createStructure(targetPath, structure)
    ↓
Recursively process:
    structure:
      - folder: "authentication"
        children:
          - folder: "data"
            children:
              - folder: "datasources"
                files: ["auth_remote_datasource.dart", ...]
    ↓
Create folders and files according to structure
    ↓
Return CreationResult
    ↓
Show notification with counts
    ↓
Optional: View details in Output Channel
```

## 🎯 Type Hierarchy

```
┌──────────────────────────────────────┐
│          YamlStructure               │
│  {                                   │
│    structure: (FolderNode|FileNode)[]│
│  }                                   │
└──────────────┬───────────────────────┘
               │
               ├─────────────┬──────────────┐
               ▼             ▼              ▼
         ┌──────────┐  ┌──────────┐  ┌──────────┐
         │FolderNode│  │ FileNode │  │ Template │
         ├──────────┤  ├──────────┤  ├──────────┤
         │ folder   │  │ file     │  │ name     │
         │ children?│  │ content? │  │ descrip. │
         │ files?   │  └──────────┘  │ structure│
         └──────────┘                └──────────┘
               │                           │
               │                           │
               ▼                           ▼
    children: (FolderNode|FileNode)[]  structure: FolderNode[]
               │
               └─── Recursive structure
```

## 📦 Package.json Contributions

```json
{
  "contributes": {
    "commands": [
      {
        "command": "clean-arch-folder-generator.generateFromTemplate",
        "title": "Generate from Template"
      },
      {
        "command": "clean-arch-folder-generator.generateFromYaml",
        "title": "Generate from YAML File"
      }
    ],
    "menus": {
      "explorer/context": [
        {
          "submenu": "clean-arch-folder-generator.submenu",
          "when": "explorerResourceIsFolder"  ← Only on folders!
        }
      ],
      "clean-arch-folder-generator.submenu": [
        {
          "command": "...generateFromTemplate"
        },
        {
          "command": "...generateFromYaml"
        }
      ]
    },
    "submenus": [
      {
        "id": "clean-arch-folder-generator.submenu",
        "label": "Generate Clean Architecture Structure"
      }
    ]
  }
}
```

## 🔐 Error Handling Strategy

```
┌─────────────────────────────────────────┐
│         Try-Catch Layers                │
└─────────────────────────────────────────┘

Layer 1: Command Handlers (extension.ts)
├─ Catch: All errors from managers
└─ Action: Show error notification to user

Layer 2: YamlParser
├─ Catch: File read errors, YAML parse errors
└─ Action: Throw descriptive error message

Layer 3: FolderCreator
├─ Catch: File system errors per folder/file
├─ Action: Add to errors array, continue processing
└─ Return: CreationResult with errors

Layer 4: File System Operations
├─ Check: File exists before creating
├─ Check: Directory exists before writing
└─ Action: Throw if operation fails
```

## 🎨 UI Components Used

```
VS Code API Components:

1. vscode.window.showQuickPick()
   - Template selection
   - Returns: Selected template type

2. vscode.window.showOpenDialog()
   - YAML file selection
   - Folder selection (future)
   - Returns: URI[]

3. vscode.window.showInputBox()
   - Feature name input
   - Returns: string | undefined

4. vscode.window.withProgress()
   - Shows progress notification
   - Updates progress messages
   - Non-cancellable

5. vscode.window.showInformationMessage()
   - Success notifications
   - With action buttons ("View Details")

6. vscode.window.showErrorMessage()
   - Error notifications
   - No action buttons needed

7. vscode.window.createOutputChannel()
   - Detailed logging
   - Created on demand
   - Shown when user clicks "View Details"
```

## 🚀 Activation Sequence

```
VS Code Starts
    ↓
User opens workspace with folders
    ↓
Extension declared in package.json
    ↓
Activation Events:
  - onCommand:clean-arch-folder-generator.generateFromTemplate
  - onCommand:clean-arch-folder-generator.generateFromYaml
    ↓
User right-clicks folder → Context menu appears
    ↓
User clicks menu item → Command triggered
    ↓
Extension activates (if not already)
    ↓
activate() function runs
    ↓
Initialize:
  - new TemplateManager()
  - new YamlParser()
  - new FolderCreator()
    ↓
Register commands with vscode.commands.registerCommand()
    ↓
Add to context.subscriptions
    ↓
Extension is ready!
    ↓
Command handler executes
```

## 🔧 Build Process

```
Source Code (TypeScript)
    ↓
tsconfig.json configuration
    ↓
TypeScript Compiler (tsc)
    ↓
Compiled JavaScript (out/ directory)
    ├─ extension.js
    ├─ types.js
    ├─ templateManager.js
    ├─ yamlParser.js
    └─ folderCreator.js
    ↓
Source Maps (.js.map files)
    ↓
VS Code loads out/extension.js
    ↓
Extension runs!
```

## 📊 Dependency Graph

```
extension.ts
    ├─ imports: vscode
    ├─ imports: templateManager
    ├─ imports: yamlParser
    ├─ imports: folderCreator
    └─ imports: types

templateManager.ts
    └─ imports: types

yamlParser.ts
    ├─ imports: js-yaml (npm package)
    ├─ imports: fs (Node.js)
    └─ imports: types

folderCreator.ts
    ├─ imports: fs (Node.js)
    ├─ imports: path (Node.js)
    └─ imports: types

types.ts
    └─ No imports (pure types)
```

## 🎯 Design Patterns Used

1. **Factory Pattern**: TemplateManager creates templates
2. **Builder Pattern**: FolderCreator builds structures recursively
3. **Parser Pattern**: YamlParser transforms YAML to internal structure
4. **Observer Pattern**: VS Code extension API (command registration)
5. **Strategy Pattern**: Different generation strategies (template vs YAML)

---

This architecture ensures:
- ✅ Separation of concerns
- ✅ Type safety
- ✅ Testability
- ✅ Maintainability
- ✅ Extensibility

