import React, { useState, useMemo, useEffect } from 'react';
import { INITIAL_ITINERARY } from './constants';
import { ViewState, DayItinerary } from './types';
import { Map, List, CheckSquare, DollarSign, Sun, Moon, Mountain, Navigation, ChevronRight, Calendar, Camera, Star } from 'lucide-react';
import ExpenseTracker from './components/ExpenseTracker';
import PreparationList from './components/PreparationList';
import AIRecommendationCard from './components/AIRecommendationCard';
import WeatherCard from './components/WeatherCard';
import { getGoogleMapsLink } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.OVERVIEW);
  const [selectedDay, setSelectedDay] = useState<DayItinerary | null>(null);
  const [mapLink, setMapLink] = useState<string>('');

  useEffect(() => {
    if (selectedDay) {
      const stops = selectedDay.route.split(/[→-]/).map(s => s.trim());
      const start = stops[0];
      const end = stops.length > 1 ? stops[stops.length - 1] : stops[0];
      
      getGoogleMapsLink(start, end).then(setMapLink);
    }
  }, [selectedDay]);

  const renderOverview = () => (
    <div className="pb-24 px-4 pt-6 max-w-3xl mx-auto animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">西藏环线</h1>
        <div className="flex items-center gap-2 text-slate-500 mt-2">
          <Calendar size={16} />
          <span className="text-sm font-medium">12月10日 - 12月23日 · 14天</span>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">总里程</div>
          <div className="text-2xl font-bold text-slate-800">3000km+</div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">最高海拔</div>
          <div className="text-2xl font-bold text-slate-800">5200m</div>
          <div className="text-xs text-slate-400 mt-1">珠峰大本营</div>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-4 relative before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-[2px] before:bg-slate-200">
        {INITIAL_ITINERARY.map((item, index) => (
          <div 
            key={item.day} 
            onClick={() => { setSelectedDay(item); setView(ViewState.DETAIL); }}
            className="relative pl-10 group cursor-pointer"
          >
            {/* Dot */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-10 flex justify-center">
                <div className="w-4 h-4 rounded-full bg-white border-[3px] border-tibet-blue z-10 group-hover:scale-110 transition-transform"></div>
            </div>
            
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 group-hover:shadow-md transition-all flex justify-between items-center">
              <div>
                <div className="flex items-center gap-2 mb-1">
                   <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded-md">{item.day}</span>
                   <span className="text-slate-400 text-xs">{item.date}</span>
                </div>
                <h3 className="font-bold text-slate-800">{item.route.split(' ')[0]} <span className="text-slate-300">→</span> {item.location}</h3>
              </div>
              <ChevronRight className="text-slate-300" size={20} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDayDetail = () => {
    if (!selectedDay) return null;

    const highlights = selectedDay.highlight.split(/[。]/).filter(h => h.trim().length > 0);
    const hasGoldenMoment = selectedDay.goldenMoment && selectedDay.goldenMoment !== '无';

    // Extract city for weather. Accommodation usually contains the city name or is in the city.
    // We use the 'location' field from itinerary which is cleaner (e.g., '林芝', '拉萨市')
    const weatherLocation = selectedDay.location;

    return (
      <div className="pb-24 px-0 pt-0 max-w-3xl mx-auto animate-fade-in bg-white min-h-screen">
        {/* Hero Header */}
        <div className="bg-slate-900 text-white p-6 pb-12 pt-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/3"></div>
          
          <button onClick={() => setView(ViewState.OVERVIEW)} className="absolute top-4 left-4 bg-white/10 p-2 rounded-full backdrop-blur-md hover:bg-white/20 transition">
            <ChevronRight className="rotate-180" />
          </button>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2 opacity-80">
              <span className="font-mono text-lg tracking-wider">{selectedDay.day}</span>
              <span className="w-1 h-1 bg-white rounded-full"></span>
              <span>{selectedDay.date}</span>
            </div>
            <h2 className="text-3xl font-bold mb-4 leading-tight">{selectedDay.route}</h2>
            
            <div className="flex gap-4 text-sm opacity-80">
               <div className="flex items-center gap-1">
                 <Navigation size={14} />
                 <span>{selectedDay.distance}</span>
               </div>
               <div className="flex items-center gap-1">
                 <Mountain size={14} />
                 <span>{selectedDay.altitude}</span>
               </div>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="-mt-6 bg-white rounded-t-3xl relative z-20 px-6 pt-8 space-y-8">
          
          {/* Weather Card */}
          <WeatherCard location={weatherLocation} date={selectedDay.date} />

          {/* Google Map Link */}
          <a 
            href={mapLink || '#'}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-4 bg-blue-50 rounded-xl text-blue-700 font-medium hover:bg-blue-100 transition active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <Map size={20} />
              <span>打开 Google Maps 导航</span>
            </div>
            <ChevronRight size={16} opacity={0.6} />
          </a>

          {/* Combined Highlights Section */}
          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Star className="text-yellow-500" size={20} />
              今日亮点
            </h3>
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-4 space-y-4">
                    {/* Regular Highlights */}
                    {highlights.map((item, idx) => (
                        <div key={idx} className="flex gap-3">
                            <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                <Camera size={14} />
                            </div>
                            <p className="text-sm text-slate-700 font-medium leading-relaxed">{item}</p>
                        </div>
                    ))}

                    {/* Golden Moment */}
                    {hasGoldenMoment && (
                        <div className="flex gap-3 bg-amber-50/50 p-3 -mx-2 rounded-lg border border-amber-100/50">
                            <div className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                                <Sun size={14} />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-amber-600 uppercase tracking-wide mb-0.5">日照金山</h4>
                                <p className="text-sm text-slate-800 font-medium leading-relaxed">{selectedDay.goldenMoment}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
          </section>

          {/* Accommodation */}
          <section>
            <h3 className="text-lg font-bold text-slate-900 mb-3">今日住宿</h3>
            <div className="flex items-center gap-3 p-4 border border-slate-100 rounded-xl shadow-sm">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V7l8-4 8 4v14M9 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4"/></svg>
              </div>
              <span className="font-medium text-slate-700">{selectedDay.accommodation}</span>
            </div>
          </section>
          
          {/* AI Recommendations */}
          <section>
             <AIRecommendationCard location={selectedDay.location} context={selectedDay.highlight} />
          </section>
          
          <div className="h-8"></div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Main Content Area */}
      <main>
        {view === ViewState.OVERVIEW && renderOverview()}
        {view === ViewState.DETAIL && renderDayDetail()}
        {view === ViewState.EXPENSES && <ExpenseTracker />}
        {view === ViewState.PREPARATION && <PreparationList />}
      </main>

      {/* Bottom Navigation Bar (Sticky) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-slate-200 pb-safe pt-2 px-6 z-50">
        <div className="flex justify-between items-center max-w-3xl mx-auto h-14">
          <button 
            onClick={() => setView(ViewState.OVERVIEW)}
            className={`flex flex-col items-center gap-1 transition-colors ${view === ViewState.OVERVIEW || view === ViewState.DETAIL ? 'text-tibet-blue' : 'text-slate-400'}`}
          >
            <List size={24} />
            <span className="text-[10px] font-medium">行程</span>
          </button>
          
          <button 
            onClick={() => setView(ViewState.EXPENSES)}
            className={`flex flex-col items-center gap-1 transition-colors ${view === ViewState.EXPENSES ? 'text-tibet-blue' : 'text-slate-400'}`}
          >
            <DollarSign size={24} />
            <span className="text-[10px] font-medium">记账</span>
          </button>
          
          <button 
            onClick={() => setView(ViewState.PREPARATION)}
            className={`flex flex-col items-center gap-1 transition-colors ${view === ViewState.PREPARATION ? 'text-tibet-blue' : 'text-slate-400'}`}
          >
            <CheckSquare size={24} />
            <span className="text-[10px] font-medium">准备</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;