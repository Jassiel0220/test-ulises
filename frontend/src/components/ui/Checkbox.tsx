import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Checkbox({ label, id, ...props }: CheckboxProps) {
  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
        id={id}
        {...props}
      />
      {label && (
        <label htmlFor={id} className="ml-2 text-sm font-medium text-gray-900 cursor-pointer">
          {label}
        </label>
      )}
    </div>
  );
}
