import { Template, FolderNode, TemplateType } from './types';

/**
 * Manages predefined Clean Architecture templates
 */
export class TemplateManager {
    private templates: Map<TemplateType, Template>;

    constructor() {
        this.templates = new Map();
        this.initializeTemplates();
    }

    private initializeTemplates(): void {
        // Feature-based Clean Architecture template
        this.templates.set('feature', {
            name: 'Feature-Based Structure',
            description: 'Organize by features with data, domain, and presentation layers',
            structure: [
                {
                    folder: 'data',
                    children: [
                        { folder: 'datasources', children: [] },
                        { folder: 'repositories', children: [] },
                        { folder: 'models', children: [] }
                    ]
                },
                {
                    folder: 'domain',
                    children: [
                        { folder: 'entities', children: [] },
                        { folder: 'repositories', children: [] },
                        { folder: 'usecases', children: [] }
                    ]
                },
                {
                    folder: 'presentation',
                    children: [
                        { folder: 'pages', children: [] },
                        { folder: 'widgets', children: [] },
                        { folder: 'bloc', children: [] }
                    ]
                }
            ]
        });

        // Layer-based Clean Architecture template
        this.templates.set('layer', {
            name: 'Layer-Based Structure',
            description: 'Traditional layered architecture with clear separation',
            structure: [
                {
                    folder: 'data',
                    children: [
                        { folder: 'datasources', children: [
                            { folder: 'local', children: [] },
                            { folder: 'remote', children: [] }
                        ]},
                        { folder: 'repositories', children: [] },
                        { folder: 'models', children: [] }
                    ]
                },
                {
                    folder: 'domain',
                    children: [
                        { folder: 'entities', children: [] },
                        { folder: 'repositories', children: [] },
                        { folder: 'usecases', children: [] },
                        { folder: 'failures', children: [] }
                    ]
                },
                {
                    folder: 'presentation',
                    children: [
                        { folder: 'pages', children: [] },
                        { folder: 'widgets', children: [] },
                        { folder: 'bloc', children: [] },
                        { folder: 'providers', children: [] }
                    ]
                },
                {
                    folder: 'core',
                    children: [
                        { folder: 'utils', children: [] },
                        { folder: 'constants', children: [] },
                        { folder: 'network', children: [] }
                    ]
                }
            ]
        });

        // Module-based Clean Architecture template
        this.templates.set('module', {
            name: 'Module-Based Structure',
            description: 'Self-contained modules with internal clean architecture',
            structure: [
                {
                    folder: 'lib',
                    children: [
                        {
                            folder: 'src',
                            children: [
                                {
                                    folder: 'features',
                                    children: [
                                        {
                                            folder: 'authentication',
                                            children: [
                                                { folder: 'data', children: [] },
                                                { folder: 'domain', children: [] },
                                                { folder: 'presentation', children: [] }
                                            ]
                                        },
                                        {
                                            folder: 'profile',
                                            children: [
                                                { folder: 'data', children: [] },
                                                { folder: 'domain', children: [] },
                                                { folder: 'presentation', children: [] }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    folder: 'core',
                                    children: [
                                        { folder: 'error', children: [] },
                                        { folder: 'network', children: [] },
                                        { folder: 'usecases', children: [] },
                                        { folder: 'utils', children: [] }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    folder: 'test',
                    children: [
                        { folder: 'features', children: [] },
                        { folder: 'core', children: [] }
                    ]
                }
            ]
        });
    }

    /**
     * Get a template by type
     */
    getTemplate(type: TemplateType): Template | undefined {
        return this.templates.get(type);
    }

    /**
     * Get all available templates
     */
    getAllTemplates(): Template[] {
        return Array.from(this.templates.values());
    }

    /**
     * Get template names for quick pick
     */
    getTemplateNames(): Array<{ label: string; description: string; value: TemplateType }> {
        return [
            {
                label: '$(file-directory) Feature-Based',
                description: 'Organize by features (data/domain/presentation)',
                value: 'feature'
            },
            {
                label: '$(layers) Layer-Based',
                description: 'Traditional layered architecture',
                value: 'layer'
            },
            {
                label: '$(package) Module-Based',
                description: 'Self-contained feature modules',
                value: 'module'
            }
        ];
    }
}

