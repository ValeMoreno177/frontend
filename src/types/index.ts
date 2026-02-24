export interface Material {
  id: string;
  nombre: string;
  puntosPorKg: number;
  puntosPorHora: number;
}

export interface Deposito {
  id: string;
  fecha: string;
  material: string;
  peso: number;
  puntos: number;
  estado: 'Validado' | 'Pendiente' | 'Rechazado';
}

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: 'Administrador' | 'Editor' | 'Usuario';
  estado: 'Activo' | 'Inactivo' | 'Pendiente';
  ultimaConexion: string;
}