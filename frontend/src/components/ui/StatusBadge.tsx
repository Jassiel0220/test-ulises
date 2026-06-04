interface StatusBadgeProps {
  status: 'pending' | 'running' | 'success' | 'failed';
  label?: string;
}

const statusClasses = {
  pending: 'bg-gray-100 text-gray-800',
  running: 'bg-blue-100 text-blue-800',
  success: 'bg-green-100 text-green-800',
  failed: 'bg-red-100 text-red-800',
};

const statusLabels = {
  pending: 'Pending',
  running: 'Running...',
  success: 'Success',
  failed: 'Failed',
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status]}`}>
      {label || statusLabels[status]}
    </span>
  );
}
