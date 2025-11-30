import React, { useState } from 'react';
import { GenerationConfig, GeminiModel, OutputFormat } from '../types';
import { AVAILABLE_LANGUAGES, PRESET_TOPICS } from '../constants';
import { Settings, Database, Sparkles, Plus, X } from 'lucide-react';

interface ConfigPanelProps {
  config: GenerationConfig;
  setConfig: React.Dispatch<React.SetStateAction<GenerationConfig>>;
  onGenerate: () => void;
  isGenerating: boolean;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, setConfig, onGenerate, isGenerating }) => {
  const [customTopic, setCustomTopic] = useState('');

  const handleTopicToggle = (topic: string) => {
    setConfig(prev => {
      const exists = prev.topics.includes(topic);
      if (exists) {
        return { ...prev, topics: prev.topics.filter(t => t !== topic) };
      }
      return { ...prev, topics: [...prev.topics, topic] };
    });
  };

  const addCustomTopic = () => {
    if (customTopic.trim() && !config.topics.includes(customTopic.trim())) {
      setConfig(prev => ({ ...prev, topics: [...prev.topics, customTopic.trim()] }));
      setCustomTopic('');
    }
  };

  return (
    <div className="w-full lg:w-96 bg-white border-r border-slate-200 h-full flex flex-col overflow-y-auto">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-2 mb-1">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Database className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">SynthGen UI</h1>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Generate structured synthetic datasets in seconds using Gemini.
        </p>
      </div>

      <div className="p-6 space-y-8 flex-1">
        {/* Model Selection */}
        <section>
          <label className="block text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <Settings className="w-4 h-4 text-indigo-500" /> 1. Select Model
          </label>
          <div className="space-y-2">
            <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50">
              <input
                type="radio"
                name="model"
                value={GeminiModel.FLASH}
                checked={config.model === GeminiModel.FLASH}
                onChange={() => setConfig({ ...config, model: GeminiModel.FLASH })}
                className="mr-3 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <div className="font-medium text-slate-900">Gemini 2.5 Flash</div>
                <div className="text-xs text-slate-500">Fastest, best for high volume</div>
              </div>
            </label>
            <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50">
              <input
                type="radio"
                name="model"
                value={GeminiModel.PRO}
                checked={config.model === GeminiModel.PRO}
                onChange={() => setConfig({ ...config, model: GeminiModel.PRO })}
                className="mr-3 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <div className="font-medium text-slate-900">Gemini 3 Pro</div>
                <div className="text-xs text-slate-500">Complex reasoning & logic</div>
              </div>
            </label>
          </div>
        </section>

        {/* Language & Format */}
        <section className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">2. Language</label>
            <select
              value={config.language}
              onChange={(e) => setConfig({ ...config, language: e.target.value })}
              className="w-full rounded-md border border-slate-300 bg-slate-50 text-slate-900 py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {AVAILABLE_LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">Dataset Format</label>
            <select
              value={config.format}
              onChange={(e) => setConfig({ ...config, format: e.target.value as OutputFormat })}
              className="w-full rounded-md border border-slate-300 bg-slate-50 text-slate-900 py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {Object.values(OutputFormat).map(fmt => (
                <option key={fmt} value={fmt}>{fmt}</option>
              ))}
            </select>
          </div>
        </section>

        {/* Topics */}
        <section>
          <label className="block text-sm font-semibold text-slate-900 mb-3">3. Topics (Multi-select)</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {config.topics.map(topic => (
              <span key={topic} className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                {topic}
                <button onClick={() => handleTopicToggle(topic)} className="ml-1 hover:text-indigo-900">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          
          <div className="flex gap-2 mb-4">
            <input 
              type="text" 
              placeholder="Add custom topic..." 
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addCustomTopic()}
              className="flex-1 rounded-md border border-slate-300 py-1.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button 
              onClick={addCustomTopic}
              className="p-1.5 bg-slate-100 rounded-md hover:bg-slate-200 text-slate-600"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESET_TOPICS.filter(t => !config.topics.includes(t)).map(topic => (
              <button
                key={topic}
                onClick={() => handleTopicToggle(topic)}
                className="px-3 py-1.5 rounded-full text-xs border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
              >
                + {topic}
              </button>
            ))}
          </div>
        </section>

        {/* Quantity */}
        <section>
          <label className="block text-sm font-semibold text-slate-900 mb-2">Rows to Generate</label>
          <input
            type="range"
            min="1"
            max="50"
            value={config.rowCount}
            onChange={(e) => setConfig({ ...config, rowCount: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>1</span>
            <span className="font-semibold text-indigo-600">{config.rowCount} rows</span>
            <span>50</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            * Capped at 50 per request for demo stability.
          </p>
        </section>
      </div>

      <div className="p-6 border-t border-slate-100 bg-slate-50">
        <button
          onClick={onGenerate}
          disabled={isGenerating}
          className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-white font-medium transition-all shadow-md
            ${isGenerating 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg active:scale-[0.98]'
            }`}
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Synthesizing...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate Dataset
            </>
          )}
        </button>
      </div>
    </div>
  );
};