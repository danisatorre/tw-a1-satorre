export interface Enlace {
  id: string;
  titulo: string;
  url: string;
  icono: string;
}

export interface Red {
  nombre: string;
  url: string;
  icono: string;
}

export const PERFIL = {
  nombre: 'Dani Satorre',
  usuario: '@danisatorre',
  bio: 'Estudiante de 2º DAW Semipresencial en Ontinyent (Valencia) en IES Estacio Ontinyent.',
  foto: 'img/avatar.svg',
};

export const ENLACES: Enlace[] = [
  { id: 'portfolio', titulo: 'Mi portfolio', url: 'https://dsatorre.es', icono: '💼' },
  { id: 'github', titulo: 'Proyectos en GitHub', url: 'https://github.com/danisatorre', icono: '🐙' },
  { id: 'contacto', titulo: 'Escríbeme un correo', url: 'mailto:danisatorrecucart@gmail.com', icono: '📬' },
];

export const REDES: Red[] = [
  {
    nombre: 'Instagram',
    url: 'https://instagram.com',
    icono: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.5-9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Z',
  },
  {
    nombre: 'GitHub',
    url: 'https://github.com/danisatorre',
    icono: 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z',
  },
  {
    nombre: 'LinkedIn',
    url: 'https://linkedin.com',
    icono: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z',
  },
  {
    nombre: 'YouTube',
    url: 'https://youtube.com',
    icono: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9L15.5 12l-5.8 3.1Z',
  },
];

export const DESTACADO = {
  etiqueta: 'Último proyecto',
  titulo: 'Salonbook',
  descripcion: 'Web para reservar citas en una peluquería, con panel de administración para gestionar clientes y citas.',
  imagen: 'img/proyecto.svg',
  codigo: 'https://github.com/danisatorre/salonbook',
  demo: 'https://salonbook.dsatorre.es',
};