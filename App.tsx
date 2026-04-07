
import React, { useState, useEffect, useMemo } from 'react';
import { GeminiApp } from './types';
import { geminiService } from './services/geminiService';
import AppCard from './components/AppCard';

const INITIAL_APPS: Partial<GeminiApp>[] = [
  { id: '1', name: 'Insight Summarizer', icon: '📝', createdAt: '2024-01-15' },
  { id: '2', name: 'Pixel Genius', icon: '🎨', createdAt: '2024-02-10' },
  { id: '3', name: 'Code Architect', icon: '💻', createdAt: '2024-03-01' },
  { id: '4', name: 'Global Translator', icon: '🌐', createdAt: '2024-03-05' }
];

const App: React.FC = () => {
  const [apps, setApps] = useState<GeminiApp[]>([]);
  const [selectedAppId, setSelectedAppId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);
  const [newAppName, setNewAppName] = useState('');
  const [newAppDesc, setNewAppDesc] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const initializePortal = async () => {
      setIsLoading(true);
      try {
        const enhancedApps = await geminiService.fetchAppDescriptions(INITIAL_APPS);
        setApps(enhancedApps);
      } catch (error) {
        console.error("Failed to load portal:", error);
      } finally {
        setIsLoading(false);
      }
    };
    initializePortal();
  }, []);

  const filteredApps = useMemo(() => {
    return apps.filter(app => 
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [apps, searchQuery]);

  const selectedApp = useMemo(() => {
    return apps.find(a => a.id === selectedAppId);
  }, [apps, selectedAppId]);

  const handleRegisterApp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppName || !newAppDesc) return;

    setIsLoading(true);
    try {
      const newApp = await geminiService.onboardingNewApp(newAppName, newAppDesc);
      setApps(prev => [...prev, { ...newApp, id: Date.now().toString() }]);
      setIsRegistering(false);
      setNewAppName('');
      setNewAppDesc('');
    } catch (error) {
      alert("Failed to register new app. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLaunch = (app: GeminiApp) => {
    alert(`Launching ${app.name}...\nIn a real environment, this would redirect to ${app.launchUrl || 'the app domain'}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-20 overflow-x-hidden">
      {/* Decorative Background */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full blur-[120px]"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Gemini App Hub
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsRegistering(true)}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-lg border border-slate-700 transition-all"
            >
              + Register App
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-12 relative z-10">
        {/* Intro Section */}
        <section className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Launch Your <span className="text-indigo-400">Gemini Ecosystem</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A centralized dashboard to manage, preview, and launch all your AI-powered tools created with Google's most capable models.
          </p>
        </section>

        {/* Dropdown / Selector Area */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 mb-12 shadow-inner">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Quick Select App</label>
              <select 
                value={selectedAppId}
                onChange={(e) => setSelectedAppId(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none"
              >
                <option value="">Select an app to preview...</option>
                {apps.map(app => (
                  <option key={app.id} value={app.id}>{app.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Filter by Keyword</label>
              <div className="relative">
                <input 
                  type="text"
                  placeholder="Search apps..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 pl-11 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-500 font-medium">Updating catalog via Gemini...</p>
          </div>
        )}

        {/* App Detail Preview (if selected via dropdown) */}
        {!isLoading && selectedApp && (
          <div className="mb-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="bg-indigo-600/5 border border-indigo-500/20 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center md:items-start">
               <div className="text-8xl p-6 bg-indigo-600/10 rounded-2xl border border-indigo-500/20">
                 {selectedApp.icon}
               </div>
               <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                    <h3 className="text-3xl font-bold text-white">{selectedApp.name}</h3>
                    <span className="inline-block px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-bold rounded-full border border-indigo-500/30 uppercase tracking-widest">
                      Selected App
                    </span>
                  </div>
                  <p className="text-slate-300 text-lg leading-relaxed mb-6">
                    {selectedApp.description}
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <button 
                      onClick={() => handleLaunch(selectedApp)}
                      className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-3"
                    >
                      <span>Launch Now</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                        <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                      </svg>
                    </button>
                    <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl border border-slate-700 transition-all">
                      View Source
                    </button>
                  </div>
               </div>
             </div>
          </div>
        )}

        {/* Catalog Grid */}
        {!isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredApps.map(app => (
              <AppCard key={app.id} app={app} onLaunch={handleLaunch} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredApps.length === 0 && (
          <div className="text-center py-20 bg-slate-900/30 rounded-3xl border border-dashed border-slate-800">
            <div className="text-6xl mb-4">🔍</div>
            <h4 className="text-xl font-semibold text-slate-300 mb-2">No apps found</h4>
            <p className="text-slate-500">Try a different search term or register a new application.</p>
          </div>
        )}
      </main>

      {/* Registration Modal */}
      {isRegistering && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setIsRegistering(false)}></div>
          <div className="relative bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-white">Register Future App</h3>
                <button onClick={() => setIsRegistering(false)} className="text-slate-500 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <form onSubmit={handleRegisterApp} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">App Name</label>
                  <input 
                    type="text"
                    required
                    value={newAppName}
                    onChange={(e) => setNewAppName(e.target.value)}
                    placeholder="e.g. Creative Canvas AI"
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Short Vision/Description</label>
                  <textarea 
                    required
                    rows={4}
                    value={newAppDesc}
                    onChange={(e) => setNewAppDesc(e.target.value)}
                    placeholder="Describe what this app will do. Gemini will generate the professional profile based on this..."
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  ></textarea>
                </div>
                <div className="pt-2">
                  <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20 disabled:opacity-50"
                  >
                    {isLoading ? 'Onboarding via AI...' : 'Onboard New Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Footer Branding */}
      <footer className="mt-20 py-8 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-600 text-sm">
            Powered by Gemini 3 Flash &middot; Built for Next-Gen Developers
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
