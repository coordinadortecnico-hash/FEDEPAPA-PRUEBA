import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const BenefitDetail: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const benefit = location.state?.benefit;

  // Fallback data if accessed directly
  const data = benefit || {
    title: 'Beneficio Fedepapa',
    desc: 'Detalle del beneficio no disponible. Por favor seleccione un beneficio desde la lista.',
    requirements: ['Ser afiliado o aportante.']
  };

  return (
    <div className="flex flex-col min-h-screen bg-white pb-24">
       <header className="bg-primary text-white p-4 sticky top-0 z-20 shadow-md flex items-center">
        <button onClick={() => navigate(-1)} className="mr-4">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold truncate">Detalle del Beneficio</h1>
      </header>

      <div className="w-full h-56 bg-gray-200 relative">
        <img 
            src="https://picsum.photos/800/400?farming" 
            alt="Benefit Banner" 
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
             {data.tag && (
                <span className="bg-white/90 text-primary text-xs font-bold px-2 py-1 rounded mb-2 inline-block">
                    {data.tag}
                </span>
             )}
        </div>
      </div>

      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-3 leading-tight">{data.title}</h1>
        <p className="text-slate-600 leading-relaxed mb-6">
          {data.desc}
        </p>

        {data.example && (
             <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500 mb-6">
                <p className="text-sm text-slate-700 italic">{data.example}</p>
            </div>
        )}

        <h3 className="text-primary text-xl font-bold mb-4">Requisitos para acceder</h3>
        <ul className="space-y-4">
            {data.requirements && data.requirements.map((req: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary shrink-0">check_circle</span>
                    <span className="text-slate-700">{req}</span>
                </li>
            ))}
        </ul>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-20">
        <button className="w-full h-14 bg-primary text-white font-bold rounded-xl text-lg hover:bg-blue-800 transition-colors shadow-lg">
            Solicitar
        </button>
      </div>
    </div>
  );
};

export default BenefitDetail;