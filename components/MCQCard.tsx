import React from 'react';
import { MCQ } from '../types';
import { CheckCircle2, XCircle, HelpCircle, AlertCircle } from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';

interface MCQCardProps {
  mcq: MCQ;
  index: number;
  selectedOption?: number | null;
  onSelect: (optionIndex: number) => void;
}

export const MCQCard: React.FC<MCQCardProps> = ({ mcq, index, selectedOption, onSelect }) => {
  // Determine submission state based on whether an option is passed down
  const isSubmitted = selectedOption !== undefined && selectedOption !== null;

  const handleSubmit = (optionIndex: number) => {
    if (isSubmitted) return;
    onSelect(optionIndex);
  };

  const isCorrect = selectedOption === mcq.correctIndex;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all hover:shadow-md">
      <div className="p-6 sm:p-8">
        <div className="flex items-start gap-4 mb-6">
          <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 font-bold text-sm">
            {index + 1}
          </span>
          <h3 className="text-lg font-semibold text-slate-900 pt-1 leading-relaxed">{mcq.question}</h3>
        </div>

        <div className="space-y-3 pl-0 sm:pl-12">
          {mcq.options.map((option, idx) => {
            let itemClass = "w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center group relative ";
            
            if (isSubmitted) {
              if (idx === mcq.correctIndex) {
                // Correct answer always green after submit
                itemClass += "border-green-500 bg-green-50/50 text-green-900";
              } else if (idx === selectedOption && idx !== mcq.correctIndex) {
                // Wrong selection red
                itemClass += "border-red-400 bg-red-50/50 text-red-900";
              } else {
                // Others grayed out
                itemClass += "border-slate-100 bg-slate-50 text-slate-400 opacity-60";
              }
            } else {
              // Default state
              itemClass += "border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 text-slate-700 hover:shadow-sm";
            }

            return (
              <button
                key={idx}
                onClick={() => handleSubmit(idx)}
                disabled={isSubmitted}
                className={itemClass}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold ${
                    isSubmitted && idx === mcq.correctIndex ? 'border-green-500 bg-green-500 text-white' :
                    isSubmitted && idx === selectedOption ? 'border-red-500 bg-red-500 text-white' :
                    'border-slate-300 text-slate-400 group-hover:border-indigo-400 group-hover:text-indigo-500'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="font-medium">{option}</span>
                </div>
                {isSubmitted && idx === mcq.correctIndex && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                {isSubmitted && idx === selectedOption && idx !== mcq.correctIndex && <XCircle className="w-5 h-5 text-red-500" />}
              </button>
            );
          })}
        </div>
      </div>

      {isSubmitted && (
        <div className={`p-6 sm:p-8 border-t ${isCorrect ? 'bg-green-50/30 border-green-100' : 'bg-orange-50/30 border-orange-100'}`}>
          <div className="flex gap-4">
            {isCorrect ? (
              <div className="flex-shrink-0">
                 <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shadow-sm">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                 </div>
              </div>
            ) : (
              <div className="flex-shrink-0">
                 <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shadow-sm">
                    <AlertCircle className="w-6 h-6 text-orange-600" />
                 </div>
              </div>
            )}
            
            <div className="flex-1">
              <h4 className={`font-bold text-lg mb-2 ${isCorrect ? 'text-green-800' : 'text-orange-800'}`}>
                {isCorrect ? 'Correct!' : 'Needs Improvement'}
              </h4>
              
              <div className="text-slate-700 leading-relaxed">
                {isCorrect ? (
                  <p>{mcq.correctExplanation}</p>
                ) : (
                  <div>
                    <p className="mb-4 font-medium text-slate-800">
                      The correct answer is <span className="font-bold text-indigo-700">"{mcq.options[mcq.correctIndex]}"</span>.
                    </p>
                    <div className="bg-white p-5 rounded-xl border border-orange-200 text-sm text-slate-600 shadow-sm">
                      <div className="flex items-center gap-2 mb-2 text-orange-700 font-bold uppercase tracking-wide text-xs">
                        <HelpCircle size={14} />
                        Explanation
                      </div>
                      <MarkdownRenderer content={mcq.comprehensiveExplanation} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
