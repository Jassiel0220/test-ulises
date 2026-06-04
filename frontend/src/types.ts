// Local type definitions for frontend
// Copied from shared-types/index.ts

export interface User {
  githubId: number;
  username: string;
  email?: string;
}

export interface Repository {
  fullName: string;
  name: string;
  owner: string;
  private: boolean;
  defaultBranch: string;
  updatedAt: string | null;
}

export interface JobStep {
  step: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  message?: string;
}

export interface WizardFormData {
  selectedRepos: string[];
  projectName: string;
  environment: string;
  selectedWorkflows: string[];
  selectedMcps: string[];
  customInstructions: string;
}
