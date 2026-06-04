import { useState } from 'react';
import Step1_RepoSelect from './Step1_RepoSelect';
import Step3_WorkflowSelect from './Step3_WorkflowSelect';
import Step4_CustomInstructions from './Step4_CustomInstructions';
import Step5_Summary from './Step5_Summary';

type Step = 1 | 2 | 3 | 4;

interface WizardState {
  selectedRepos: string[];
  projectName: string;
  environment: string;
  selectedWorkflows: string[];
  selectedMcps: string[];
  customInstructions: string;
}

const initialState: WizardState = {
  selectedRepos: [],
  projectName: 'My Project',
  environment: 'development',
  selectedWorkflows: [],
  selectedMcps: [],
  customInstructions: '',
};

export default function WizardPage() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [wizardState, setWizardState] = useState<WizardState>(initialState);

  const handleStep1Next = (repos: string[]) => {
    setWizardState({ ...wizardState, selectedRepos: repos });
    setCurrentStep(2);
  };

  const handleStep2Next = (workflows: string[], mcps: string[]) => {
    setWizardState({ ...wizardState, selectedWorkflows: workflows, selectedMcps: mcps });
    setCurrentStep(3);
  };

  const handleStep3Next = (instructions: string) => {
    setWizardState({ ...wizardState, customInstructions: instructions });
    setCurrentStep(4);
  };

  const handleInstall = () => {
    console.log('Installing workflows with:', wizardState);
    // Phase 6 will implement this
  };

  const handleBack = () => {
    setCurrentStep((prev) => (prev > 1 ? (prev - 1) as Step : prev));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-8 w-8 rounded-full flex items-center justify-center font-semibold ${
                  step <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step}
              </div>
            ))}
          </div>
          <div className="bg-gray-200 h-1 rounded-full">
            <div
              className="bg-blue-600 h-1 rounded-full transition-all"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* White Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {currentStep === 1 && (
            <Step1_RepoSelect
              selectedRepos={wizardState.selectedRepos}
              onNext={handleStep1Next}
            />
          )}

          {currentStep === 2 && (
            <Step3_WorkflowSelect
              selectedWorkflows={wizardState.selectedWorkflows}
              selectedMcps={wizardState.selectedMcps}
              onNext={handleStep2Next}
              onBack={handleBack}
            />
          )}

          {currentStep === 3 && (
            <Step4_CustomInstructions
              customInstructions={wizardState.customInstructions}
              onNext={handleStep3Next}
              onBack={handleBack}
            />
          )}

          {currentStep === 4 && (
            <Step5_Summary
              selectedRepos={wizardState.selectedRepos}
              projectName={wizardState.projectName}
              environment={wizardState.environment}
              selectedWorkflows={wizardState.selectedWorkflows}
              selectedMcps={wizardState.selectedMcps}
              customInstructions={wizardState.customInstructions}
              onInstall={handleInstall}
              onBack={handleBack}
            />
          )}
        </div>
      </div>
    </div>
  );
}
