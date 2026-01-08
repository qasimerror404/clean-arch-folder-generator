import * as fs from 'fs';
import * as path from 'path';
import { FolderNode } from './types';

/**
 * Creates folders and files based on structure definitions
 */
export class FolderCreator {
    private createdFolders: string[] = [];
    private createdFiles: string[] = [];
    private errors: string[] = [];

    /**
     * Create folder structure from nodes
     */
    async createStructure(basePath: string, structure: FolderNode[]): Promise<CreationResult> {
        this.createdFolders = [];
        this.createdFiles = [];
        this.errors = [];

        try {
            for (const node of structure) {
                await this.createNode(basePath, node);
            }

            return {
                success: this.errors.length === 0,
                createdFolders: this.createdFolders,
                createdFiles: this.createdFiles,
                errors: this.errors
            };
        } catch (error) {
            this.errors.push(error instanceof Error ? error.message : String(error));
            return {
                success: false,
                createdFolders: this.createdFolders,
                createdFiles: this.createdFiles,
                errors: this.errors
            };
        }
    }

    /**
     * Create a single node (folder with its children)
     */
    private async createNode(basePath: string, node: FolderNode): Promise<void> {
        const folderPath = path.join(basePath, node.folder);

        // Create the folder
        try {
            await this.createFolder(folderPath);
            this.createdFolders.push(folderPath);
        } catch (error) {
            this.errors.push(`Failed to create folder ${folderPath}: ${error}`);
            return;
        }

        // Create any files in this folder
        if (node.files && node.files.length > 0) {
            for (const fileName of node.files) {
                try {
                    const filePath = path.join(folderPath, fileName);
                    await this.createFile(filePath, '');
                    this.createdFiles.push(filePath);
                } catch (error) {
                    this.errors.push(`Failed to create file ${fileName}: ${error}`);
                }
            }
        }

        // Recursively create children
        if (node.children && node.children.length > 0) {
            for (const child of node.children) {
                // Type guard: only process FolderNode children
                if ('folder' in child) {
                    await this.createNode(folderPath, child);
                }
            }
        }
    }

    /**
     * Create a folder
     */
    private async createFolder(folderPath: string): Promise<void> {
        if (!fs.existsSync(folderPath)) {
            fs.mkdirSync(folderPath, { recursive: true });
        }
    }

    /**
     * Create a file with optional content
     */
    private async createFile(filePath: string, content: string = ''): Promise<void> {
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        // Don't overwrite existing files
        if (fs.existsSync(filePath)) {
            throw new Error(`File already exists: ${filePath}`);
        }

        fs.writeFileSync(filePath, content, 'utf8');
    }

    /**
     * Get a summary of the creation process
     */
    getSummary(): string {
        const summary = [
            `Created ${this.createdFolders.length} folder(s)`,
            `Created ${this.createdFiles.length} file(s)`
        ];

        if (this.errors.length > 0) {
            summary.push(`Encountered ${this.errors.length} error(s)`);
        }

        return summary.join('\n');
    }
}

export interface CreationResult {
    success: boolean;
    createdFolders: string[];
    createdFiles: string[];
    errors: string[];
}

