import React, { useState } from 'react';
import { getTravelRecommendations } from '../services/geminiService';
import { Sparkles, MapPin, Utensils, AlertTriangle, Loader2, Key, ExternalLink } from 'lucide-react';

interface Props {
  location: string;
  context: string;
}

const AIRecommendationCard: React.FC<Props> = ({ location, context }) => {
  const [data, setData] = useState<{ hiddenGem?: string; food?: string; tips?: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchAdvice = async () => {
    setLoading(true);
    setError(false);
    try {
      const result = await getTravelRecommendations(location, context);
      setData(result);
    } catch (e) {
      console.error(e);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (!process.env.API_KEY) {
      return (
        <div className="mt-4 p-5 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl text-white shadow-lg overflow-hidden relative animate-fade-in">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3 text-blue-300">
              <Sparkles size={18} />
              <h3 className="font-bold text-sm uppercase tracking-wider">AI 智能向导</h3>
            </div>
            
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              解锁基于 Google Gemini 的实时行程建议。请配置您的 API Key 以获取每日隐秘玩法与避坑指南。
            </p>
            
            <a 
              href="https://aistudio.google.com/app/api-keys" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-all active:scale-95 shadow-lg shadow-blue-900/20"
            >
              <Key size={14} />
              获取 Google Gemini API Key
              <ExternalLink size={12} className="opacity-60" />
            </a>
          </div>
        </div>
      )
  }

  if (!data && !loading) {
    return (
      <button
        onClick={fetchAdvice}
        className="w-full mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all active:scale-95"
      >
        <Sparkles size={18} />
        <span>生成 {location} 宝藏攻略 (AI)</span>
      </button>
    );
  }

  if (loading) {
    return (
      <div className="w-full mt-4 flex items-center justify-center py-6 bg-white/50 rounded-xl border border-purple-100">
        <Loader2 className="animate-spin text-purple-600" />
        <span className="ml-2 text-purple-600 font-medium">正在咨询资深向导...</span>
      </div>
    );
  }

  if (error) {
      return (
        <div className="w-full mt-4 p-4 bg-red-50 text-red-500 text-center rounded-xl text-sm cursor-pointer" onClick={fetchAdvice}>
            生成失败，点击重试
        </div>
      )
  }

  return (
    <div className="mt-4 bg-white rounded-xl shadow-sm border border-purple-100 overflow-hidden animate-fade-in">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 flex items-center gap-2">
        <Sparkles className="text-yellow-300 w-4 h-4" />
        <span className="text-white font-bold text-sm">AI 智能攻略 · {location}</span>
      </div>
      <div className="p-4 space-y-4">
        {data?.hiddenGem && (
          <div className="flex gap-3">
            <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <MapPin size={16} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800 text-sm">私藏玩法</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{data.hiddenGem}</p>
            </div>
          </div>
        )}
        
        {data?.food && (
          <div className="flex gap-3">
             <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
              <Utensils size={16} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800 text-sm">舌尖西藏</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{data.food}</p>
            </div>
          </div>
        )}

        {data?.tips && (
          <div className="flex gap-3">
             <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
              <AlertTriangle size={16} />
            </div>
            <div>
              <h4 className="font-bold text-gray-800 text-sm">避坑指南</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{data.tips}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIRecommendationCard;