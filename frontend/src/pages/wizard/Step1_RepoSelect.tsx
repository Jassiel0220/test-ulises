import { useState, useMemo } from 'react';
import { useRepositories } from '../../hooks/useRepositories';
import { Checkbox } from '../../components/ui/Checkbox';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

interface Step1Props {
  selectedRepos: string[];
  onNext: (repos: string[]) => void;
}

export default function Step1_RepoSelect({ selectedRepos, onNext }: Step1Props) {
  const { data: repositories, isLoading, error } = useRepositories();
  const [searchTerm, setSearchTerm] = useState('');
  const [selected, setSelected] = useState(new Set(selectedRepos));

  const filtered = useMemo(() => {
    if (!repositories) return [];
    return repositories.filter(
      (repo) =>
        repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        repo.owner.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [repositories, searchTerm]);

  const toggleRepo = (fullName: string) => {
    const newSelected = new Set(selected);
    if (newSelected.has(fullName)) {
      newSelected.delete(fullName);
    } else {
      newSelected.add(fullName);
    }
    setSelected(newSelected);
  };

  const handleNext = () => {
    if (selected.size === 0) return;
    onNext(Array.from(selected));
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading repositories...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Error loading repositories: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Repositories</h2>
        <p className="text-gray-600">Choose one or more repositories to install workflows</p>
      </div>

      <Input
        placeholder="Search by name or owner..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="border rounded-lg divide-y max-h-96 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            {repositories?.length === 0 ? 'No repositories found' : 'No matching repositories'}
          </div>
        ) : (
          filtered.map((repo) => (
            <label key={repo.fullName} className="flex items-center p-3 hover:bg-gray-50 cursor-pointer">
              <Checkbox
                checked={selected.has(repo.fullName)}
                onChange={() => toggleRepo(repo.fullName)}
              />
              <div className="ml-3 flex-1">
                <div className="font-medium text-gray-900">{repo.name}</div>
                <div className="text-sm text-gray-500">{repo.owner}</div>
              </div>
              {repo.private && <span className="text-xs bg-gray-200 px-2 py-1 rounded">Private</span>}
            </label>
          ))
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <p className="text-sm text-gray-600">{selected.size} selected</p>
        <Button onClick={handleNext} disabled={selected.size === 0}>
          Next
        </Button>
      </div>
    </div>
  );
}
