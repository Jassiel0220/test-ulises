import { useState } from 'react';
import { Checkbox } from '../../components/ui/Checkbox';
import { Button } from '../../components/ui/Button';

interface Step3Props {
  selectedWorkflows: string[];
  selectedMcps: string[];
  onNext: (workflows: string[], mcps: string[]) => void;
  onBack: () => void;
}

const WORKFLOWS = [
  {
    id: 'mention',
    name: 'Claude Mention',
    description: 'Respond to @claude mentions in PRs and issues',
  },
  {
    id: 'code_review',
    name: 'Code Review',
    description: 'Automated code review on PR open/update',
  },
];

const MCPS = [
  {
    id: 'playwright',
    name: 'Playwright MCP',
    description: 'Browser testing and visual inspection capabilities',
  },
];

export default function Step3_WorkflowSelect({
  selectedWorkflows,
  selectedMcps,
  onNext,
  onBack,
}: Step3Props) {
  const [workflows, setWorkflows] = useState(new Set(selectedWorkflows));
  const [mcps, setMcps] = useState(new Set(selectedMcps));
  const [errors, setErrors] = useState<string>('');

  const toggleWorkflow = (id: string) => {
    const newWorkflows = new Set(workflows);
    if (newWorkflows.has(id)) {
      newWorkflows.delete(id);
    } else {
      newWorkflows.add(id);
    }
    setWorkflows(newWorkflows);
  };

  const toggleMcp = (id: string) => {
    const newMcps = new Set(mcps);
    if (newMcps.has(id)) {
      newMcps.delete(id);
    } else {
      newMcps.add(id);
    }
    setMcps(newMcps);
  };

  const handleNext = () => {
    if (workflows.size === 0) {
      setErrors('Select at least one workflow');
      return;
    }
    setErrors('');
    onNext(Array.from(workflows), Array.from(mcps));
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Workflows</h2>
        <p className="text-gray-600">Choose which AI workflows to install</p>
      </div>

      {errors && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{errors}</p>
        </div>
      )}

      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900">Workflows</h3>
        {WORKFLOWS.map((workflow) => (
          <label
            key={workflow.id}
            className="flex items-start p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
          >
            <Checkbox
              checked={workflows.has(workflow.id)}
              onChange={() => toggleWorkflow(workflow.id)}
            />
            <div className="ml-3 flex-1">
              <div className="font-medium text-gray-900">{workflow.name}</div>
              <div className="text-sm text-gray-500">{workflow.description}</div>
            </div>
          </label>
        ))}
      </div>

      <div className="space-y-3 pt-4 border-t">
        <h3 className="font-semibold text-gray-900">Optional: MCP Servers</h3>
        {MCPS.map((mcp) => (
          <label
            key={mcp.id}
            className="flex items-start p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
          >
            <Checkbox
              checked={mcps.has(mcp.id)}
              onChange={() => toggleMcp(mcp.id)}
            />
            <div className="ml-3 flex-1">
              <div className="font-medium text-gray-900">{mcp.name}</div>
              <div className="text-sm text-gray-500">{mcp.description}</div>
            </div>
          </label>
        ))}
      </div>

      <div className="flex gap-4 justify-between pt-4 border-t">
        <Button variant="secondary" onClick={onBack}>
          ← Back
        </Button>
        <Button onClick={handleNext}>
          Next
        </Button>
      </div>
    </div>
  );
}
