import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register: React.FC = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: '',
    document: '',
    email: '',
    phone: '',
    department: '',
    municipality: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const validatePassword = (password: string) => {
    // Mínimo 8 caracteres, al menos un número
    const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return regex.test(password);
  };

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleGoogleRegister = () => {
    // Simular registro con Google
    const userProfile = {
      fullName: 'Usuario Google',
      document: '0000000000',
      email: 'usuario@gmail.com',
      phone: '3000000000',
      department: 'Cundinamarca',
      municipality: 'Bogotá',
      password: '', // Gestionado por Google
      memberSince: new Date().getFullYear().toString()
    };
    
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    
    setTimeout(() => {
        navigate('/dashboard');
    }, 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
        setError('Por favor ingresa un correo electrónico válido.');
        return;
    }

    if (!validatePassword(formData.password)) {
        setError('La contraseña debe tener al menos 8 caracteres y un número.');
        return;
    }

    if (formData.password !== formData.confirmPassword) {
        setError('Las contraseñas no coinciden.');
        return;
    }

    // Guardar datos del usuario en localStorage
    const userProfile = {
      fullName: formData.fullName,
      document: formData.document,
      email: formData.email,
      phone: formData.phone,
      department: formData.department,
      municipality: formData.municipality,
      password: formData.password, // Nota: En producción, nunca guardar contraseñas en texto plano
      memberSince: new Date().getFullYear().toString()
    };
    
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    
    // Simular un pequeño delay para UX y redirigir al login
    setTimeout(() => {
        navigate('/login');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <header className="p-4 flex items-center justify-center pt-8">
        <div className="flex items-center gap-2">
           <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
            <span className="material-symbols-outlined text-primary">fingerprint</span>
          </div>
          <span className="text-2xl font-bold text-primary">Fedepapa</span>
        </div>
      </header>

      <main className="flex-1 px-6 py-6 max-w-md mx-auto w-full pb-10">
        <h1 className="text-2xl font-bold mb-2">Crea tu cuenta</h1>
        <p className="text-slate-500 mb-8">Ingresa tus datos para acceder a tus beneficios.</p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Nombre completo</label>
            <input 
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              type="text" 
              placeholder="Escribe tu nombre completo" 
              className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" 
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Número de documento</label>
            <input 
              name="document"
              value={formData.document}
              onChange={handleChange}
              type="number" 
              placeholder="Escribe tu número de documento" 
              className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" 
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Correo electrónico</label>
            <input 
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email" 
              placeholder="ejemplo@correo.com" 
              className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" 
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Número de celular</label>
            <input 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              type="tel" 
              placeholder="Escribe tu número de celular" 
              className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" 
              required
            />
          </div>

          <div className="space-y-2">
             <label className="text-sm font-medium text-slate-700">Departamento</label>
            <select 
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-slate-500"
              required
            >
                <option value="">Selecciona tu departamento</option>
                <option value="Cundinamarca">Cundinamarca</option>
                <option value="Boyacá">Boyacá</option>
                <option value="Nariño">Nariño</option>
                <option value="Antioquia">Antioquia</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Municipio</label>
            <input 
              name="municipality"
              value={formData.municipality}
              onChange={handleChange}
              type="text" 
              placeholder="Escribe tu municipio" 
              className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" 
              required
            />
          </div>

          {/* Password Fields */}
          <div className="space-y-2 relative">
            <label className="text-sm font-medium text-slate-700">Contraseña</label>
            <div className="relative">
                <input 
                name="password"
                value={formData.password}
                onChange={handleChange}
                type={showPassword ? "text" : "password"} 
                placeholder="Mínimo 8 caracteres y un número" 
                className="w-full h-12 px-4 pr-12 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" 
                required
                />
                <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                    <span className="material-symbols-outlined text-xl">
                        {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Confirmar Contraseña</label>
            <input 
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              type="password" 
              placeholder="Repite tu contraseña" 
              className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" 
              required
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
                <span className="material-symbols-outlined text-base">error</span>
                {error}
            </div>
          )}
          
           <div className="flex items-center gap-3 pt-2">
            <input type="checkbox" id="terms" className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" required />
            <label htmlFor="terms" className="text-sm text-slate-600">
              He leído y acepto las <a href="#" className="text-primary font-bold hover:underline">políticas de datos</a>.
            </label>
          </div>

          <button type="submit" className="w-full h-14 mt-6 rounded-xl bg-primary text-white font-bold text-lg hover:bg-blue-800 transition-colors shadow-lg shadow-blue-200">
            Registrarse
          </button>
        </form>

        <div className="mt-8">
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-slate-500">O regístrate con</span>
                </div>
            </div>

            <button 
                type="button"
                onClick={handleGoogleRegister}
                className="w-full h-14 mt-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-3"
            >
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-6 h-6" />
                Google
            </button>
        </div>
        
        <p className="text-center mt-8 text-slate-500">
          ¿Ya tienes una cuenta? <button onClick={() => navigate('/login')} className="text-primary font-bold hover:underline">Inicia sesión</button>
        </p>
      </main>
    </div>
  );
};

export default Register;