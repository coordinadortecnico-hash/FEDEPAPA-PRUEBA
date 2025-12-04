import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { summarizeText } from '../services/geminiService';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  category: 'Gremial' | 'Mercado' | 'Técnico' | 'Eventos';
  image: string;
}

// Extended mock data to demonstrate pagination (> 10 items)
const baseNews: NewsItem[] = [
  {
    id: '1',
    title: 'Fedepapa lanza nuevo programa de semillas certificadas',
    summary: 'La Federación busca mejorar la productividad de los cultivos mediante el acceso a material vegetal de alta calidad.',
    content: 'La Federación Colombiana de Productores de Papa (Fedepapa) ha anunciado el lanzamiento de un ambicioso programa destinado a facilitar el acceso a semillas certificadas para pequeños y medianos productores. Este proyecto, financiado con recursos del Fondo Nacional de Fomento de la Papa (FNFP), tiene como objetivo principal reducir la incidencia de enfermedades virales y bacterianas que afectan significativamente el rendimiento de los cultivos en la región andina. El gerente de Fedepapa destacó que el uso de semilla certificada puede incrementar la producción hasta en un 30%, garantizando así una mayor rentabilidad para las familias campesinas.',
    date: '10 Oct 2023',
    category: 'Gremial',
    image: 'https://images.unsplash.com/photo-1518977676605-69f6301fdb80?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Precios de la papa se estabilizan en Corabastos',
    summary: 'Tras semanas de volatilidad, el precio del bulto de papa pastusa y criolla muestra tendencia a la estabilidad.',
    content: 'El reporte semanal de precios mayoristas de Corabastos indica una estabilización en los precios de las principales variedades de papa. La papa Pastusa se cotiza hoy a un promedio de $90.000 el bulto, mientras que la papa Criolla se mantiene sobre los $120.000. Analistas del sector atribuyen este comportamiento a la entrada de cosechas provenientes de Boyacá y Cundinamarca, lo que ha equilibrado la oferta frente a la demanda constante de la capital. Se recomienda a los agricultores estar atentos a los boletines diarios para tomar decisiones de venta informadas.',
    date: '08 Oct 2023',
    category: 'Mercado',
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Alerta por heladas en el Altiplano Cundiboyacense',
    summary: 'El IDEAM pronostica bajas temperaturas para las madrugadas de la próxima semana.',
    content: 'El Instituto de Hidrología, Meteorología y Estudios Ambientales (IDEAM) ha emitido una alerta naranja por probabilidad de heladas en las zonas altas de Cundinamarca y Boyacá. Se prevé que las temperaturas desciendan por debajo de los 0°C en las madrugadas. Fedepapa recomienda a los agricultores mantener el suelo húmedo, utilizar coberturas vegetales si es posible y estar preparados para activar sistemas de riego en horas críticas para mitigar el impacto del frío en los cultivos en etapas vulnerables.',
    date: '05 Oct 2023',
    category: 'Técnico',
    image: 'https://images.unsplash.com/photo-1444312645910-ffa973656eba?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Congreso Nacional de la Papa 2023',
    summary: 'Todo listo para el evento más importante del sector papero en Bogotá.',
    content: 'Este fin de semana Bogotá recibirá a más de 500 productores, investigadores y empresarios en el Congreso Nacional de la Papa. La agenda académica incluye conferencias sobre agricultura de precisión, sostenibilidad ambiental y nuevos mercados de exportación. Además, habrá una muestra comercial con las últimas tecnologías en maquinaria agrícola y agroinsumos. Es una oportunidad única para actualizar conocimientos y generar redes de contacto.',
    date: '01 Oct 2023',
    category: 'Eventos',
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=800'
  }
];

// Generating more items to demonstrate pagination
const newsData: NewsItem[] = [
    ...baseNews,
    { ...baseNews[0], id: '5', title: 'Nuevas líneas de crédito para maquinaria', date: '28 Sep 2023', category: 'Gremial' },
    { ...baseNews[1], id: '6', title: 'Exportación de papa precocida aumenta un 15%', date: '25 Sep 2023', category: 'Mercado' },
    { ...baseNews[2], id: '7', title: 'Control biológico de la polilla guatemalteca', date: '20 Sep 2023', category: 'Técnico' },
    { ...baseNews[3], id: '8', title: 'Feria Agroexpo: Resultados para el sector', date: '15 Sep 2023', category: 'Eventos' },
    { ...baseNews[0], id: '9', title: 'Capacitación en finanzas para agricultores', date: '10 Sep 2023', category: 'Gremial' },
    { ...baseNews[1], id: '10', title: 'Tendencias de consumo de papa en 2024', date: '05 Sep 2023', category: 'Mercado' },
    { ...baseNews[2], id: '11', title: 'Uso eficiente del agua en temporada seca', date: '01 Sep 2023', category: 'Técnico' },
    { ...baseNews[3], id: '12', title: 'Encuentro regional de productores en Nariño', date: '28 Ago 2023', category: 'Eventos' },
];

const News: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const categories = ['Todos', 'Gremial', 'Mercado', 'Técnico', 'Eventos'];
  
  const categoryIcons: Record<string, string> = {
      'Todos': 'apps',
      'Gremial': 'handshake',
      'Mercado': 'trending_up',
      'Técnico': 'biotech',
      'Eventos': 'calendar_month'
  };

  const filteredNews = newsData.filter(item => {
    const matchesCategory = filter === 'Todos' || item.category === filter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Reset pagination when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchQuery]);

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentNews = filteredNews.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    // Scroll to top of list area
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterSelect = (cat: string) => {
      setFilter(cat);
      setShowFilters(false);
  };

  const handleSummarize = async (text: string) => {
    setLoadingAi(true);
    setAiSummary('');
    try {
      const summary = await summarizeText(text);
      setAiSummary(summary || 'No se pudo generar el resumen.');
    } catch (e) {
      setAiSummary('Error al conectar con la IA.');
    } finally {
      setLoadingAi(false);
    }
  };

  const closeDetail = () => {
    setSelectedNews(null);
    setAiSummary('');
  };

  const handleShare = async () => {
    if (!selectedNews) return;

    const shareData = {
        title: `Noticia Fedepapa: ${selectedNews.title}`,
        text: selectedNews.summary,
        url: window.location.href // En una app real, esto sería una URL única
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err) {
            console.log('Error sharing:', err);
        }
    } else {
        // Fallback simple
        alert('Enlace copiado al portapapeles');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      {/* Grouped Sticky Header Container */}
      <div className="sticky top-0 z-30 bg-white shadow-md">
        <header className="bg-primary text-white p-4 flex items-center gap-3">
            <button onClick={() => navigate('/dashboard')} className="p-1 rounded-full hover:bg-white/10">
            <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div className="flex-1">
            <h1 className="text-lg font-bold leading-tight">Noticias</h1>
            <p className="text-xs text-blue-200">Sector Papero</p>
            </div>
        </header>

        {/* Search and Categories */}
        <div className="border-b border-gray-100 bg-white transition-all">
            {/* Search Bar */}
            <div className="px-4 pt-4 pb-2 relative">
                <span className="material-symbols-outlined absolute left-7 top-1/2 -translate-y-1/2 text-gray-400 mt-1">search</span>
                <input
                    type="text"
                    placeholder="Buscar noticias..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-slate-400"
                />
                {searchQuery && (
                    <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-7 top-1/2 -translate-y-1/2 mt-1 text-gray-400 hover:text-slate-600"
                    >
                        <span className="material-symbols-outlined text-lg">close</span>
                    </button>
                )}
            </div>

            {/* Compact Filter Bar */}
            <div className="px-4 pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="material-symbols-outlined text-primary text-lg">{categoryIcons[filter]}</span>
                    <span>Viendo: <span className="font-bold text-slate-800">{filter}</span></span>
                </div>
                <button 
                    onClick={() => setShowFilters(!showFilters)}
                    className={`flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-full transition-colors ${
                        showFilters ? 'bg-primary text-white' : 'bg-gray-100 text-slate-500 hover:bg-gray-200'
                    }`}
                >
                    <span className="material-symbols-outlined text-sm">tune</span>
                    {showFilters ? 'Ocultar' : 'Filtros'}
                </button>
            </div>

            {/* Collapsible Categories Grid */}
            {showFilters && (
                <div className="px-4 pb-4 animate-in slide-in-from-top-2 duration-200">
                    <div className="grid grid-cols-3 gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => handleFilterSelect(cat)}
                                className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl text-xs font-bold transition-all border shadow-sm gap-1 active:scale-95 ${
                                    filter === cat 
                                    ? 'bg-primary border-primary text-white shadow-blue-200 ring-2 ring-blue-100 ring-opacity-50' 
                                    : 'bg-white border-gray-100 text-slate-600 hover:bg-gray-50'
                                }`}
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    {categoryIcons[cat]}
                                </span>
                                <span>{cat}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
      </div>

      <main className="p-4 flex flex-col gap-4">
        {currentNews.length > 0 ? (
            <>
                {currentNews.map(item => (
                    <div 
                        key={item.id} 
                        onClick={() => setSelectedNews(item)}
                        className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
                    >
                        <div className="h-40 w-full relative">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                            <div className="absolute top-3 left-3">
                                <span className="bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold px-2 py-1 rounded shadow-sm">
                                    {item.category}
                                </span>
                            </div>
                        </div>
                        <div className="p-4">
                            <p className="text-xs text-slate-500 mb-1">{item.date}</p>
                            <h3 className="font-bold text-slate-800 leading-tight mb-2">{item.title}</h3>
                            <p className="text-sm text-slate-600 line-clamp-2">{item.summary}</p>
                            <div className="mt-3 flex items-center text-primary font-bold text-xs gap-1">
                                Leer más <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-4 mt-4 pt-4 border-t border-gray-100">
                        <button 
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                                currentPage === 1 
                                ? 'bg-gray-100 text-gray-300 cursor-not-allowed' 
                                : 'bg-white text-primary border border-gray-200 hover:bg-blue-50 shadow-sm'
                            }`}
                        >
                            <span className="material-symbols-outlined">chevron_left</span>
                        </button>
                        
                        <span className="text-sm font-bold text-slate-600">
                            Página {currentPage} de {totalPages}
                        </span>

                        <button 
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                                currentPage === totalPages 
                                ? 'bg-gray-100 text-gray-300 cursor-not-allowed' 
                                : 'bg-white text-primary border border-gray-200 hover:bg-blue-50 shadow-sm'
                            }`}
                        >
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>
                )}
            </>
        ) : (
            <div className="flex flex-col items-center justify-center py-10 text-slate-400">
                <span className="material-symbols-outlined text-5xl mb-2">newspaper</span>
                <p>No se encontraron noticias.</p>
            </div>
        )}
      </main>

      {/* Detail Overlay */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm pointer-events-auto" onClick={closeDetail}></div>
            <div className="bg-white w-full max-w-lg h-[90vh] rounded-t-2xl sm:rounded-2xl overflow-y-auto pointer-events-auto relative shadow-2xl flex flex-col animate-in slide-in-from-bottom-10 duration-300">
                
                <div className="relative h-64 shrink-0">
                    <img src={selectedNews.image} alt={selectedNews.title} className="w-full h-full object-cover" />
                    
                    <div className="absolute top-4 right-4 flex gap-3">
                        <button 
                            onClick={handleShare}
                            className="w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 backdrop-blur-md transition-colors"
                            title="Compartir noticia"
                        >
                            <span className="material-symbols-outlined text-xl">share</span>
                        </button>
                        <button 
                            onClick={closeDetail}
                            className="w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 backdrop-blur-md transition-colors"
                        >
                            <span className="material-symbols-outlined text-xl">close</span>
                        </button>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
                        <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block">
                            {selectedNews.category}
                        </span>
                        <h2 className="text-white text-2xl font-bold leading-tight">{selectedNews.title}</h2>
                        <p className="text-white/80 text-sm mt-2">{selectedNews.date}</p>
                    </div>
                </div>

                <div className="p-6 flex-1 bg-white">
                    {/* AI Summary Section */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-100 mb-6">
                        <div className="flex items-center justify-between mb-2">
                             <div className="flex items-center gap-2 text-primary font-bold">
                                <span className="material-symbols-outlined">smart_toy</span>
                                Resumen IA
                             </div>
                             {!aiSummary && !loadingAi && (
                                <button 
                                    onClick={(e) => { e.stopPropagation(); handleSummarize(selectedNews.content); }}
                                    className="text-xs bg-white border border-primary text-primary px-3 py-1 rounded-full font-bold shadow-sm hover:bg-blue-50"
                                >
                                    Generar
                                </button>
                             )}
                        </div>
                        
                        {!aiSummary && !loadingAi && (
                             <p className="text-xs text-slate-500">
                                ¿Poco tiempo? Pide a nuestra Inteligencia Artificial que lea la noticia por ti y extraiga los puntos clave.
                             </p>
                        )}

                        {loadingAi && (
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <span className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                                Leyendo y resumiendo...
                            </div>
                        )}

                        {aiSummary && (
                            <div className="text-sm text-slate-800 leading-relaxed bg-white/50 p-3 rounded-lg border border-white animate-in fade-in">
                                <p className="whitespace-pre-wrap">{aiSummary}</p>
                            </div>
                        )}
                    </div>

                    <p className="text-slate-700 leading-loose text-lg">
                        {selectedNews.content}
                    </p>
                    <div className="mt-8 pt-8 border-t border-gray-100">
                        <p className="text-slate-400 text-sm italic text-center">Fuente: Oficina de Prensa Fedepapa</p>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default News;