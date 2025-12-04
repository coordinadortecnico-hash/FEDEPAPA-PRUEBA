import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateQuiz } from '../services/geminiService';

const modules = [
  {
    id: 1,
    title: "Higiene e Inocuidad",
    duration: "5:30 min",
    description: "La inocuidad de los alimentos es la garantía de que no causarán daño al consumidor cuando se preparen y/o consuman. En el cultivo de papa, esto implica controlar riesgos físicos, químicos y biológicos.",
    keyPoints: [
      "Lavado de manos antes de manipular semillas o cosecha.",
      "Uso de agua limpia para riego y aplicaciones.",
      "Disposición correcta de envases de agroquímicos."
    ],
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Manejo Seguro de Plaguicidas",
    duration: "8:15 min",
    description: "El uso responsable de productos fitosanitarios es crucial para proteger la salud del agricultor, el consumidor y el medio ambiente. Aprenda a leer etiquetas y usar equipos de protección.",
    keyPoints: [
      "Uso obligatorio de Elementos de Protección Personal (EPP).",
      "Respeto a los periodos de carencia y reentrada.",
      "Triple lavado de envases vacíos."
    ],
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Manejo de Suelos y Aguas",
    duration: "6:45 min",
    description: "Prácticas de conservación para evitar la erosión y la contaminación de fuentes hídricas en el cultivo de papa. El suelo es el activo más valioso de su finca.",
    keyPoints: [
      "Labranza mínima para proteger la estructura del suelo.",
      "Análisis de suelos antes de la fertilización.",
      "Protección de nacimientos de agua y rondas hídricas."
    ],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Bienestar de los Trabajadores",
    duration: "4:20 min",
    description: "Garantizar condiciones dignas y seguras para todos los colaboradores en la finca es un pilar fundamental de las BPA y la certificación social.",
    keyPoints: [
      "Acceso a agua potable y baños en el lugar de trabajo.",
      "Botiquín de primeros auxilios disponible y dotado.",
      "Capacitación constante en riesgos laborales."
    ],
    image: "https://images.unsplash.com/photo-1595248967089-724dc5280b2a?q=80&w=800&auto=format&fit=crop"
  }
];

const BPACourse: React.FC = () => {
  const navigate = useNavigate();
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  
  // Quiz State
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizData, setQuizData] = useState<any>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentModule = modules[currentModuleIndex];
  const progress = Math.round(((currentModuleIndex + 1) / modules.length) * 100);

  const handleGenerateQuiz = async () => {
    setQuizLoading(true);
    setQuizData(null);
    setSelectedOption(null);
    setShowResult(false);
    try {
      const data = await generateQuiz(`${currentModule.title} en el cultivo de papa`);
      setQuizData(data);
    } catch (error) {
      console.error(error);
    } finally {
      setQuizLoading(false);
    }
  };

  const handleOptionSelect = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
    setShowResult(true);
  };

  const handleNextModule = () => {
    if (currentModuleIndex < modules.length - 1) {
      setCurrentModuleIndex(prev => prev + 1);
      resetQuiz();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevModule = () => {
    if (currentModuleIndex > 0) {
      setCurrentModuleIndex(prev => prev - 1);
      resetQuiz();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const resetQuiz = () => {
    setQuizData(null);
    setSelectedOption(null);
    setShowResult(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-24">
      <header className="bg-primary text-white p-4 sticky top-0 z-20 shadow-md flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1 rounded-full hover:bg-white/10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold leading-tight">Curso BPA</h1>
          <p className="text-xs text-blue-200">Módulo {currentModuleIndex + 1} de {modules.length}</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center relative">
             <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                    className="text-blue-900/30"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                />
                <path
                    className="text-white drop-shadow-sm"
                    strokeDasharray={`${progress}, 100`}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                />
            </svg>
            <span className="text-[10px] font-bold absolute">{progress}%</span>
        </div>
      </header>

      <main className="p-4 flex flex-col gap-6">
        
        {/* Video Placeholder */}
        <div className="w-full aspect-video bg-slate-900 rounded-xl flex items-center justify-center relative overflow-hidden shadow-lg group cursor-pointer transition-all">
            <img 
                key={currentModule.image} // Force re-render on change
                src={currentModule.image} 
                alt={currentModule.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 animate-in fade-in duration-700"
            />
            <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center z-10 shadow-xl group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl text-primary ml-1">play_arrow</span>
            </div>
            <div className="absolute bottom-3 left-4 right-4 text-white z-10">
                <p className="font-bold text-lg leading-tight">{currentModule.title}</p>
                <p className="text-xs text-gray-200 mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    Duración: {currentModule.duration}
                </p>
            </div>
        </div>

        {/* Text Content */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 animate-in slide-in-from-bottom-2 duration-500">
            <h2 className="text-xl font-bold text-slate-800 mb-3">{currentModule.title}</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
                {currentModule.description}
            </p>
            <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">list_alt</span>
                Puntos Clave:
            </h3>
            <ul className="space-y-3">
                {currentModule.keyPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 bg-gray-50 p-2 rounded-lg">
                        <span className="material-symbols-outlined text-green-500 text-lg shrink-0 mt-0.5">check_circle</span>
                        <span>{point}</span>
                    </li>
                ))}
            </ul>
        </div>

        {/* AI Quiz Section */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-5 rounded-xl border border-indigo-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
                 <span className="material-symbols-outlined text-9xl">quiz</span>
            </div>
            
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-indigo-600">psychology_alt</span>
                    <h3 className="font-bold text-indigo-900">Evaluación Inteligente</h3>
                </div>

                {!quizData && !quizLoading && (
                    <div className="text-center">
                        <p className="text-sm text-indigo-700 mb-4">
                            ¿Listo para ponerte a prueba? Genera una pregunta sobre <b>{currentModule.title}</b>.
                        </p>
                        <button 
                            onClick={handleGenerateQuiz}
                            className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-indigo-700 transition-colors w-full flex items-center justify-center gap-2"
                        >
                            <span className="material-symbols-outlined">auto_awesome</span>
                            Generar Pregunta
                        </button>
                    </div>
                )}

                {quizLoading && (
                    <div className="flex flex-col items-center justify-center py-8">
                        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                        <p className="text-indigo-600 font-medium animate-pulse">Creando desafío...</p>
                    </div>
                )}

                {quizData && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <p className="font-bold text-slate-800 text-lg mb-4">{quizData.question}</p>
                        
                        <div className="space-y-3 mb-4">
                            {quizData.options.map((option: string, idx: number) => {
                                let btnClass = "bg-white border-indigo-100 hover:bg-indigo-50 text-slate-700";
                                if (showResult) {
                                    if (idx === quizData.correctIndex) btnClass = "bg-green-100 border-green-300 text-green-800";
                                    else if (idx === selectedOption) btnClass = "bg-red-100 border-red-300 text-red-800";
                                    else btnClass = "bg-white border-indigo-100 opacity-50";
                                }

                                return (
                                    <button
                                        key={idx}
                                        onClick={() => handleOptionSelect(idx)}
                                        disabled={showResult}
                                        className={`w-full text-left p-3 rounded-lg border transition-all font-medium ${btnClass}`}
                                    >
                                        {option}
                                        {showResult && idx === quizData.correctIndex && <span className="float-right material-symbols-outlined text-green-600">check_circle</span>}
                                        {showResult && idx === selectedOption && idx !== quizData.correctIndex && <span className="float-right material-symbols-outlined text-red-600">cancel</span>}
                                    </button>
                                );
                            })}
                        </div>

                        {showResult && (
                            <div className="bg-white/50 rounded-lg p-3 text-sm text-indigo-900 border border-indigo-100">
                                <span className="font-bold">Explicación: </span>
                                {quizData.explanation}
                                <button 
                                    onClick={handleGenerateQuiz}
                                    className="block mt-3 text-indigo-600 font-bold hover:underline"
                                >
                                    Intentar otra pregunta
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>

      </main>

      {/* Module Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 z-20 flex justify-between gap-4">
        <button 
            onClick={handlePrevModule}
            disabled={currentModuleIndex === 0}
            className={`flex-1 h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors ${
                currentModuleIndex === 0 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-white border border-gray-300 text-slate-700 hover:bg-gray-50'
            }`}
        >
            <span className="material-symbols-outlined">arrow_back</span>
            Anterior
        </button>

        <button 
            onClick={handleNextModule}
            disabled={currentModuleIndex === modules.length - 1}
             className={`flex-1 h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors ${
                currentModuleIndex === modules.length - 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-primary text-white hover:bg-blue-800 shadow-md'
            }`}
        >
            Siguiente
            <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default BPACourse;