
import React, { useState } from 'react';
import { generateContent } from '../services/geminiService';
import { ContentType, ToneOfVoice } from '../types';
import { CONTENT_TYPES, TONES_OF_VOICE } from '../constants';
import { SparklesIcon } from './IconComponents';

interface ContentGeneratorProps {
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setGeneratedContent: (content: string) => void;
}

const ContentGenerator: React.FC<ContentGeneratorProps> = ({ setIsLoading, setError, setGeneratedContent }) => {
  const [topic, setTopic] = useState<string>('');
  const [contentType, setContentType] = useState<ContentType>(ContentType.SOCIAL_MEDIA_POST);
  const [tone, setTone] = useState<ToneOfVoice>(ToneOfVoice.CASUAL);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Please enter a topic.');
      return;
    }

    setIsLoading(true);
    setIsGenerating(true);
    setError(null);
    setGeneratedContent('');

    const result = await generateContent(topic, contentType, tone);
    
    if (result.startsWith('An error occurred')) {
        setError(result);
        setGeneratedContent('');
    } else {
        setGeneratedContent(result);
    }
    
    setIsLoading(false);
    setIsGenerating(false);
  };

  return (
    <section id="generator" className="mb-12">
      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 md:p-8 shadow-2xl shadow-slate-900/50 backdrop-blur-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-slate-300 mb-2">
              What topic do you want content for?
            </label>
            <input
              type="text"
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 placeholder-slate-400"
              placeholder="e.g., 'launch of a new vegan coffee blend'"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="contentType" className="block text-sm font-medium text-slate-300 mb-2">
                Content Type
              </label>
              <select
                id="contentType"
                value={contentType}
                onChange={(e) => setContentType(e.target.value as ContentType)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200"
              >
                {CONTENT_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-slate-800">{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="tone" className="block text-sm font-medium text-slate-300 mb-2">
                Tone of Voice
              </label>
              <select
                id="tone"
                value={tone}
                onChange={(e) => setTone(e.target.value as ToneOfVoice)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200"
              >
                {TONES_OF_VOICE.map((t) => (
                  <option key={t} value={t} className="bg-slate-800">{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full flex items-center justify-center bg-gradient-to-r from-cyan-500 to-fuchsia-500 hover:from-cyan-400 hover:to-fuchsia-400 text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
            >
              <SparklesIcon className="w-5 h-5 mr-2" />
              {isGenerating ? 'Generating...' : 'Generate Content'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContentGenerator;
