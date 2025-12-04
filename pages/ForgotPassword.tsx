import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [document, setDocument] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simular envío
    setTimeout(() => {
        setIsSent(true);
        setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
       <header className="p-4 flex items-center gap-3 pt-8 px-6">
        <button onClick={() => navigate('/login')} className="p-1 -ml-1 rounded-full hover:bg-gray-100">
             <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
      </header>

      <main className="flex-1 px-6 pt-2 pb-10 max-w-md mx-auto w-full flex flex-col justify-center">
        
        {!isSent ? (
            <>
                <div className="mb-8">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 mb-4">
                        <span className="material-symbols-outlined text-4xl text-orange-500">lock_reset</span>
                    </div>
                    <h1 className="text-3xl font-bold mb-2 text-slate-900">Recuperar Contraseña</h1>
                    <p className="text-slate-500 leading-relaxed">
                        Ingresa tu número de documento. Te enviaremos un código de verificación por SMS o correo electrónico para restablecer tu contraseña.
                    </p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Número de documento</label>
                        <input 
                        value={document}
                        onChange={(e) => setDocument(e.target.value)}
                        type="number" 
                        placeholder="Ej. 1234567890" 
                        className="w-full h-14 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-lg" 
                        required
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full h-14 rounded-xl bg-primary text-white font-bold text-lg hover:bg-blue-800 transition-colors shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                    >
                        {loading ? 'Enviando...' : 'Enviar código'}
                    </button>
                </form>
            </>
        ) : (
            <div className="text-center animate-in fade-in zoom-in duration-300">
                <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-green-100 mb-6">
                    <span className="material-symbols-outlined text-5xl text-green-600">check_circle</span>
                </div>
                <h2 className="text-2xl font-bold mb-3 text-slate-900">¡Enlace enviado!</h2>
                <p className="text-slate-500 leading-relaxed mb-8">
                    Hemos enviado las instrucciones de recuperación al correo y celular asociados al documento <b>{document}</b>.
                </p>
                
                <button 
                    onClick={() => navigate('/login')}
                    className="w-full h-14 rounded-xl bg-slate-900 text-white font-bold text-lg hover:bg-slate-800 transition-colors"
                >
                    Volver al inicio
                </button>

                <button 
                    onClick={() => setIsSent(false)}
                    className="mt-4 text-primary font-bold text-sm hover:underline"
                >
                    Intentar con otro documento
                </button>
            </div>
        )}

      </main>
    </div>
  );
};

export default ForgotPassword;