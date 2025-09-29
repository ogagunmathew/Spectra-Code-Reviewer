
import React from 'react';

interface CodeInputProps {
  code: string;
  onCodeChange: (code: string) => void;
}

export const CodeInput: React.FC<CodeInputProps> = ({ code, onCodeChange }) => {
  return (
    <div className="flex-grow flex flex-col">
      <label htmlFor="code-input" className="block text-sm font-medium text-gray-300 mb-1">
        Code to Review
      </label>
      <textarea
        id="code-input"
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        placeholder="Paste your code here..."
        className="w-full flex-grow bg-gray-800 border border-gray-600 text-gray-200 rounded-lg p-3 font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition resize-none"
        spellCheck="false"
      />
    </div>
  );
};
