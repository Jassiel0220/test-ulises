import { WizardFormData } from '../../types';
import { renderTemplate } from '../templates/templates.service';
import { validateYAML, validateJSON } from '../templates/templateValidator';
import { generatePermissions } from './permissions.service';
import { generateMcpConfig } from './mcpConfig.service';

export interface GeneratedFile {
  path: string;
  content: string;
}

export interface GeneratedWorkflow {
  files: GeneratedFile[];
  permissions: string[];
}

// Sanitize user input to prevent template injection
function sanitizeForTemplate(input: string): string {
  return input
    .replace(/}}/g, '&#125;&#125;')
    .replace(/{%/g, '&#123;%');
}

export function generateWorkflow(formData: WizardFormData): GeneratedWorkflow {
  const files: GeneratedFile[] = [];
  const sanitizedInstructions = sanitizeForTemplate(formData.customInstructions);

  // Prepare template data
  const templateData = {
    projectName: formData.projectName,
    environment: formData.environment,
    customInstructions: sanitizedInstructions,
    selectedMcps: formData.selectedMcps,
    mcpConfig: generateMcpConfig(formData.selectedMcps),
  };

  // Generate workflow files
  formData.selectedWorkflows.forEach((workflow) => {
    const rendered = renderTemplate(`${workflow}`, templateData);
    const validation = validateYAML(rendered);

    if (!validation.valid) {
      throw new Error(`Generated ${workflow}.yml is invalid YAML: ${validation.errors.join(', ')}`);
    }

    files.push({
      path: `.github/workflows/${workflow}.yml`,
      content: rendered,
    });
  });

  // Generate MCP config if selected
  if (formData.selectedMcps.length > 0) {
    const mcpConfig = generateMcpConfig(formData.selectedMcps);
    const mcpJson = JSON.stringify({ mcpServers: mcpConfig }, null, 2);
    const validation = validateJSON(mcpJson);

    if (!validation.valid) {
      throw new Error(`Generated MCP config is invalid JSON: ${validation.errors.join(', ')}`);
    }

    files.push({
      path: `.github/mcp/config.json`,
      content: mcpJson,
    });
  }

  const permissions = generatePermissions({
    selectedWorkflows: formData.selectedWorkflows,
    selectedMcps: formData.selectedMcps,
  });

  return {
    files,
    permissions,
  };
}
