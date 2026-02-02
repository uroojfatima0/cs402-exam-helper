import React, { useState } from 'react';
import { ShortQuestion } from '../types';
import { ChevronDown, ChevronUp, BookOpen } from 'lucide-react';

interface ShortQuestionCardProps {
  item: ShortQuestion;
  index: number;
}

export const ShortQuestionCard: React.FC<ShortQuestionCardProps> = ({ item, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-4 transition-all duration-200 hover:shadow-md">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start justify-between p-5 text-left bg-white hover:bg-slate-50 transition-colors"
      >
        <div className="flex gap-4">
          <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold text-sm">
            Q{index + 1}
          </span>
          <h3 className="text-lg font-medium text-slate-800 pt-1 pr-4">{item.question}</h3>
        </div>
        <div className="pt-1 text-slate-400">
            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {isOpen && (
        <div className="p-6 pt-0 bg-slate-50 border-t border-slate-100">
           <div className="mt-4 bg-white p-5 rounded-lg border border-blue-100 shadow-sm">
              <div className="flex items-center gap-2 mb-2 text-blue-600 font-semibold text-sm uppercase tracking-wide">
                  <BookOpen size={16} />
                  <span>Answer</span>
              </div>
              <p className="text-slate-700 leading-relaxed text-lg">
                {item.answer}
              </p>
           </div>
        </div>
      )}
    </div>
  );
};
