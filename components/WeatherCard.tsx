import React, { useState, useEffect } from 'react';
import { getWeatherForecast } from '../services/geminiService';
import { Sun, Cloud, CloudSnow, CloudRain, Moon, Sunrise, Sunset, Thermometer, AlertTriangle, Wind, Loader2 } from 'lucide-react';

interface Props {
  location: string;
  date: string;
}

interface WeatherData {
  condition: string;
  tempHigh: number;
  tempLow: number;
  sunrise: string;
  sunset: string;
  moonPhase: string;
  warning?: string | null;
}

const WeatherCard: React.FC<Props> = ({ location, date }) => {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchWeather = async () => {
      if (!process.env.API_KEY) return;
      setLoading(true);
      try {
        const result = await getWeatherForecast(location, date);
        if (isMounted && result) setData(result);
      } catch (e) {
        console.error(e);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchWeather();
    return () => { isMounted = false; };
  }, [location, date]);

  if (!process.env.API_KEY) return null;

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex items-center gap-3 animate-pulse">
        <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-slate-200 rounded w-1/3"></div>
          <div className="h-3 bg-slate-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const isSnow = data.condition.toLowerCase().includes('snow') || data.condition.toLowerCase().includes('blizzard');
  const isCloudy = data.condition.toLowerCase().includes('cloud');
  const isRain = data.condition.toLowerCase().includes('rain');
  
  const getIcon = () => {
    if (isSnow) return <CloudSnow className="w-12 h-12 text-white" />;
    if (isRain) return <CloudRain className="w-12 h-12 text-white" />;
    if (isCloudy) return <Cloud className="w-12 h-12 text-white/90" />;
    return <Sun className="w-12 h-12 text-yellow-300" />;
  };

  const bgClass = isSnow 
    ? 'bg-gradient-to-br from-slate-400 to-slate-600' 
    : isRain 
      ? 'bg-gradient-to-br from-slate-700 to-slate-800'
      : isCloudy
        ? 'bg-gradient-to-br from-blue-400 to-slate-400'
        : 'bg-gradient-to-br from-blue-400 to-blue-600';

  return (
    <div className={`rounded-2xl shadow-lg overflow-hidden text-white ${bgClass} animate-fade-in`}>
      <div className="p-5">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            {getIcon()}
            <div>
              <div className="text-3xl font-bold tracking-tight">{data.condition}</div>
              <div className="flex items-center gap-1 opacity-90">
                <Thermometer size={14} />
                <span className="text-sm font-medium">{data.tempLow}° / {data.tempHigh}°</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold uppercase tracking-wider opacity-70">{location}</div>
            <div className="text-xs opacity-70">{date}</div>
          </div>
        </div>

        {data.warning && (
          <div className="bg-red-500/30 backdrop-blur-md border border-red-200/30 rounded-xl p-3 mb-4 flex gap-3 items-center">
            <AlertTriangle className="text-red-100 flex-shrink-0" size={20} />
            <div className="text-xs font-medium leading-snug text-white">
              <span className="font-bold block mb-0.5 text-red-50">⚠️ 驾驶预警</span>
              {data.warning}
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 flex flex-col items-center justify-center gap-1">
            <Sunrise size={16} className="text-yellow-200" />
            <span className="text-xs opacity-60">日出</span>
            <span className="text-sm font-bold">{data.sunrise}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 flex flex-col items-center justify-center gap-1">
            <Sunset size={16} className="text-orange-300" />
            <span className="text-xs opacity-60">日落</span>
            <span className="text-sm font-bold">{data.sunset}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 flex flex-col items-center justify-center gap-1">
            <Moon size={16} className="text-blue-100" />
            <span className="text-xs opacity-60">月相</span>
            <span className="text-xs font-bold text-center whitespace-nowrap overflow-hidden text-ellipsis w-full">{data.moonPhase}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;