import React, { useState } from 'react';
import { INITIAL_PREP_LIST } from '../constants';
import { PreparationItem } from '../types';
import { CheckCircle, Circle, AlertCircle } from 'lucide-react';

const PreparationList: React.FC = () => {
  const [items, setItems] = useState<PreparationItem[]>(INITIAL_PREP_LIST);

  const toggleItem = (id: string) => {
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const progress = Math.round((items.filter(i => i.checked).length / items.length) * 100);

  return (
    <div className="pb-24 px-4 pt-6 max-w-3xl mx-auto">
      <div className="flex justify-between items-end mb-6">
        <h2 className="text-2xl font-bold text-slate-800">行前准备</h2>
        <span className="text-emerald-600 font-bold text-xl">{progress}%</span>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-slate-200 rounded-full mb-8 overflow-hidden">
        <div className="h-full bg-emerald-500 transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
      </div>

      {/* High Altitude Warning */}
      <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6 flex gap-3 items-start">
        <AlertCircle className="text-orange-500 flex-shrink-0 mt-1" size={20} />
        <div>
          <h3 className="font-bold text-orange-800 text-sm mb-1">高原反应注意事项</h3>
          <p className="text-xs text-orange-700 leading-relaxed">
            大部分行程在海拔3500m以上，D8-D9高达5200m。请提前一周服用红景天，行程中多喝水，少剧烈运动，注意保暖。若感冒严重请及时就医。
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {['Docs', 'Gear', 'Health', 'Car', 'Other'].map(cat => (
          <div key={cat}>
             <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 pl-1">
               {cat === 'Docs' ? '证件' : cat === 'Gear' ? '装备' : cat === 'Health' ? '药品/健康' : cat === 'Car' ? '车辆' : '其他'}
             </h3>
             <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100">
               {items.filter(i => i.category === cat).map(item => (
                 <div
                    key={item.id}
                    onClick={() => toggleItem(item.id)}
                    className={`p-4 flex items-center gap-3 border-b border-slate-50 last:border-0 cursor-pointer transition-colors ${item.checked ? 'bg-slate-50' : 'hover:bg-slate-50'}`}
                 >
                   {item.checked ? (
                     <CheckCircle className="text-emerald-500 flex-shrink-0" size={22} />
                   ) : (
                     <Circle className="text-slate-300 flex-shrink-0" size={22} />
                   )}
                   <span className={`text-base ${item.checked ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                     {item.item}
                   </span>
                 </div>
               ))}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreparationList;