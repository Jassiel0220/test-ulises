import { useState } from 'react';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';

interface Step4Props {
  customInstructions: string;
  onNext: (instructions: string) => void;
  onBack: () => void;
}

const CHAR_LIMIT = 4000;

export default function Step4_CustomInstructions({
  customInstructions,
  onNext,
  onBack,
}: Step4Props) {
  const [instructions, setInstructions] = useState(customInstructions);

  const handleNext = () => {
    onNext(instructions);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Custom Instructions</h2>
        <p className="text-gray-600">
          Provide context about your project (optional). Claude will use this when analyzing your code.
        </p>
      </div>

      <Textarea
        placeholder="e.g., The application runs on localhost:3000. Database: PostgreSQL. Logs are in logs.txt. Server is already running on port 5000..."
        value={instructions}
        onChange={(e) => setInstructions(e.target.value.slice(0, CHAR_LIMIT))}
        charLimit={CHAR_LIMIT}
      />

      <p className="text-sm text-gray-500">
        Provide any context that might help Claude understand your codebase better.
      </p>

      <div className="flex gap-4 justify-between pt-4 border-t">
        <Button variant="secondary" onClick={onBack}>
          ← Back
        </Button>
        <Button onClick={handleNext}>
          Review & Install
        </Button>
      </div>
    </div>
  );
}
