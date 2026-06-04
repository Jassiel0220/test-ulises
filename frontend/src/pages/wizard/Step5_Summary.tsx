import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';

interface Step5Props {
  selectedRepos: string[];
  projectName: string;
  environment: string;
  selectedWorkflows: string[];
  selectedMcps: string[];
  customInstructions: string;
  onInstall: () => void;
  onBack: () => void;
}

export default function Step5_Summary({
  selectedRepos,
  projectName,
  environment,
  selectedWorkflows,
  selectedMcps,
  customInstructions,
  onInstall,
  onBack,
}: Step5Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Install</h2>
        <p className="text-gray-600">Review your configuration before installing</p>
      </div>

      <div className="space-y-4">
        {/* Repositories */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">Repositories</h3>
          <div className="space-y-1">
            {selectedRepos.map((repo) => (
              <p key={repo} className="text-sm text-gray-600">
                ✓ {repo}
              </p>
            ))}
          </div>
        </div>

        {/* Project Config */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">Project Configuration</h3>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="text-gray-600">Project Name:</span> {projectName}
            </p>
            <p className="text-sm">
              <span className="text-gray-600">Environment:</span> {environment}
            </p>
          </div>
        </div>

        {/* Workflows */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">Workflows</h3>
          <div className="space-y-1">
            {selectedWorkflows.map((workflow) => (
              <p key={workflow} className="text-sm text-gray-600">
                ✓ {workflow}
              </p>
            ))}
          </div>
        </div>

        {/* MCPs */}
        {selectedMcps.length > 0 && (
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">MCP Servers</h3>
            <div className="space-y-1">
              {selectedMcps.map((mcp) => (
                <p key={mcp} className="text-sm text-gray-600">
                  ✓ {mcp}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Custom Instructions */}
        {customInstructions && (
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Custom Instructions</h3>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{customInstructions}</p>
          </div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          A pull request will be created on your repository with the workflow files. Review and merge it to activate the workflows.
        </p>
      </div>

      <div className="flex gap-4 justify-between pt-4 border-t">
        <Button variant="secondary" onClick={onBack}>
          ← Back
        </Button>
        <Button onClick={onInstall}>
          Install Workflows
        </Button>
      </div>
    </div>
  );
}
