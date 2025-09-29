
import React from 'react';
import { CodeReviewIcon } from './icons/CodeReviewIcon';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center space-x-3 mb-2">
       <CodeReviewIcon className="w-10 h-10 text-indigo-400"/>
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Gemini Code Reviewer
        </h1>
        <p className="text-sm text-gray-400">
          Get instant, AI-powered feedback on your code.
        </p>
      </div>
    </header>
  );
};
