
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { LanguageSelector } from './components/LanguageSelector';
import { CodeInput } from './components/CodeInput';
import { FeedbackDisplay } from './components/FeedbackDisplay';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';
import { reviewCode } from './services/geminiService';
import { LANGUAGES } from './constants';

const App: React.FC = () => {
  const [code, setCode] = useState<string>('');
  const [language, setLanguage] = useState<string>(LANGUAGES[0].value);
  const [feedback, setFeedback] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCodeReview = useCallback(async () => {
    if (!code.trim()) {
      setError('Please enter some code to review.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setFeedback('');
    try {
      const result = await reviewCode(code, language);
      setFeedback(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [code, language]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <main className="flex flex-col md:flex-row min-h-screen">
        <div className="w-full md:w-1/2 p-4 sm:p-6 md:p-8 flex flex-col space-y-4 md:border-r md:border-gray-700">
          <Header />
          <LanguageSelector
            language={language}
            onLanguageChange={setLanguage}
            languages={LANGUAGES}
          />
          <CodeInput code={code} onCodeChange={setCode} />
          <button
            onClick={handleCodeReview}
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <Loader />
                Reviewing...
              </>
            ) : (
              'Review Code'
            )}
          </button>
        </div>

        <div className="w-full md:w-1/2 p-4 sm:p-6 md:p-8 overflow-y-auto" style={{maxHeight: '100vh'}}>
          <div className="bg-gray-800 rounded-lg p-6 h-full">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full">
                <Loader large={true} />
                <p className="mt-4 text-lg text-gray-400">Gemini is analyzing your code...</p>
              </div>
            )}
            {error && <ErrorMessage message={error} />}
            {feedback && <FeedbackDisplay feedback={feedback} />}
            {!isLoading && !error && !feedback && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <h2 className="text-2xl font-semibold text-white">Code Review Feedback</h2>
                <p className="mt-2 text-gray-400">
                  Your code review results will appear here. Paste your code on the left, select the language, and click "Review Code" to get started.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
