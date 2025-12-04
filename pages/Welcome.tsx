import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800">
      <div className="flex flex-col items-center justify-center flex-1 px-6 text-center pt-20">
        <div className="mb-8 flex h-32 w-32 items-center justify-center rounded-2xl bg-blue-50 p-6">
          <span className="material-symbols-outlined text-7xl text-primary">fingerprint</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Bienvenido a Fedepapa</h1>
        <p className="text-slate-500 leading-relaxed max-w-xs mx-auto">
          Acceda a beneficios institucionales, noticias y recursos para los agricultores de papa en Colombia.
        </p>
      </div>

      <div className="p-6 pb-12 w-full max-w-md mx-auto flex flex-col gap-4">
        <button 
          onClick={() => navigate('/register')}
          className="w-full h-14 rounded-full bg-primary text-white font-bold text-lg hover:bg-blue-800 transition-colors shadow-lg shadow-blue-200"
        >
          Registrarse
        </button>
        <button 
          onClick={() => navigate('/login')}
          className="w-full h-14 rounded-full bg-blue-50 text-primary font-bold text-lg hover:bg-blue-100 transition-colors"
        >
          Iniciar sesión
        </button>
      </div>
    </div>
  );
};

export default Welcome;