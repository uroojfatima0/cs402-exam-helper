import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

// A lightweight custom renderer to avoid heavy dependencies for this specific task
// Handles headings, bold, and lists which are requested in the prompt.
export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const lines = content.split('\n');
  
  return (
    <div className="space-y-3 text-slate-700 leading-relaxed">
      {lines.map((line, index) => {
        // Headers
        if (line.startsWith('### ')) {
          return <h4 key={index} className="text-lg font-bold text-indigo-700 mt-4">{parseBold(line.replace('### ', ''))}</h4>;
        }
        if (line.startsWith('## ')) {
          return <h3 key={index} className="text-xl font-bold text-indigo-800 mt-6 border-b border-indigo-100 pb-1">{parseBold(line.replace('## ', ''))}</h3>;
        }
        if (line.startsWith('# ')) {
          return <h2 key={index} className="text-2xl font-bold text-indigo-900 mt-6">{parseBold(line.replace('# ', ''))}</h2>;
        }
        
        // List items
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          return (
            <div key={index} className="flex items-start ml-4">
              <span className="mr-2 text-indigo-500">•</span>
              <span>{parseBold(line.replace(/^[-*]\s/, ''))}</span>
            </div>
          );
        }

        // Empty lines
        if (line.trim() === '') {
          return <div key={index} className="h-2"></div>;
        }

        // Paragraphs
        return <p key={index} className="mb-2">{parseBold(line)}</p>;
      })}
    </div>
  );
};

// Helper to parse **bold** syntax
const parseBold = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};
