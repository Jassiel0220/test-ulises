import { redirectToGitHubAuth } from '../api/auth';
import { Button } from '../components/ui/Button';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">GitHub Workflow Installer</h1>
          <p className="text-gray-600">Automatically install AI workflows to your repositories</p>
        </div>

        <div className="space-y-4">
          <p className="text-gray-700 text-sm">
            Connect your GitHub account to get started. This will allow us to install workflows on your repositories.
          </p>

          <Button onClick={redirectToGitHubAuth} size="lg" className="w-full">
            ✓ Connect GitHub
          </Button>

          <p className="text-xs text-gray-500 text-center">
            We only request access to repositories you authorize. See our privacy policy for details.
          </p>
        </div>
      </div>
    </div>
  );
}
