
import React from 'react';

interface Language {
  value: string;
  label: string;
}

interface LanguageSelectorProps {
  language: string;
  onLanguageChange: (language: string) => void;
  languages: Language[];
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ language, onLanguageChange, languages }) => {
  return (
    <div>
      <label htmlFor="language-select" className="block text-sm font-medium text-gray-300 mb-1">
        Language
      </label>
      <select
        id="language-select"
        value={language}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
      >
        {languages.map((lang) => (
          <option key={lang.value} value={lang.value}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
};
