import * as yaml from 'js-yaml';
import * as fs from 'fs';
import { YamlStructure, FolderNode, FileNode } from './types';

/**
 * Parses YAML files containing folder structure definitions
 */
export class YamlParser {
    /**
     * Parse a YAML file and return the structure
     */
    parseYamlFile(filePath: string): FolderNode[] {
        try {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const parsed = yaml.load(fileContent) as YamlStructure;

            if (!parsed || !parsed.structure) {
                throw new Error('Invalid YAML structure. Must contain a "structure" root element.');
            }

            return this.validateAndNormalize(parsed.structure);
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(`Failed to parse YAML file: ${error.message}`);
            }
            throw error;
        }
    }

    /**
     * Validate and normalize the parsed structure
     */
    private validateAndNormalize(structure: any[]): FolderNode[] {
        const normalized: FolderNode[] = [];

        for (const item of structure) {
            if (this.isFolderNode(item)) {
                normalized.push({
                    folder: item.folder,
                    children: item.children ? this.validateAndNormalize(item.children) : [],
                    files: item.files || []
                });
            } else if (this.isFileNode(item)) {
                // Convert file nodes to folder nodes for consistent processing
                // Files will be handled by the folderCreator
                const fileName = item.file;
                const parentFolder = normalized[normalized.length - 1];
                if (parentFolder) {
                    if (!parentFolder.files) {
                        parentFolder.files = [];
                    }
                    parentFolder.files.push(fileName);
                }
            }
        }

        return normalized;
    }

    /**
     * Type guard for FolderNode
     */
    private isFolderNode(item: any): item is FolderNode {
        return item && typeof item === 'object' && 'folder' in item;
    }

    /**
     * Type guard for FileNode
     */
    private isFileNode(item: any): item is FileNode {
        return item && typeof item === 'object' && 'file' in item;
    }

    /**
     * Validate YAML structure before parsing
     */
    validateYamlStructure(filePath: string): { valid: boolean; error?: string } {
        try {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const parsed = yaml.load(fileContent) as any;

            if (!parsed) {
                return { valid: false, error: 'Empty YAML file' };
            }

            if (!parsed.structure) {
                return { valid: false, error: 'Missing "structure" root element' };
            }

            if (!Array.isArray(parsed.structure)) {
                return { valid: false, error: '"structure" must be an array' };
            }

            return { valid: true };
        } catch (error) {
            return {
                valid: false,
                error: error instanceof Error ? error.message : 'Unknown error'
            };
        }
    }
}

