import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getClimateAnalysis } from '../services/geminiService';

const ClimateDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  // Mock weather data for simulation
  const weatherData = {
    current: {
      temp: 14,
      condition: 'Nublado con llovizna',
      humidity: 88,
      precip: '60%'
    },
    forecast: [
      { day: 'Hoy', temp: '14° / 8°', precip: '60%', icon: 'rainy' },
      { day: 'Mañana', temp: '15° / 7°', precip: '40%', icon: 'cloud' },
      { day: 'Viernes', temp: '16° / 9°', precip: '20%', icon: 'partly_cloudy_day' },
      { day: 'Sábado', temp: '15° / 8°', precip: '80%', icon: 'thunderstorm' },
    ]
  };

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const result = await getClimateAnalysis(weatherData);
      setAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      <header className="bg-primary text-white p-4 sticky top-0 z-20 shadow-md flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1 rounded-full hover:bg-white/10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex flex-col">
            <h1 className="text-lg font-bold leading-tight">Sombrilla Climática</h1>
            <p className="text-xs text-blue-200">Zipaquirá, Cundinamarca</p>
        </div>
      </header>

      <main className="p-4 flex flex-col gap-6">
        
        {/* Current Weather Card */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
                <span className="material-symbols-outlined text-9xl">rainy</span>
            </div>
            <div className="relative z-10">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-blue-100 font-medium">Ahora</p>
                        <h2 className="text-5xl font-bold mt-1">{weatherData.current.temp}°C</h2>
                        <p className="mt-2 text-lg font-medium">{weatherData.current.condition}</p>
                    </div>
                </div>
                <div className="flex gap-6 mt-6">
                    <div className="flex items-center gap-2">
                         <span className="material-symbols-outlined text-blue-200">water_drop</span>
                         <div>
                            <p className="text-xs text-blue-200">Humedad</p>
                            <p className="font-bold">{weatherData.current.humidity}%</p>
                         </div>
                    </div>
                     <div className="flex items-center gap-2">
                         <span className="material-symbols-outlined text-blue-200">umbrella</span>
                         <div>
                            <p className="text-xs text-blue-200">Precipitación</p>
                            <p className="font-bold">{weatherData.current.precip}</p>
                         </div>
                    </div>
                </div>
            </div>
        </div>

        {/* AI Analysis Section */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
                 <span className="material-symbols-outlined text-primary">psychology</span>
                 <h3 className="font-bold text-slate-800">Análisis Agroclimático IA</h3>
            </div>
            
            {!analysis && !loading && (
                <div className="text-center py-4">
                    <p className="text-sm text-slate-500 mb-4">
                        Nuestra IA puede analizar estas condiciones y alertarte sobre riesgos para tu cultivo de papa.
                    </p>
                    <button 
                        onClick={handleAnalyze}
                        className="bg-primary/10 text-primary font-bold py-2 px-4 rounded-lg text-sm hover:bg-primary/20 transition-colors w-full"
                    >
                        Analizar Riesgos
                    </button>
                </div>
            )}

            {loading && (
                <div className="flex flex-col items-center justify-center py-6 gap-3">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm text-slate-500 animate-pulse">Analizando condiciones...</p>
                </div>
            )}

            {analysis && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className={`flex items-center gap-2 mb-3 px-3 py-2 rounded-lg ${
                        analysis.riskLevel === 'Alto' ? 'bg-red-50 text-red-700' : 
                        analysis.riskLevel === 'Medio' ? 'bg-orange-50 text-orange-700' : 'bg-green-50 text-green-700'
                    }`}>
                        <span className="material-symbols-outlined">
                            {analysis.riskLevel === 'Alto' ? 'warning' : analysis.riskLevel === 'Medio' ? 'info' : 'check_circle'}
                        </span>
                        <span className="font-bold text-sm">Riesgo {analysis.riskLevel}: {analysis.alertTitle}</span>
                    </div>
                    
                    <p className="text-slate-700 text-sm leading-relaxed mb-4">
                        {analysis.recommendation}
                    </p>

                    <div className="bg-gray-50 rounded-lg p-3 border-l-4 border-primary">
                        <p className="text-xs text-slate-500 uppercase font-bold mb-1">Acción Sugerida</p>
                        <p className="text-slate-800 text-sm font-medium">{analysis.actionableItem}</p>
                    </div>
                </div>
            )}
        </div>

        {/* Forecast List */}
        <div>
            <h3 className="font-bold text-slate-800 mb-3 px-1">Pronóstico 4 Días</h3>
            <div className="space-y-3">
                {weatherData.forecast.map((day, i) => (
                    <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-slate-600">
                                <span className="material-symbols-outlined">{day.icon}</span>
                            </div>
                            <div>
                                <p className="font-bold text-slate-800">{day.day}</p>
                                <p className="text-xs text-slate-500 flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[10px]">water_drop</span>
                                    {day.precip}
                                </p>
                            </div>
                        </div>
                        <span className="font-medium text-slate-700">{day.temp}</span>
                    </div>
                ))}
            </div>
        </div>

      </main>
    </div>
  );
};

export default ClimateDashboard;
