import React, { useState, useEffect } from 'react';
import { ChapterContent } from './types';
import { PRELOADED_CHAPTERS, SUBJECT_INFO } from './data/content';
import { Book, FileText, List, BrainCircuit, Sparkles, GraduationCap, Info, Lightbulb, Share2 } from 'lucide-react';
import { MCQCard } from './components/MCQCard';
import { ShortQuestionCard } from './components/ShortQuestionCard';
import { MarkdownRenderer } from './components/MarkdownRenderer';

export default function App() {
  const [chapters, setChapters] = useState<ChapterContent[]>([]);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number | null>(null); // Null means showing Subject Overview
  const [activeTab, setActiveTab] = useState<'mcq' | 'short' | 'long'>('mcq');
  
  // State to store user selections: { [chapterId]: { [questionIndex]: selectedOptionIndex } }
  const [mcqSelections, setMcqSelections] = useState<Record<string, Record<number, number>>>({});

  useEffect(() => {
    setChapters(PRELOADED_CHAPTERS);
  }, []);

  const currentChapter = activeChapterIndex !== null ? chapters[activeChapterIndex] : null;

  const handleHomeClick = () => {
    setActiveChapterIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMCQSelect = (chapterId: string, questionIndex: number, optionIndex: number) => {
    setMcqSelections(prev => ({
      ...prev,
      [chapterId]: {
        ...(prev[chapterId] || {}),
        [questionIndex]: optionIndex
      }
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-900">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-80 bg-white border-r border-slate-200 h-auto md:h-screen sticky top-0 flex flex-col z-10 shadow-sm">
        {/* Logo / Home Button */}
        <div 
          onClick={handleHomeClick}
          className="p-6 border-b border-slate-100 flex items-center gap-3 bg-gradient-to-r from-indigo-700 to-indigo-800 text-white cursor-pointer hover:shadow-md hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200 group"
          role="button"
          aria-label="Go to Subject Overview"
        >
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm group-hover:bg-white/30 transition-colors">
            <BrainCircuit size={24} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">CS402 Helper</h1>
            <p className="text-xs text-indigo-100 opacity-80 group-hover:opacity-100">Theory of Automata</p>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <div className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Book size={14} />
            <span>Lecture Series</span>
          </div>
          {chapters.map((chapter, idx) => (
            <button
              key={chapter.id}
              onClick={() => {
                setActiveChapterIndex(idx);
                setActiveTab('mcq');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 border-l-4 ${
                activeChapterIndex === idx 
                  ? 'bg-indigo-50 border-indigo-600 text-indigo-800 shadow-sm' 
                  : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="line-clamp-1">{chapter.chapterTitle}</div>
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
           <div className="text-xs text-slate-400 text-center">
             Complete Handout Coverage (Lec 1-45)
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden bg-slate-50">
        
        {/* Conditional Rendering: Subject Overview OR Active Lecture */}
        {activeChapterIndex === null ? (
          <div className="flex-1 overflow-y-auto p-6 sm:p-10">
            <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center space-y-4 mb-12">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-100 text-indigo-600 mb-4 shadow-sm">
                  <BrainCircuit size={40} />
                </div>
                <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">{SUBJECT_INFO.title}</h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">{SUBJECT_INFO.description}</p>
                <div className="flex flex-wrap justify-center gap-2 mt-6">
                  <span className="px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold shadow-sm">{SUBJECT_INFO.code}</span>
                  <span className="px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-bold shadow-sm">45 Lectures</span>
                  <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold shadow-sm">Complete Course</span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 bg-amber-100 rounded-xl text-amber-600"><Lightbulb size={24} /></div>
                    <h3 className="text-xl font-bold text-slate-900">Why this Subject?</h3>
                  </div>
                  <ul className="space-y-3">
                    {SUBJECT_INFO.importance.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-700">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-600"><GraduationCap size={24} /></div>
                    <h3 className="text-xl font-bold text-slate-900">Learning Outcomes</h3>
                  </div>
                  <ul className="space-y-3">
                    {SUBJECT_INFO.learningOutcomes.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-700">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-blue-100 rounded-xl text-blue-600"><Share2 size={24} /></div>
                  <h3 className="text-xl font-bold text-slate-900">Industry Connections</h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {SUBJECT_INFO.connections.map((conn, i) => (
                    <div key={i} className="p-5 bg-slate-50/50 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors">
                      <h4 className="font-bold text-slate-900 mb-2">{conn.field}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{conn.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm z-10 sticky top-0">
              <div>
                <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-bold tracking-wider uppercase">Lecture {activeChapterIndex + 1}</span>
                    <span className="text-indigo-600 text-[10px] font-bold tracking-wider uppercase">Active Session</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 line-clamp-1">
                  {currentChapter?.chapterTitle.replace(/Lecture \d+: /, '')}
                </h2>
              </div>
              
              <div className="flex bg-slate-100 p-1 rounded-xl self-start sm:self-center overflow-x-auto shadow-inner">
                <TabButton 
                  active={activeTab === 'mcq'} 
                  onClick={() => setActiveTab('mcq')} 
                  icon={<List size={18} />} 
                  label="MCQs" 
                />
                <TabButton 
                  active={activeTab === 'short'} 
                  onClick={() => setActiveTab('short')} 
                  icon={<Sparkles size={18} />} 
                  label="Short Qs" 
                />
                <TabButton 
                  active={activeTab === 'long'} 
                  onClick={() => setActiveTab('long')} 
                  icon={<FileText size={18} />} 
                  label="Long Qs" 
                />
              </div>
            </header>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8 scroll-smooth">
              <div className="max-w-4xl mx-auto space-y-8 pb-20">
                
                {activeTab === 'mcq' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <SectionHeader 
                      icon={<List className="text-indigo-600" />} 
                      title="Interactive Quiz" 
                      subtitle="Practice core concepts and edge cases."
                      badge={`${currentChapter?.mcqs.length} Questions`}
                    />
                    <div className="grid gap-6">
                      {currentChapter?.mcqs.map((mcq, idx) => (
                        <MCQCard 
                          key={`${currentChapter.id}-${idx}`}
                          mcq={mcq} 
                          index={idx} 
                          selectedOption={mcqSelections[currentChapter.id]?.[idx]}
                          onSelect={(optionIndex) => handleMCQSelect(currentChapter.id, idx, optionIndex)}
                        />
                      ))}
                    </div>
                    {(!currentChapter?.mcqs || currentChapter?.mcqs.length === 0) && <EmptyState message="Content for this lecture is coming soon." />}
                  </div>
                )}

                {activeTab === 'short' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <SectionHeader 
                      icon={<Sparkles className="text-blue-600" />} 
                      title="Short Questions" 
                      subtitle="Definitions, properties, and brief explanations."
                      badge={`${currentChapter?.shortQuestions.length} Questions`}
                    />
                    <div className="grid gap-4">
                      {currentChapter?.shortQuestions.map((q, idx) => (
                        <ShortQuestionCard key={idx} item={q} index={idx} />
                      ))}
                    </div>
                    {(!currentChapter?.shortQuestions || currentChapter?.shortQuestions.length === 0) && <EmptyState message="Content for this lecture is coming soon." />}
                  </div>
                )}

                {activeTab === 'long' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                     <SectionHeader 
                      icon={<GraduationCap className="text-emerald-600" />} 
                      title="Detailed Explanations" 
                      subtitle="Structured answers for high-scoring responses."
                      badge={`${currentChapter?.longQuestions.length} Questions`}
                    />
                    <div className="grid gap-8">
                      {currentChapter?.longQuestions.map((q, idx) => (
                        <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:shadow-md transition-shadow">
                          <div className="flex items-start gap-4 mb-6 pb-6 border-b border-slate-100">
                            <span className="flex-shrink-0 w-10 h-10 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center font-bold text-lg">
                              {idx + 1}
                            </span>
                            <h3 className="text-xl font-bold text-slate-900 pt-1">
                              {q.question}
                            </h3>
                          </div>
                          <div className="prose prose-slate max-w-none prose-headings:text-indigo-800 prose-a:text-indigo-600">
                            <MarkdownRenderer content={q.answer} />
                          </div>
                        </div>
                      ))}
                    </div>
                    {(!currentChapter?.longQuestions || currentChapter?.longQuestions.length === 0) && <EmptyState message="Content for this lecture is coming soon." />}
                  </div>
                )}

              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

const TabButton = ({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
      active 
        ? 'bg-white text-indigo-700 shadow-sm ring-1 ring-black/5' 
        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
    }`}
  >
    {icon}
    <span className="hidden sm:inline">{label}</span>
  </button>
);

const SectionHeader = ({ icon, title, subtitle, badge }: { icon: React.ReactNode, title: string, subtitle: string, badge: string }) => (
  <div className="flex items-end justify-between mb-8 pb-4 border-b border-slate-200/60">
    <div className="flex gap-4">
      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
        {React.cloneElement(icon as React.ReactElement<any>, { size: 24 })}
      </div>
      <div>
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        <p className="text-slate-500 text-sm mt-1">{subtitle}</p>
      </div>
    </div>
    <span className="hidden sm:inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wide">
      {badge}
    </span>
  </div>
);

const EmptyState = ({ message }: { message: string }) => (
  <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 mb-4">
      <Info className="text-slate-300" size={32} />
    </div>
    <p className="text-slate-500 font-medium">{message}</p>
  </div>
);
