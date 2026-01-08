/**
 * Type definitions for the Clean Architecture Folder Generator
 */

export interface FolderNode {
    folder: string;
    children?: (FolderNode | FileNode)[];
    files?: string[];
}

export interface FileNode {
    file: string;
    content?: string;
}

export interface YamlStructure {
    structure: (FolderNode | FileNode)[];
}

export type TemplateType = 'feature' | 'layer' | 'module';

export interface Template {
    name: string;
    description: string;
    structure: FolderNode[];
}

export interface GenerationContext {
    targetPath: string;
    templateType?: TemplateType;
    yamlPath?: string;
}

