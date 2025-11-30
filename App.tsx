import React, { useState } from 'react';
import { ConfigPanel } from './components/ConfigPanel';
import { PreviewTable } from './components/PreviewTable';
import { DEFAULT_CONFIG } from './constants';
import { GenerationConfig, GenerationState } from './types';
import { generateSyntheticData } from './services/geminiService';

const App: React.FC = () => {
  const [config, setConfig] = useState<GenerationConfig>(DEFAULT_CONFIG);
  const [state, setState] = useState<GenerationState>({
    isGenerating: false,
    progress: 0,
    error: null,
    data: [],
  });

  const handleGenerate = async () => {
    setState(prev => ({ ...prev, isGenerating: true, error: null }));
    
    try {
      const result = await generateSyntheticData(config);
      setState(prev => ({ 
        ...prev, 
        isGenerating: false, 
        data: result 
      }));
    } catch (err: any) {
      setState(prev => ({ 
        ...prev, 
        isGenerating: false, 
        error: err.message || "An unexpected error occurred during generation." 
      }));
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col lg:flex-row overflow-hidden bg-slate-50 text-slate-900">
      {/* Left Panel: Configuration */}
      <ConfigPanel 
        config={config} 
        setConfig={setConfig} 
        onGenerate={handleGenerate}
        isGenerating={state.isGenerating}
      />

      {/* Right Panel: Results */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {state.error && (
          <div className="absolute top-4 left-4 right-4 z-50 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg shadow-sm flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">{state.error}</span>
            <button 
              onClick={() => setState(s => ({...s, error: null}))}
              className="ml-auto hover:text-red-900"
            >
              ×
            </button>
          </div>
        )}
        
        <PreviewTable data={state.data} format={config.format} />
      </div>
    </div>
  );
};

export default App;
