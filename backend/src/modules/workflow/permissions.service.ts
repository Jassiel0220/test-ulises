interface WorkflowSelections {
  selectedWorkflows: string[];
  selectedMcps: string[];
}

const WORKFLOW_TOOLS: Record<string, string[]> = {
  mention: [
    'Bash',
    'Read',
    'Grep',
  ],
  code_review: [
    'Bash',
    'Read',
    'Grep',
    'Edit',
  ],
};

const MCP_TOOLS: Record<string, string[]> = {
  playwright: [
    'mcp__playwright__browser_snapshot',
    'mcp__playwright__browser_click',
    'mcp__playwright__browser_navigate',
    'mcp__playwright__browser_screenshot',
  ],
};

export function generatePermissions(selections: WorkflowSelections): string[] {
  const permissions = new Set<string>();

  // Add workflow permissions
  selections.selectedWorkflows.forEach((workflow) => {
    const tools = WORKFLOW_TOOLS[workflow] || [];
    tools.forEach((tool) => permissions.add(tool));
  });

  // Add MCP permissions
  selections.selectedMcps.forEach((mcp) => {
    const tools = MCP_TOOLS[mcp] || [];
    tools.forEach((tool) => permissions.add(tool));
  });

  return Array.from(permissions).sort();
}
