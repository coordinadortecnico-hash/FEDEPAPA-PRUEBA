import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    document: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    // Check if user chose to be remembered
    try {
        const rememberedDoc = localStorage.getItem('rememberedDocument');
        if (rememberedDoc) {
          setFormData(prev => ({ ...prev, document: rememberedDoc }));
          setRememberMe(true);
        }
    } catch (e) {
        console.error("Error accessing localStorage", e);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    // Simular inicio de sesión con Google
    setTimeout(() => {
        // Verificar si existe un usuario previo, si no, crear uno temporal
        let userProfile = localStorage.getItem('userProfile');
        if (!userProfile) {
            const newUser = {
                fullName: 'Usuario Google',
                document: '0000000000',
                email: 'usuario@gmail.com',
                phone: '3000000000',
                department: 'Cundinamarca',
                municipality: 'Bogotá',
                password: '', // Gestionado por Google
                memberSince: new Date().getFullYear().toString()
            };
            localStorage.setItem('userProfile', JSON.stringify(newUser));
        }
        navigate('/dashboard');
    }, 800);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simular tiempo de red
    setTimeout(() => {
        const storedUserJson = localStorage.getItem('userProfile');
        
        if (storedUserJson) {
            const storedUser = JSON.parse(storedUserJson);
            
            // Validar credenciales
            if (storedUser.document === formData.document && storedUser.password === formData.password) {
                if (rememberMe) {
                  localStorage.setItem('rememberedDocument', formData.document);
                } else {
                  localStorage.removeItem('rememberedDocument');
                }
                navigate('/dashboard');
            } else {
                setError('Credenciales incorrectas. Verifica tu documento y contraseña.');
                setLoading(false);
            }
        } else {
            // Usuario por defecto para pruebas si no hay nada registrado
            if (formData.document === '12345' && formData.password === '12345') {
                 if (rememberMe) {
                  localStorage.setItem('rememberedDocument', formData.document);
                } else {
                  localStorage.removeItem('rememberedDocument');
                }
                 navigate('/dashboard');
            } else {
                setError('Usuario no encontrado. Por favor regístrate.');
                setLoading(false);
            }
        }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
       <header className="p-4 flex items-center gap-3 pt-8 px-6">
        <button onClick={() => navigate('/')} className="p-1 -ml-1 rounded-full hover:bg-gray-100">
             <span className="material-symbols-outlined text-slate-600">arrow_back</span>
        </button>
      </header>

      <main className="flex-1 px-6 pt-2 pb-10 max-w-md mx-auto w-full flex flex-col justify-center">
        <div className="mb-8 text-center">
             <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 mb-4">
                <span className="material-symbols-outlined text-4xl text-primary">fingerprint</span>
            </div>
            <h1 className="text-3xl font-bold mb-2 text-slate-900">Bienvenido</h1>
            <p className="text-slate-500">Ingresa tus datos para continuar.</p>
        </div>

        <form className="space-y-5" onSubmit={handleLogin}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Número de documento</label>
            <input 
              name="document"
              value={formData.document}
              onChange={handleChange}
              type="number" 
              placeholder="Ingresa tu documento" 
              className="w-full h-14 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-lg" 
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Contraseña</label>
             <div className="relative">
                <input 
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    type={showPassword ? "text" : "password"} 
                    placeholder="Ingresa tu contraseña" 
                    className="w-full h-14 px-4 pr-12 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-lg" 
                    required
                />
                 <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-2"
                >
                    <span className="material-symbols-outlined">
                        {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                </button>
             </div>
             
             <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" 
                  />
                  <span className="text-sm text-slate-600">Recordar contraseña</span>
                </label>
                <button 
                    type="button" 
                    onClick={() => navigate('/forgot-password')}
                    className="text-primary text-sm font-bold hover:underline"
                >
                    ¿Olvidaste tu contraseña?
                </button>
             </div>
          </div>

          {error && (
             <div className="p-4 bg-red-50 text-red-600 text-sm rounded-xl flex items-start gap-2 border border-red-100">
                <span className="material-symbols-outlined text-xl shrink-0 mt-0.5">error</span>
                <span>{error}</span>
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full h-14 mt-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-blue-800 transition-colors shadow-lg shadow-blue-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
                <>
                    <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                    Validando...
                </>
            ) : 'Iniciar sesión'}
          </button>
        </form>

        <div className="mt-8">
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-slate-500">O inicia sesión con</span>
                </div>
            </div>

            <button 
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full h-14 mt-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-3 disabled:opacity-70"
            >
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-6 h-6" />
                Google
            </button>
        </div>
        
        <p className="text-center mt-8 text-slate-500">
          ¿No tienes una cuenta? <button onClick={() => navigate('/register')} className="text-primary font-bold hover:underline">Regístrate aquí</button>
        </p>
      </main>
    </div>
  );
};

export default Login;