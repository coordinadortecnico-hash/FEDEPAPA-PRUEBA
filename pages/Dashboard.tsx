import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('Agricultor');

  useEffect(() => {
    const storedUser = localStorage.getItem('userProfile');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser.fullName) {
          // Get just the first name for the dashboard
          const firstName = parsedUser.fullName.split(' ')[0];
          setUserName(firstName);
        }
      } catch (e) {
        console.error("Error parsing user profile", e);
      }
    }
  }, []);

  const menuItems = [
    { id: 'benefits', title: 'Beneficios', subtitle: 'Disponibles', icon: 'redeem', path: '/benefits', color: 'text-blue-500' },
    { id: 'education', title: 'Información', subtitle: 'Educativa', icon: 'school', path: '/education', color: 'text-green-500' },
    { id: 'news', title: 'Noticias', subtitle: 'Actualidad', icon: 'newspaper', path: '/news', color: 'text-rose-500' },
    { id: 'systems', title: 'Sistemas de', subtitle: 'Información', icon: 'database', path: '/systems', color: 'text-purple-500' },
    { id: 'technical', title: 'Datos Técnicos', subtitle: 'Cultivo', icon: 'biotech', path: '/technical', color: 'text-orange-500' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      {/* Top Bar */}
      <header className="bg-primary text-white p-4 sticky top-0 z-20 shadow-md">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-3xl">potted_plant</span>
            <span className="font-bold text-lg tracking-tight">Fedepapa – FNFP</span>
          </div>
          <button className="p-1 rounded-full hover:bg-white/10" onClick={() => navigate('/profile')}>
            <span className="material-symbols-outlined text-3xl">account_circle</span>
          </button>
        </div>
      </header>

      <main className="p-4 flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Hola, {userName}</h1>
          <p className="text-slate-500">Bienvenido de nuevo</p>
        </div>

        {/* Grid Menu */}
        <div className="grid grid-cols-2 gap-4">
          
          <div 
             onClick={() => navigate('/benefits')}
             className="col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors"
          >
             <span className="material-symbols-outlined text-5xl text-blue-500 mb-1">redeem</span>
             <h3 className="font-bold text-lg text-slate-800">Beneficios</h3>
             <p className="text-slate-500">Disponibles</p>
          </div>

          {menuItems.slice(1).map((item) => (
            <div 
              key={item.id}
              onClick={() => navigate(item.path)}
              className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors aspect-square"
            >
              <span className={`material-symbols-outlined text-4xl ${item.color} mb-1`}>{item.icon}</span>
              <div>
                <h3 className="font-bold text-slate-800">{item.title}</h3>
                <p className="text-xs text-slate-500">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Dashboard;