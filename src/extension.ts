import * as vscode from 'vscode';
import * as path from 'path';
import { TemplateManager } from './templateManager';
import { YamlParser } from './yamlParser';
import { FolderCreator } from './folderCreator';
import { TemplateType } from './types';

let templateManager: TemplateManager;
let yamlParser: YamlParser;
let folderCreator: FolderCreator;

export function activate(context: vscode.ExtensionContext) {
    console.log('Clean Architecture Folder Generator is now active!');

    // Initialize managers
    templateManager = new TemplateManager();
    yamlParser = new YamlParser();
    folderCreator = new FolderCreator();

    // Register command: Generate from Template
    const generateFromTemplate = vscode.commands.registerCommand(
        'clean-arch-folder-generator.generateFromTemplate',
        async (uri: vscode.Uri) => {
            await handleGenerateFromTemplate(uri);
        }
    );

    // Register command: Generate from YAML
    const generateFromYaml = vscode.commands.registerCommand(
        'clean-arch-folder-generator.generateFromYaml',
        async (uri: vscode.Uri) => {
            await handleGenerateFromYaml(uri);
        }
    );

    context.subscriptions.push(generateFromTemplate, generateFromYaml);
}

/**
 * Handle generation from predefined template
 */
async function handleGenerateFromTemplate(uri: vscode.Uri): Promise<void> {
    try {
        // Get target folder path
        const targetPath = uri?.fsPath;
        if (!targetPath) {
            vscode.window.showErrorMessage('No folder selected');
            return;
        }

        // Show template picker
        const templates = templateManager.getTemplateNames();
        const selected = await vscode.window.showQuickPick(templates, {
            placeHolder: 'Select a Clean Architecture template',
            ignoreFocusOut: true
        });

        if (!selected) {
            return; // User cancelled
        }

        // Get the template
        const template = templateManager.getTemplate(selected.value as TemplateType);
        if (!template) {
            vscode.window.showErrorMessage('Template not found');
            return;
        }

        // Confirm generation
        const featureName = await vscode.window.showInputBox({
            prompt: 'Enter feature/module name (optional)',
            placeHolder: 'my_feature',
            ignoreFocusOut: true
        });

        // Create base folder if feature name provided
        const basePath = featureName 
            ? path.join(targetPath, featureName)
            : targetPath;

        // Show progress
        await vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: 'Generating Clean Architecture structure...',
            cancellable: false
        }, async (progress) => {
            progress.report({ increment: 0, message: 'Creating folders...' });

            // Generate structure
            const result = await folderCreator.createStructure(basePath, template.structure);

            progress.report({ increment: 100, message: 'Done!' });

            if (result.success) {
                const message = `✅ Successfully created ${result.createdFolders.length} folders`;
                vscode.window.showInformationMessage(message);
                
                // Show output details
                const viewDetails = await vscode.window.showInformationMessage(
                    message,
                    'View Details'
                );
                
                if (viewDetails) {
                    showCreationDetails(result);
                }
            } else {
                vscode.window.showErrorMessage(
                    `⚠️ Generation completed with ${result.errors.length} error(s). Check output for details.`
                );
                showCreationDetails(result);
            }
        });

    } catch (error) {
        vscode.window.showErrorMessage(
            `Error: ${error instanceof Error ? error.message : String(error)}`
        );
    }
}

/**
 * Handle generation from YAML file
 */
async function handleGenerateFromYaml(uri: vscode.Uri): Promise<void> {
    try {
        // Get target folder path
        const targetPath = uri?.fsPath;
        if (!targetPath) {
            vscode.window.showErrorMessage('No folder selected');
            return;
        }

        // Ask user to select YAML file
        const yamlFiles = await vscode.window.showOpenDialog({
            canSelectFiles: true,
            canSelectFolders: false,
            canSelectMany: false,
            filters: {
                // eslint-disable-next-line @typescript-eslint/naming-convention
                'YAML files': ['yaml', 'yml']
            },
            openLabel: 'Select YAML Structure File'
        });

        if (!yamlFiles || yamlFiles.length === 0) {
            return; // User cancelled
        }

        const yamlPath = yamlFiles[0].fsPath;

        // Validate YAML structure
        const validation = yamlParser.validateYamlStructure(yamlPath);
        if (!validation.valid) {
            vscode.window.showErrorMessage(`Invalid YAML: ${validation.error}`);
            return;
        }

        // Parse YAML
        const structure = yamlParser.parseYamlFile(yamlPath);

        // Show progress
        await vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: 'Generating structure from YAML...',
            cancellable: false
        }, async (progress) => {
            progress.report({ increment: 0, message: 'Parsing YAML...' });

            // Generate structure
            const result = await folderCreator.createStructure(targetPath, structure);

            progress.report({ increment: 100, message: 'Done!' });

            if (result.success) {
                const message = `✅ Successfully created ${result.createdFolders.length} folders and ${result.createdFiles.length} files`;
                vscode.window.showInformationMessage(message);
                
                // Show output details
                const viewDetails = await vscode.window.showInformationMessage(
                    message,
                    'View Details'
                );
                
                if (viewDetails) {
                    showCreationDetails(result);
                }
            } else {
                vscode.window.showErrorMessage(
                    `⚠️ Generation completed with ${result.errors.length} error(s). Check output for details.`
                );
                showCreationDetails(result);
            }
        });

    } catch (error) {
        vscode.window.showErrorMessage(
            `Error: ${error instanceof Error ? error.message : String(error)}`
        );
    }
}

/**
 * Show creation details in output channel
 */
function showCreationDetails(result: { createdFolders: string[]; createdFiles: string[]; errors: string[] }): void {
    const outputChannel = vscode.window.createOutputChannel('Clean Architecture Generator');
    outputChannel.clear();
    outputChannel.appendLine('=== Clean Architecture Structure Generation ===\n');
    
    outputChannel.appendLine(`✅ Created ${result.createdFolders.length} folder(s):`);
    result.createdFolders.forEach(folder => {
        outputChannel.appendLine(`  📁 ${folder}`);
    });
    
    if (result.createdFiles.length > 0) {
        outputChannel.appendLine(`\n✅ Created ${result.createdFiles.length} file(s):`);
        result.createdFiles.forEach(file => {
            outputChannel.appendLine(`  📄 ${file}`);
        });
    }
    
    if (result.errors.length > 0) {
        outputChannel.appendLine(`\n⚠️ ${result.errors.length} error(s):`);
        result.errors.forEach(error => {
            outputChannel.appendLine(`  ❌ ${error}`);
        });
    }
    
    outputChannel.show();
}

export function deactivate() {}

