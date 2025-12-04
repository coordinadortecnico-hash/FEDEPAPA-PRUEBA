import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

type ViewState = 'main' | 'settings' | 'security';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState<ViewState>('main');
  
  // User Data State
  const [user, setUser] = useState({
    fullName: 'Carlos Andrés Pérez',
    document: '1.234.567.890',
    department: 'Cundinamarca',
    municipality: 'Zipaquirá',
    memberSince: '2018',
    email: 'carlos.perez@ejemplo.com',
    affiliationType: 'Ambos' // Valores: 'Afiliado', 'Aportante', 'Ambos'
  });

  // Settings Mock State
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false
  });

  // Security Mock State
  const [securityState, setSecurityState] = useState({
    twoFactor: false,
    currentPassword: '',
    newPassword: ''
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('userProfile');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(prev => ({
            ...prev,
            fullName: parsedUser.fullName || 'Usuario',
            document: parsedUser.document || 'No registrado',
            department: parsedUser.department || 'No registrado',
            municipality: parsedUser.municipality || 'No registrado',
            memberSince: parsedUser.memberSince || new Date().getFullYear().toString(),
            email: parsedUser.email || 'usuario@ejemplo.com',
            affiliationType: parsedUser.affiliationType || 'Ambos'
        }));
      } catch (e) {
        console.error("Error parsing user profile", e);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    navigate('/');
  };

  const ToggleSwitch = ({ checked, onChange }: { checked: boolean, onChange: () => void }) => (
    <button 
        onClick={onChange}
        className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${checked ? 'bg-primary' : 'bg-gray-300'}`}
    >
        <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${checked ? 'translate-x-6' : 'translate-x-0'}`}></div>
    </button>
  );

  // --- SUB-VIEWS ---

  const renderSettings = () => (
    <div className="animate-in fade-in slide-in-from-right duration-300">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-4">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">notifications</span>
                Notificaciones
            </h3>
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-medium text-slate-700">Correo Electrónico</p>
                        <p className="text-xs text-slate-500">Boletines y alertas de cuenta</p>
                    </div>
                    <ToggleSwitch checked={notifications.email} onChange={() => setNotifications({...notifications, email: !notifications.email})} />
                </div>
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-medium text-slate-700">Notificaciones Push</p>
                        <p className="text-xs text-slate-500">Avisos en tu celular</p>
                    </div>
                    <ToggleSwitch checked={notifications.push} onChange={() => setNotifications({...notifications, push: !notifications.push})} />
                </div>
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-medium text-slate-700">Mensajes de Texto (SMS)</p>
                        <p className="text-xs text-slate-500">Alertas críticas de seguridad</p>
                    </div>
                    <ToggleSwitch checked={notifications.sms} onChange={() => setNotifications({...notifications, sms: !notifications.sms})} />
                </div>
            </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-4">
             <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">tune</span>
                Preferencias
            </h3>
            <div className="space-y-3">
                <div>
                    <label className="text-sm text-slate-600 block mb-1">Idioma</label>
                    <select className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-slate-700 outline-none focus:border-primary">
                        <option>Español (Colombia)</option>
                        <option>English</option>
                    </select>
                </div>
                <div>
                    <label className="text-sm text-slate-600 block mb-1">Tema</label>
                    <select className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-slate-700 outline-none focus:border-primary">
                        <option>Claro (Por defecto)</option>
                        <option>Oscuro</option>
                        <option>Automático</option>
                    </select>
                </div>
            </div>
        </div>

        <div className="bg-red-50 p-5 rounded-xl border border-red-100">
            <h3 className="font-bold text-red-700 mb-2">Zona de Peligro</h3>
            <p className="text-sm text-red-600 mb-3">Si eliminas tu cuenta, perderás acceso a todos tus beneficios e historial.</p>
            <button className="text-red-700 font-bold text-sm underline hover:text-red-900">
                Eliminar mi cuenta
            </button>
        </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="animate-in fade-in slide-in-from-right duration-300">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-4">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">lock</span>
                Cambiar Contraseña
            </h3>
            <div className="space-y-3">
                <input 
                    type="password" 
                    placeholder="Contraseña actual"
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <input 
                    type="password" 
                    placeholder="Nueva contraseña"
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <button className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Actualizar Contraseña
                </button>
            </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-4">
            <div className="flex justify-between items-start mb-2">
                 <div>
                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">phonelink_lock</span>
                        Autenticación en dos pasos
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 pr-4">Añade una capa extra de seguridad solicitando un código al iniciar sesión.</p>
                </div>
                <ToggleSwitch checked={securityState.twoFactor} onChange={() => setSecurityState({...securityState, twoFactor: !securityState.twoFactor})} />
            </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">devices</span>
                Sesiones Activas
            </h3>
            <div className="space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-gray-50">
                    <span className="material-symbols-outlined text-2xl text-slate-400">smartphone</span>
                    <div className="flex-1">
                        <p className="font-bold text-sm text-slate-800">Este dispositivo</p>
                        <p className="text-xs text-green-600 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Activo ahora
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-2xl text-slate-400">laptop_mac</span>
                    <div className="flex-1">
                        <p className="font-bold text-sm text-slate-800">Chrome en Windows</p>
                        <p className="text-xs text-slate-500">Bogotá • Hace 2 días</p>
                    </div>
                    <button className="text-red-500 text-xs font-bold hover:underline">Cerrar</button>
                </div>
            </div>
        </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      <header className="bg-primary text-white p-4 sticky top-0 z-20 shadow-md flex items-center justify-between">
         {currentView === 'main' ? (
             <>
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-3xl">potted_plant</span>
                    <span className="font-bold text-lg tracking-tight">Fedepapa – FNFP</span>
                </div>
                <button><span className="material-symbols-outlined text-2xl">notifications</span></button>
             </>
         ) : (
             <div className="flex items-center gap-2 w-full">
                <button onClick={() => setCurrentView('main')} className="p-1 -ml-1 rounded-full hover:bg-white/10">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <span className="font-bold text-lg">
                    {currentView === 'settings' ? 'Configuración' : 'Seguridad'}
                </span>
             </div>
         )}
      </header>

      <main className="p-4 flex flex-col gap-6">
        
        {currentView === 'main' && (
            <>
                <div className="flex flex-col items-center pt-4 animate-in fade-in duration-300">
                    <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-primary mb-2 border-4 border-white shadow-sm">
                        <span className="material-symbols-outlined text-6xl">account_circle</span>
                    </div>
                    <h1 className="text-2xl font-bold text-slate-800 mt-2 text-center">{user.fullName}</h1>
                    <p className="text-slate-500 text-sm">{user.email}</p>
                    <p className="text-slate-400 text-xs mt-1">Miembro desde {user.memberSince}</p>
                    
                    {/* Affiliation Badges */}
                    <div className="flex gap-2 mt-3 flex-wrap justify-center">
                        {(user.affiliationType === 'Afiliado' || user.affiliationType === 'Ambos') && (
                             <div className="bg-green-100 text-green-800 text-[10px] font-bold px-3 py-1 rounded-full border border-green-200 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                Afiliado Fedepapa
                             </div>
                        )}
                        {(user.affiliationType === 'Aportante' || user.affiliationType === 'Ambos') && (
                             <div className="bg-blue-100 text-blue-800 text-[10px] font-bold px-3 py-1 rounded-full border border-blue-200 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                Aportante FNFP
                             </div>
                        )}
                    </div>

                    <button className="mt-4 px-4 py-2 rounded-full border border-gray-300 bg-white text-sm font-medium hover:bg-gray-50 flex items-center gap-2 text-slate-700 shadow-sm transition-all active:scale-95">
                        <span className="material-symbols-outlined text-lg">edit</span> Editar perfil
                    </button>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                        <h3 className="font-bold text-lg text-slate-800">Información de Afiliación</h3>
                    </div>
                    <div className="p-4 space-y-3">
                        <div className="flex justify-between">
                            <span className="text-slate-500 text-sm">Cédula de Ciudadanía</span>
                            <span className="font-medium text-slate-900">{user.document}</span>
                        </div>
                        <div className="w-full h-px bg-gray-100"></div>
                        <div className="flex justify-between">
                            <span className="text-slate-500 text-sm">Departamento</span>
                            <span className="font-medium text-slate-900">{user.department}</span>
                        </div>
                        <div className="w-full h-px bg-gray-100"></div>
                        <div className="flex justify-between">
                            <span className="text-slate-500 text-sm">Municipio</span>
                            <span className="font-medium text-slate-900">{user.municipality}</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <button 
                        onClick={() => setCurrentView('settings')}
                        className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center hover:bg-gray-50 transition-colors active:scale-[0.99]"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary">settings</span>
                            </div>
                            <span className="font-medium text-slate-800">Configuración de la cuenta</span>
                        </div>
                        <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                    </button>
                    <button 
                        onClick={() => setCurrentView('security')}
                        className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center hover:bg-gray-50 transition-colors active:scale-[0.99]"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary">security</span>
                            </div>
                            <span className="font-medium text-slate-800">Seguridad</span>
                        </div>
                        <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                    </button>
                </div>

                <button 
                    onClick={handleLogout}
                    className="w-full py-4 bg-red-50 text-red-600 font-bold rounded-xl mt-2 hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                >
                    <span className="material-symbols-outlined">logout</span>
                    Cerrar sesión
                </button>
            </>
        )}

        {currentView === 'settings' && renderSettings()}
        {currentView === 'security' && renderSecurity()}

      </main>

      <BottomNav />
    </div>
  );
};

export default Profile;