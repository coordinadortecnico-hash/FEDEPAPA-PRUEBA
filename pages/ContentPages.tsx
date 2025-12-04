import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const Header: React.FC<{title: string}> = ({title}) => {
    const navigate = useNavigate();
    return (
        <header className="bg-primary text-white p-4 sticky top-0 z-20 shadow-md flex items-center justify-between">
            <div className="flex items-center gap-2">
                <button onClick={() => navigate('/dashboard')}><span className="material-symbols-outlined text-3xl">arrow_back</span></button>
            </div>
            <h1 className="text-xl font-bold flex-1 text-center">{title}</h1>
            <div className="w-8 flex justify-center">
                 <button><span className="material-symbols-outlined text-3xl">search</span></button>
            </div>
        </header>
    );
};

interface ListItemProps {
    title: string;
    desc?: string;
    status?: {text: string, type: 'process'|'pending'|'finished'};
    onClick?: () => void;
    icon?: string;
    iconColor?: string;
}

const ListItem: React.FC<ListItemProps> = ({
    title, 
    desc, 
    status, 
    onClick, 
    icon = 'article', // Default icon
    iconColor = 'text-primary' // Default color class
}) => {
    const statusColors = {
        process: 'bg-blue-100 text-blue-700',
        pending: 'bg-orange-100 text-orange-700',
        finished: 'bg-green-100 text-green-700'
    };
    
    return (
        <div 
            onClick={onClick}
            className={`bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4 ${onClick ? 'cursor-pointer hover:bg-gray-50 active:scale-[0.99] transition-all' : ''}`}
        >
            {/* Icon Container */}
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconColor.replace('text-', 'bg-').replace('700', '50').replace('600', '50').replace('500', '50')}`}>
                <span className={`material-symbols-outlined text-2xl ${iconColor}`}>{icon}</span>
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                    <h3 className="text-base font-bold text-slate-800 leading-tight mb-1">{title}</h3>
                    {onClick && <span className="material-symbols-outlined text-gray-300 text-xl">chevron_right</span>}
                </div>
                {desc && <p className="text-sm text-slate-500 leading-snug">{desc}</p>}
                {status && (
                    <div className="mt-2">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${statusColors[status.type]}`}>
                            {status.text}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

export const Education: React.FC = () => {
    const navigate = useNavigate();
    return (
    <div className="bg-gray-50 min-h-screen pb-20">
        <Header title="Información Educativa" />
        <main className="p-4 flex flex-col gap-3">
            <ListItem 
                title="Manejo Integrado de Plagas (MIP)" 
                desc="Aprenda a controlar las plagas de la papa de manera efectiva." 
                icon="bug_report"
                iconColor="text-red-500"
            />
            
            {/* BPA Course Link */}
            <ListItem 
                title="Buenas Prácticas Agrícolas (BPA)" 
                desc="Curso interactivo sobre estándares de calidad y seguridad." 
                onClick={() => navigate('/bpa-course')}
                icon="verified"
                iconColor="text-green-600"
            />
            
            <ListItem 
                title="Optimización del Riego y Suelos" 
                desc="Técnicas para mejorar la eficiencia del agua y nutrición." 
                icon="water_drop"
                iconColor="text-blue-500"
            />
            <ListItem 
                title="Cosecha y Poscosecha" 
                desc="Guía completa para asegurar la calidad de su producto." 
                icon="inventory_2"
                iconColor="text-orange-500"
            />
            <ListItem 
                title="Agricultura Digital" 
                desc="Explore nuevas tecnologías y apps para el agro." 
                icon="phonelink"
                iconColor="text-purple-500"
            />
        </main>
        <BottomNav />
    </div>
    );
};

export const Systems: React.FC = () => {
    const openPowerBI = () => {
        window.open('https://app.powerbi.com/view?r=eyJrIjoiMTE4NTZjM2YtYzcxNS00MjEzLTgzYmUtN2E5YmQ2M2M0YjRiIiwidCI6Ijg3NDI1OTQ5LTFmOWMtNDI5MS05M2Y0LWE4NjEwMjJlZGEwZSIsImMiOjR9', '_blank');
    };

    const openSIPSA = () => {
        // Link placeholder for SIPSA/DANE
        window.open('https://www.dane.gov.co/index.php/estadisticas-por-tema/agropecuario/sistema-de-informacion-de-precios-sipsa', '_blank');
    };

    return (
    <div className="bg-gray-50 min-h-screen pb-20">
         <Header title="Sistemas de Información" />
         <main className="p-4 flex flex-col gap-4">
             
             {/* PowerBI Dashboard Link */}
             <div 
                onClick={openPowerBI}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-all active:scale-[0.99]"
             >
                 <div className="flex items-center gap-4 mb-2">
                     <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-green-700 text-2xl">analytics</span>
                     </div>
                     <div>
                        <h3 className="text-lg font-bold text-slate-800">Boletín de Precios Diarios</h3>
                        <div className="flex items-center text-primary font-bold text-xs gap-1 mt-1">
                            Ver tablero <span className="material-symbols-outlined text-xs">open_in_new</span>
                        </div>
                     </div>
                 </div>
                <p className="text-slate-600 text-sm mt-2 pl-1">Tablero sectorial que resume la información del SIPSA y precios de mercado en tiempo real.</p>
             </div>

             {/* DANE Official Source */}
             <div 
                onClick={openSIPSA}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-all active:scale-[0.99]"
             >
                <div className="flex items-center gap-4 mb-2">
                     <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-slate-600 text-2xl">link</span>
                     </div>
                     <div>
                        <h3 className="text-lg font-bold text-slate-800">Fuente Oficial DANE</h3>
                        <div className="flex items-center text-primary font-bold text-xs gap-1 mt-1">
                            Ir al sitio web <span className="material-symbols-outlined text-xs">arrow_forward</span>
                        </div>
                     </div>
                 </div>
                <p className="text-slate-600 text-sm mt-2 pl-1">Acceso directo al portal del Sistema de Información de Precios (SIPSA) para reportes detallados.</p>
             </div>

             <ListItem 
                title="EVA" 
                desc="Evaluaciones Agropecuarias Municipales."
                icon="assignment"
                iconColor="text-blue-700"
                onClick={() => {}}
             />
         </main>
         <BottomNav />
    </div>
    );
};

export const Technical: React.FC = () => {
    const navigate = useNavigate();
    const [showAgronomistModal, setShowAgronomistModal] = useState(false);
    const [selectedZone, setSelectedZone] = useState<string | null>(null);
    
    const openSolanaApp = () => {
        window.open('https://go2cloud-fedepapaiaas.web.app/modelation-app/authenticate', '_blank');
    };

    const zones = [
        { name: 'Cundinamarca', agronomist: 'Ing. Juan Martínez', phone: '3101234567' },
        { name: 'Boyacá', agronomist: 'Ing. María Rodríguez', phone: '3119876543' },
        { name: 'Nariño', agronomist: 'Ing. Carlos López', phone: '3124567890' },
        { name: 'Antioquia', agronomist: 'Ing. Ana García', phone: '3135678901' },
    ];

    const currentAgronomist = zones.find(z => z.name === selectedZone);

    return (
     <div className="bg-gray-50 min-h-screen pb-20">
         <Header title="Datos Técnicos" />
         <main className="p-4 flex flex-col gap-3">
            
            {/* New Agronomist Directory Feature */}
            <ListItem 
                title="Directorio de Agrónomos" 
                desc="Contacte al especialista asignado a su región." 
                onClick={() => setShowAgronomistModal(true)}
                icon="person_search"
                iconColor="text-teal-600"
            />

            <ListItem 
                title="Solana (SISFITO)" 
                desc="Monitoreo de plagas y enfermedades." 
                onClick={openSolanaApp}
                icon="pest_control"
                iconColor="text-orange-600"
            />
            
            {/* Climate Umbrella Feature */}
            <ListItem 
                title="Sombrilla Climática" 
                desc="Información agroclimática y análisis de riesgos." 
                onClick={() => navigate('/climate-dashboard')}
                icon="umbrella"
                iconColor="text-blue-500"
            />
            
            {/* AI Feature Entry Point */}
            <div onClick={() => navigate('/virtual-assistant')} className="mt-2 bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl shadow-sm border border-blue-100 cursor-pointer flex flex-col gap-2 hover:shadow-md transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                    <span className="material-symbols-outlined text-6xl text-primary">smart_toy</span>
                </div>
                <div className="flex justify-between items-start z-10">
                     <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                            <span className="material-symbols-outlined text-primary text-2xl">smart_toy</span>
                        </div>
                        <h3 className="text-lg font-bold text-primary leading-tight">Asistencia Técnica Virtual</h3>
                     </div>
                    <span className="material-symbols-outlined text-primary">arrow_forward</span>
                </div>
                <p className="text-sm text-slate-600 z-10 pl-1 mt-1">Reciba atención técnica digital personalizada con nuestra IA experta en papa.</p>
                <div className="mt-1 pl-1">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Disponible 24/7
                    </span>
                </div>
            </div>

         </main>
         <BottomNav />

         {/* Agronomist Selection Modal */}
         {showAgronomistModal && (
            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => {setShowAgronomistModal(false); setSelectedZone(null);}}></div>
                <div className="bg-white w-full max-w-md rounded-t-2xl sm:rounded-2xl relative z-10 animate-in slide-in-from-bottom-10 duration-300 max-h-[90vh] overflow-y-auto">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-800">Contactar Agrónomo</h2>
                            <button 
                                onClick={() => {setShowAgronomistModal(false); setSelectedZone(null);}}
                                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200"
                            >
                                <span className="material-symbols-outlined text-slate-500">close</span>
                            </button>
                        </div>

                        {!selectedZone ? (
                            <div className="space-y-3">
                                <p className="text-sm text-slate-500 mb-2">Seleccione su departamento:</p>
                                {zones.map((zone) => (
                                    <button
                                        key={zone.name}
                                        onClick={() => setSelectedZone(zone.name)}
                                        className="w-full text-left p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:border-primary hover:text-primary transition-all font-bold text-slate-700 flex justify-between items-center"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="material-symbols-outlined text-slate-400">location_on</span>
                                            {zone.name}
                                        </div>
                                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                                <button 
                                    onClick={() => setSelectedZone(null)}
                                    className="text-xs text-slate-500 flex items-center gap-1 mb-4 hover:text-primary"
                                >
                                    <span className="material-symbols-outlined text-sm">arrow_back</span>
                                    Volver a la lista
                                </button>
                                
                                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 text-center mb-6">
                                    <div className="w-20 h-20 bg-white rounded-full mx-auto mb-3 flex items-center justify-center shadow-sm">
                                         <span className="material-symbols-outlined text-4xl text-primary">agriculture</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-primary">{currentAgronomist?.agronomist}</h3>
                                    <p className="text-slate-600 font-medium">{selectedZone} - Zona Norte</p>
                                    <p className="text-sm text-slate-500 mt-1">Agrónomo Fedepapa / FNFP</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <button className="bg-green-500 text-white p-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-600 transition-colors shadow-lg shadow-green-100">
                                        <span className="material-symbols-outlined">chat</span>
                                        WhatsApp
                                    </button>
                                    <button className="bg-primary text-white p-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100">
                                        <span className="material-symbols-outlined">call</span>
                                        Llamar
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
         )}
    </div>
    );
};

export const Requests: React.FC = () => (
     <div className="bg-gray-50 min-h-screen pb-20">
         <Header title="Mis Solicitudes" />
         <main className="p-4 flex flex-col gap-3">
             <ListItem 
                title="Crédito Davivienda" 
                status={{text: 'En proceso', type: 'process'}} 
                icon="account_balance"
                iconColor="text-red-600"
             />
             <ListItem 
                title="Asistencia Técnica" 
                status={{text: 'Pendiente', type: 'pending'}} 
                icon="support_agent"
                iconColor="text-blue-600"
             />
             <ListItem 
                title="Seguro Climático" 
                status={{text: 'Finalizado', type: 'finished'}} 
                icon="shield"
                iconColor="text-teal-600"
             />
             <ListItem 
                title="Descuentos Insumos" 
                status={{text: 'Finalizado', type: 'finished'}} 
                icon="shopping_bag"
                iconColor="text-purple-600"
             />
             <ListItem 
                title="Mapeo Satelital" 
                status={{text: 'En proceso', type: 'process'}} 
                icon="satellite_alt"
                iconColor="text-indigo-600"
             />
         </main>
         <BottomNav />
    </div>
);

export const Contact: React.FC = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
        <Header title="Soporte y Contacto" />
        <main className="p-4 pt-8 flex flex-col gap-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-primary mb-2">¿Necesitas ayuda?</h2>
                <p className="text-slate-500">Estamos aquí para resolver tus dudas.</p>
            </div>
            
            <div className="grid gap-4">
                <a href="#" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 hover:scale-[1.02] transition-transform">
                    <span className="material-symbols-outlined text-4xl text-secondary">call</span>
                    <h3 className="font-bold text-lg">Llamar</h3>
                    <p className="text-sm text-slate-500">Línea directa</p>
                </a>
                 <a href="#" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 hover:scale-[1.02] transition-transform">
                    <span className="material-symbols-outlined text-4xl text-green-500">chat</span>
                    <h3 className="font-bold text-lg">WhatsApp</h3>
                    <p className="text-sm text-slate-500">Chat rápido</p>
                </a>
                 <a href="#" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 hover:scale-[1.02] transition-transform">
                    <span className="material-symbols-outlined text-4xl text-secondary">mail</span>
                    <h3 className="font-bold text-lg">Email</h3>
                    <p className="text-sm text-slate-500">Escríbenos</p>
                </a>
            </div>
        </main>
        <BottomNav />
    </div>
);