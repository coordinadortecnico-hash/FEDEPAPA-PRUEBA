import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { name: 'Inicio', icon: 'home', path: '/dashboard' },
    { name: 'Solicitudes', icon: 'assignment', path: '/requests' },
    { name: 'Soporte', icon: 'support_agent', path: '/contact' },
    { name: 'Perfil', icon: 'person', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
      <div className="flex justify-around items-center">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center gap-1 w-full ${
              isActive(item.path) ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <div className={`flex items-center justify-center h-8 rounded-full px-4 ${isActive(item.path) ? 'bg-blue-50' : ''}`}>
              <span className={`material-symbols-outlined ${isActive(item.path) ? 'filled' : ''}`}>
                {item.icon}
              </span>
            </div>
            <span className="text-[10px] font-medium">{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default BottomNav;