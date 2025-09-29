
import React from 'react';

interface FeedbackDisplayProps {
  feedback: string;
}

// A simple component to render text parts with basic markdown-like features
const TextRenderer: React.FC<{ text: string }> = ({ text }) => {
    // This function processes a single line for markdown features
    const processLine = (line: string, key: number) => {
        if (line.startsWith('# ')) {
            return <h1 key={key} className="text-2xl font-bold mt-5 mb-2 text-white border-b border-gray-600 pb-1">{line.substring(2)}</h1>;
        }
        if (line.startsWith('## ')) {
            return <h2 key={key} className="text-xl font-bold mt-4 mb-2 text-gray-100">{line.substring(3)}</h2>;
        }
        if (line.startsWith('### ')) {
            return <h3 key={key} className="text-lg font-semibold mt-3 mb-1 text-gray-200">{line.substring(4)}</h3>;
        }
        if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
            const content = line.trim().substring(2).replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>').replace(/`(.*?)`/g, '<code class="bg-gray-700 text-indigo-300 px-1 py-0.5 rounded text-sm">$1</code>');
            return <li key={key} className="ml-5 my-1" dangerouslySetInnerHTML={{ __html: content }} />;
        }
        const content = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>').replace(/`(.*?)`/g, '<code class="bg-gray-700 text-indigo-300 px-1 py-0.5 rounded text-sm">$1</code>');
        return <p key={key} className="my-2" dangerouslySetInnerHTML={{ __html: content }} />;
    };
    
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let listItems: JSX.Element[] = [];

    lines.forEach((line, index) => {
        if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
            listItems.push(processLine(line, index));
        } else {
            if (listItems.length > 0) {
                elements.push(<ul key={`ul-${index}`} className="list-disc list-outside pl-5 space-y-1">{listItems}</ul>);
                listItems = [];
            }
            elements.push(processLine(line, index));
        }
    });

    if (listItems.length > 0) {
        elements.push(<ul key="ul-last" className="list-disc list-outside pl-5 space-y-1">{listItems}</ul>);
    }
    
    return <>{elements}</>;
};

export const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ feedback }) => {
  // Split by code blocks, keeping the delimiters
  const parts = feedback.split(/(```(?:\w+\n)?[\s\S]*?```)/g).filter(part => part);

  return (
    <div className="text-gray-300 leading-relaxed">
      {parts.map((part, index) => {
        if (part.startsWith('```')) {
          const langMatch = part.match(/^```(\w+)\n/);
          const language = langMatch ? langMatch[1] : '';
          const codeBlock = part.replace(/^```(?:\w+\n)?/, '').replace(/```$/, '');
          return (
            <div key={index} className="bg-gray-900 rounded-lg my-4 border border-gray-700">
               {language && <div className="text-xs text-gray-400 px-4 pt-2">{language}</div>}
               <pre className="p-4 overflow-x-auto">
                 <code className="font-mono text-sm text-cyan-300">{codeBlock}</code>
               </pre>
            </div>
          );
        }
        return <TextRenderer key={index} text={part} />;
      })}
    </div>
  );
};
