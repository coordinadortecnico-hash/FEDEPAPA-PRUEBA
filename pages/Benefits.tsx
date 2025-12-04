import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Benefits: React.FC = () => {
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const sections = [
    {
      title: 'Beneficios para Afiliados a Fedepapa',
      titleColor: 'text-green-700',
      items: [
        {
            id: 'af-1',
            title: 'Tarjeta de crédito Fedepapa – Davivienda',
            desc: 'Permite identificar al agricultor y acceder a recursos y convenios financieros.',
            example: 'Ejemplo: Descuentos directos en almacenes de agroinsumos aliados al pagar con la tarjeta.',
            requirements: ['Ser afiliado activo a Fedepapa.', 'Tener buen historial crediticio.', 'Fotocopia de cédula.'],
            tag: 'AFILIADOS',
            color: 'bg-green-100 text-green-800',
            icon: 'credit_card'
        },
        {
            id: 'af-2',
            title: 'Acceso a crédito con tasas Finagro',
            desc: 'Cupos definidos por Davivienda y aplicables en establecimientos aliados para compra de insumos.',
            example: 'Ejemplo: Crédito rotativo para compra de fertilizantes con tasa subsidiada del DTF+1%.',
            requirements: ['Certificado de tradición y libertad del predio.', 'Plan de inversión del cultivo.', 'Facturas proforma de los insumos.'],
            tag: 'AFILIADOS',
            color: 'bg-green-100 text-green-800',
            icon: 'savings'
        },
        {
            id: 'af-3',
            title: 'Acceso a Seguros Climáticos',
            desc: 'Más de $150.000 millones destinados por el Gobierno para subsidiar el acceso.',
            example: 'Ejemplo: Cobertura de hasta el 80% de los costos de producción en caso de heladas o sequías extremas.',
            requirements: ['Registro del predio ante el ICA.', 'Coordenadas georreferenciadas del cultivo.', 'Fecha estimada de siembra.'],
            tag: 'AFILIADOS',
            color: 'bg-green-100 text-green-800',
            icon: 'thunderstorm'
        },
        {
            id: 'af-4',
            title: 'Mapeo Satelital (Agricultura de precisión)',
            desc: 'Monitoreo satelital para identificar riesgos y mejorar decisiones.',
            example: 'Ejemplo: Identificación temprana de focos de estrés hídrico en lotes específicos de su finca mediante imágenes espectrales.',
            requirements: ['Tener un cultivo activo de papa mayor a 1 hectárea.', 'Smartphone con GPS activo.', 'Disponibilidad para visitas técnicas.'],
            tag: 'AFILIADOS',
            color: 'bg-green-100 text-green-800',
            icon: 'satellite_alt'
        },
        {
            id: 'af-5',
            title: 'Acceso a póliza colectiva de vehículos',
            desc: 'Tasas preferenciales por economía de escala nacional.',
            example: 'Ejemplo: Seguro todo riesgo para camionetas de carga con tarifa 30% inferior al mercado individual.',
            requirements: ['Tarjeta de propiedad del vehículo.', 'Licencia de conducción vigente.', 'Ser afiliado a Fedepapa.'],
            tag: 'AFILIADOS',
            color: 'bg-green-100 text-green-800',
            icon: 'directions_car'
        },
        {
            id: 'af-6',
            title: 'Seguro de accidentes personales',
            desc: '1 año de cobertura para productor o trabajadores del cultivo.',
            example: 'Ejemplo: Cobertura médica de urgencia y renta diaria por incapacidad para el jornalero o el propietario.',
            requirements: ['Listado de trabajadores a asegurar con números de cédula.', 'Pago de la prima anual subsidiada.'],
            tag: 'AFILIADOS',
            color: 'bg-green-100 text-green-800',
            icon: 'medical_services'
        },
        {
            id: 'af-7',
            title: 'Servicio de asesoría jurídica',
            desc: 'Acompañamiento legal especializado para el sector rural.',
            example: 'Ejemplo: Asesoría en la legalización de títulos de propiedad o resolución de conflictos de linderos.',
            requirements: ['Solicitud escrita detallando el caso.', 'Documentos soporte (escrituras, contratos, etc.).', 'Estar al día con cuotas de afiliación.'],
            tag: 'AFILIADOS',
            color: 'bg-green-100 text-green-800',
            icon: 'gavel'
        }
      ]
    },
    {
      title: 'Beneficios para Aportantes al FNFP',
      titleColor: 'text-blue-700',
      items: [
        {
            id: 'fnfp-1',
            title: 'Programa de semilla certificada y nuevas variedades',
            desc: 'Mejora genética con potencial de reducir hasta 40% aplicaciones agrícolas.',
            example: 'Ejemplo: Acceso a semilla de variedad Diacol Capiro libre de virus a precio subsidiado.',
            requirements: ['Estar registrado como aportante al FNFP.', 'Disponer de lote apto para semilla.', 'Compromiso de manejo técnico.'],
            tag: 'APORTANTES',
            color: 'bg-blue-100 text-blue-800',
            icon: 'grass'
        },
        {
            id: 'fnfp-2',
            title: 'Transferencia de Tecnología',
            desc: 'Más de 38 profesionales técnicos brindan acompañamiento en campo.',
            example: 'Ejemplo: Visita de un agrónomo experto para la calibración precisa de equipos de fumigación.',
            requirements: ['Solicitud de visita técnica.', 'Ubicación del predio.', 'Presencia del agricultor durante la visita.'],
            tag: 'APORTANTES',
            color: 'bg-blue-100 text-blue-800',
            icon: 'agriculture'
        },
        {
            id: 'fnfp-3',
            title: 'Asistencia Técnica Virtual',
            desc: 'Extensión digital para zonas dispersas.',
            example: 'Ejemplo: Diagnóstico preliminar de plagas enviando fotos por WhatsApp al asistente técnico de zona.',
            requirements: ['Acceso a WhatsApp o App de Fedepapa.', 'Envío de fotos claras del problema.', 'Descripción de síntomas.'],
            tag: 'APORTANTES',
            color: 'bg-blue-100 text-blue-800',
            icon: 'phonelink_ring'
        },
        {
            id: 'fnfp-4',
            title: 'Servicio de análisis de suelos',
            desc: 'Optimiza fertilización y costos.',
            example: 'Ejemplo: Reporte detallado de pH y nutrientes con un plan de fertilización a medida para reducir gastos.',
            requirements: ['Toma de muestra de suelo según protocolo.', 'Pago del costo del análisis (tarifa especial).', 'Entrega en punto de acopio.'],
            tag: 'APORTANTES',
            color: 'bg-blue-100 text-blue-800',
            icon: 'landscape'
        },
        {
            id: 'fnfp-5',
            title: 'Programa de Asociatividad y Comercialización',
            desc: 'Desarrollo productivo, habilidades y acceso a mercados.',
            example: 'Ejemplo: Apoyo para constituir una asociación de productores y lograr acuerdos de venta directa a supermercados.',
            requirements: ['Grupo mínimo de 10 productores.', 'Voluntad de formalización.', 'Asistencia a reuniones de capacitación.'],
            tag: 'APORTANTES',
            color: 'bg-blue-100 text-blue-800',
            icon: 'groups'
        },
        {
            id: 'fnfp-6',
            title: 'Información para toma de decisiones',
            desc: 'Datos sectoriales sobre siembra, mercado y producción.',
            example: 'Ejemplo: Boletín semanal de precios mayoristas en Corabastos para decidir el mejor momento de cosecha.',
            requirements: ['Suscripción al boletín informativo (gratuita).', 'Correo electrónico o número de celular actualizado.'],
            tag: 'APORTANTES',
            color: 'bg-blue-100 text-blue-800',
            icon: 'analytics'
        },
        {
            id: 'fnfp-7',
            title: 'Escuelas de Campo – ECAs',
            desc: 'Formación práctica (virtual y presencial) para mejorar capacidades técnicas.',
            example: 'Ejemplo: Taller práctico en finca demostrativa sobre manejo integrado de la polilla guatemalteca.',
            requirements: ['Inscripción previa al ciclo de talleres.', 'Compromiso de asistencia.', 'Interés en aprender nuevas técnicas.'],
            tag: 'APORTANTES',
            color: 'bg-blue-100 text-blue-800',
            icon: 'school'
        },
        {
            id: 'fnfp-8',
            title: 'Defensa de la producción nacional',
            desc: 'Representación ante el Gobierno para proteger precios y mercado interno.',
            example: 'Ejemplo: Activación de medidas antidumping para frenar la importación masiva de papa congelada.',
            requirements: ['Reportar situaciones de mercado anómalas.', 'Participar en encuestas gremiales.', 'Apoyar iniciativas de la Federación.'],
            tag: 'APORTANTES',
            color: 'bg-blue-100 text-blue-800',
            icon: 'campaign'
        },
        {
            id: 'fnfp-9',
            title: 'Incentivos al consumo de papa',
            desc: 'Campañas y alianzas con restaurantes para estimular demanda.',
            example: 'Ejemplo: Festivales gastronómicos regionales promocionando platos a base de papa nativa.',
            requirements: ['Participar en eventos promocionales.', 'Disponer de producto de calidad para muestras.', 'Promover consumo local.'],
            tag: 'APORTANTES',
            color: 'bg-blue-100 text-blue-800',
            icon: 'restaurant'
        }
      ]
    },
     {
      title: 'Beneficios Transversales',
      titleColor: 'text-purple-700',
      items: [
        {
            id: 'both-1',
            title: 'Consecución de recursos para el agricultor',
            desc: 'Gestión de recursos según condición activa (Afiliado/Aportante).',
            example: 'Ejemplo: Gestión de proyectos ante el Ministerio de Agricultura para bancos de maquinaria compartida.',
            requirements: ['Ser parte de una asociación o cooperativa.', 'Cumplir requisitos de convocatorias públicas.', 'Documentación al día.'],
            tag: 'AMBOS',
            color: 'bg-purple-100 text-purple-800',
            icon: 'account_balance_wallet'
        },
        {
            id: 'both-2',
            title: 'Acceso al ecosistema institucional',
            desc: 'Participación y acceso general a la oferta institucional.',
            example: 'Ejemplo: Participación con voz y voto en las asambleas gremiales para definir el rumbo de la federación.',
            requirements: ['Ser afiliado hábil.', 'Estar al día con obligaciones estatutarias.', 'Interés en liderazgo gremial.'],
            tag: 'AMBOS',
            color: 'bg-purple-100 text-purple-800',
            icon: 'hub'
        }
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-primary text-white p-4 sticky top-0 z-20 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-2">
            <button onClick={() => navigate('/dashboard')}><span className="material-symbols-outlined text-3xl">arrow_back</span></button>
        </div>
        <h1 className="text-xl font-bold flex-1 text-center">Beneficios</h1>
        <div className="w-8">
            <button><span className="material-symbols-outlined text-3xl">search</span></button>
        </div>
      </header>

      <main className="p-4 flex flex-col gap-6 pb-24">
        {sections.map((section, idx) => (
            <section key={idx} className="flex flex-col gap-3">
                <h2 className={`text-lg font-bold uppercase border-b pb-2 ${section.titleColor} border-gray-200`}>{section.title}</h2>
                {section.items.map((item) => (
                    <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3 transition-all">
                        <div className="flex items-start gap-4">
                            {/* Unique Icon Box */}
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                                <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                            </div>
                            
                            <div>
                                <h3 className="text-base font-bold text-slate-800 mb-1 leading-snug">{item.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                        
                        {/* Expanded Content */}
                        {expandedId === item.id && (
                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 transition-all duration-300 mt-2">
                                <div className="mb-4">
                                    <p className="text-slate-700 italic text-sm mb-3 bg-white p-3 rounded border border-gray-100 shadow-sm">{item.example}</p>
                                    
                                    <h4 className="font-bold text-sm text-slate-800 mb-2 flex items-center gap-1">
                                        <span className="material-symbols-outlined text-primary text-base">list_alt</span>
                                        Requisitos para acceder:
                                    </h4>
                                    <ul className="space-y-2 mb-4">
                                        {item.requirements && item.requirements.map((req, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                                                <span className="material-symbols-outlined text-green-600 text-sm mt-0.5">check</span>
                                                {req}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <button 
                                    onClick={() => navigate('/benefit-detail', { state: { benefit: item } })}
                                    className="w-full bg-primary text-white font-bold py-3 rounded-lg text-sm hover:bg-blue-800 transition-colors shadow-sm flex items-center justify-center gap-2"
                                >
                                    Solicitar Beneficio <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </button>
                            </div>
                        )}

                        <div className="flex items-center justify-between mt-1 pt-2 border-t border-gray-50">
                            <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${item.color.replace('bg-', 'bg-opacity-50 bg-')}`}>
                                <span className="text-[10px] font-bold tracking-wide">{item.tag}</span>
                            </div>
                            <button 
                                onClick={() => toggleExpand(item.id)}
                                className="text-primary px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-1 hover:bg-blue-50 transition-colors"
                            >
                                {expandedId === item.id ? 'Ocultar' : 'Ver más'} 
                                <span className={`material-symbols-outlined text-sm transition-transform duration-300 ${expandedId === item.id ? 'rotate-180' : ''}`}>expand_more</span>
                            </button>
                        </div>
                    </div>
                ))}
            </section>
        ))}
      </main>
      
      {/* Floating Support Button */}
      <div className="fixed bottom-6 right-6 z-30">
        <button 
            onClick={() => navigate('/contact')}
            className="w-16 h-16 rounded-full bg-secondary text-white shadow-xl flex items-center justify-center hover:bg-blue-500 transition-colors"
        >
             <span className="material-symbols-outlined text-4xl">support_agent</span>
        </button>
      </div>
    </div>
  );
};

export default Benefits;