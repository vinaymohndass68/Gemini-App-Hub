
import React from 'react';
import { GeminiApp } from '../types';

interface AppCardProps {
  app: GeminiApp;
  onLaunch: (app: GeminiApp) => void;
}

const AppCard: React.FC<AppCardProps> = ({ app, onLaunch }) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'productivity': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'creative': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'technical': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="group relative bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/80 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10">
      <div className="flex justify-between items-start mb-4">
        <div className="text-4xl">{app.icon}</div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(app.category)}`}>
          {app.category.toUpperCase()}
        </span>
      </div>
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
        {app.name}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
        {app.description}
      </p>
      <button 
        onClick={() => onLaunch(app)}
        className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
      >
        <span>Open Application</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
};

export default AppCard;
