import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  charLimit?: number;
}

export function Textarea({ label, error, id, charLimit, value, ...props }: TextareaProps) {
  const charCount = typeof value === 'string' ? value.length : 0;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <textarea
        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
        id={id}
        value={value}
        {...props}
      />
      <div className="mt-1 flex justify-between">
        {error && <p className="text-sm text-red-600">{error}</p>}
        {charLimit && (
          <p className={`text-sm ${charCount >= charLimit ? 'text-red-600' : 'text-gray-500'}`}>
            {charCount}/{charLimit}
          </p>
        )}
      </div>
    </div>
  );
}
