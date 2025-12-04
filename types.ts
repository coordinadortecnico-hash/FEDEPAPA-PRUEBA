export interface Benefit {
  id: string;
  title: string;
  description: string;
  type: 'Afiliados' | 'Aportantes FNFP' | 'Ambos' | 'Registrados';
  color: string;
  icon: string;
}

export interface MenuItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  path: string;
}

export interface RequestItem {
  id: string;
  title: string;
  status: 'En proceso' | 'Pendiente' | 'Finalizado';
}
