import { Component, HostListener, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

export interface ProjectItem {
  id: string;
  title: string;
  shortSubtitle: string;
  repoName: string;
  logoUrl: string;
  logoAlt: string;
  repoUrl: string;
  liveUrl?: string;
  capture?: { src: string; alt: string; width: number; height: number; note?: string };
  summary: string;
  stack: string[];
  highlights: string[];
}

export interface SkillItem {
  area: string;
  tools: string;
  usedIn: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  logoUrl: string;
  logoAlt: string;
  url: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class App {
  selectedProjectId: string | null = null;
  menuOpen = false;
  theme = document.documentElement.dataset['tema'] ?? 'sistema';

  readonly projects: ProjectItem[] = [
    {
      id: 'ecommerce',
      title: 'E-Commerce Supabase',
      shortSubtitle: 'Angular · Supabase · PostgreSQL',
      repoName: 'proyecto-e-commerce-2026',
      logoUrl: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/supabase.webp',
      logoAlt: 'Logo de Supabase',
      repoUrl: 'https://github.com/Adrian116-code/proyecto-e-commerce-2026',
      liveUrl: 'https://proyecto-e-commerce-2026.pages.dev/home',
      capture: {
        src: 'capturas/tienda.webp',
        alt: 'Catálogo de la tienda filtrado por comida, con lomo saltado y cebiche',
        width: 1366,
        height: 640
      },
      summary:
        'Tienda web desarrollada con Angular y Supabase para gestionar productos, usuarios, carrito de compras y pedidos.',
      stack: ['Angular', 'TypeScript', 'Supabase', 'PostgreSQL', 'SweetAlert2'],
      highlights: [
        'Registro e inicio de sesión con Supabase Auth.',
        'Catálogo conectado a PostgreSQL y carrito con cálculo de totales.',
        'Registro de pedidos con su detalle y alertas con SweetAlert2.'
      ]
    },
    {
      id: 'retrojump',
      title: 'RetroJump (Unity 2D)',
      shortSubtitle: 'Unity 6 · C# · Pixel Art',
      repoName: 'Retrojump',
      logoUrl: 'https://images.seeklogo.com/logo-png/27/2/unity-logo-png_seeklogo-274050.png',
      logoAlt: 'Logo de Unity',
      repoUrl: 'https://github.com/Adrian116-code/Retrojump',
      capture: {
        src: 'capturas/retrojump.webp',
        alt: 'Partida de RetroJump: el héroe apunta a un enemigo frente a unas colinas verdes',
        width: 1119,
        height: 495
      },
      summary:
        'Videojuego de plataformas 2D en pixel art de 8 bits creado en Unity y C#, con modo individual y cooperativo local en el mismo teclado.',
      stack: ['Unity 6', 'C#', 'Physics 2D', 'Pixel Art'],
      highlights: [
        'Controles separados para 2 jugadores en pantalla compartida (WASD/Flechas e IJKL).',
        'Colisiones poligonales ajustadas por sprite, disparo láser, enemigos y barra de vida.',
        'Desarrollado para Windows, sin necesidad de conexión a internet.'
      ]
    },
    {
      id: 'alcamen',
      title: 'Alcamen (Android)',
      shortSubtitle: 'Java · Android Studio · Room DB',
      repoName: 'Alcamen-Proyecto-Final',
      logoUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Android_Studio_Logo_%282023%29.svg/3840px-Android_Studio_Logo_%282023%29.svg.png',
      logoAlt: 'Logo de Android Studio',
      repoUrl: 'https://github.com/Adrian116-code/Alcamen-Proyecto-Final',
      capture: {
        src: 'capturas/alcamen.webp',
        alt: 'Tres pantallas de Alcamen: panel del administrador, gestión de productos y panel del jefe de almacén',
        width: 1364,
        height: 880,
        note: 'Pantallas dibujadas a partir de los layouts XML de la app, con datos de ejemplo.'
      },
      summary:
        'App móvil nativa en Java para controlar inventario, solicitudes, ingresos, salidas y despachos entre sedes de un almacén.',
      stack: ['Android Studio', 'Java', 'Room Database', 'XML'],
      highlights: [
        'Pantallas diferenciadas para Administrador, Jefe de Almacén y Operario.',
        'CRUD de productos, proveedores, sedes y usuarios.',
        'Base de datos local con Room (entidades y DAOs).'
      ]
    },
    {
      id: 'securefiles',
      title: 'SecureFiles (Python / Flask)',
      shortSubtitle: 'Python · Flask · AES-256-GCM',
      repoName: 'Proyecto-Ciberseguridad',
      logoUrl:
        'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/1280px-Python-logo-notext.svg.png',
      logoAlt: 'Logo de Python',
      repoUrl: 'https://github.com/Adrian116-code/Proyecto-Ciberseguridad',
      capture: {
        src: 'capturas/securefiles.webp',
        alt: 'Pantalla de SecureFiles para elegir un archivo y cifrarlo',
        width: 904,
        height: 661
      },
      summary:
        'Aplicación web en Python y Flask para proteger archivos con clave maestra y cifrado simétrico dentro de un laboratorio virtual en VirtualBox.',
      stack: ['Python 3', 'Flask', 'AES-256-GCM', 'VirtualBox'],
      highlights: [
        'Acceso con clave maestra guardada como hash PBKDF2-SHA256.',
        'Cifrado de archivos con AES-256-GCM, derivación Scrypt y límite de 25 MB.',
        'Laboratorio virtual con equipos Windows 10 y documentación técnica del proyecto.'
      ]
    },
    {
      id: 'portafolio',
      title: 'Portafolio Profesional Web',
      shortSubtitle: 'Angular 20 · TypeScript · CSS',
      repoName: 'Mi-Portafolio',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Angular_gradient_logo.png',
      logoAlt: 'Logo de Angular',
      repoUrl: 'https://github.com/Adrian116-code/Mi-Portafolio',
      liveUrl: 'https://adrian116-code.github.io/Mi-Portafolio/',
      capture: {
        src: 'capturas/portafolio-codigo.webp',
        alt: 'Código de este portafolio abierto en Visual Studio Code',
        width: 1562,
        height: 588
      },
      summary:
        'Mi sitio web personal hecho con Angular y TypeScript para reunir mis proyectos, certificados y datos de contacto en una sola página.',
      stack: ['Angular 20', 'TypeScript', 'HTML5', 'CSS3', 'Swiper'],
      highlights: [
        'Carruseles responsivos con Swiper para proyectos y certificados.',
        'Menú adaptado a móvil y navegación directa entre secciones.',
        'Publicado en GitHub Pages.'
      ]
    }
  ];

  readonly skills: SkillItem[] = [
    {
      area: 'Frontend',
      tools: 'Angular, TypeScript, JavaScript, HTML y CSS',
      usedIn: 'Tienda y este portafolio'
    },
    {
      area: 'Backend y datos',
      tools: 'Supabase, PostgreSQL y Flask',
      usedIn: 'Tienda y SecureFiles'
    },
    { area: 'Móvil', tools: 'Java, Android Studio y Room', usedIn: 'Alcamen' },
    { area: 'Videojuegos', tools: 'Unity y C#', usedIn: 'RetroJump' },
    {
      area: 'Publicación',
      tools: 'Git, GitHub Pages y Cloudflare Pages',
      usedIn: 'Tienda y este portafolio'
    },
    { area: 'También conozco', tools: 'MySQL, Firebase y diseño UI/UX', usedIn: '' }
  ];

  readonly certificates: CertificateItem[] = [
    {
      title: 'Introducción a Ciberseguridad',
      issuer: 'Cisco Networking Academy',
      date: 'nov 2026',
      logoUrl: 'https://logodownload.org/wp-content/uploads/2014/04/cisco-logo-0.png',
      logoAlt: 'Logo de Cisco',
      url: 'https://drive.google.com/file/d/12MIN9qeqxOA4PKaUelLpdGptauBbsMq8/view?usp=drive_link'
    },
    {
      title: 'JavaScript Essentials 1',
      issuer: 'Cisco Networking Academy',
      date: 'nov 2025',
      logoUrl: 'https://static.vecteezy.com/system/resources/thumbnails/027/127/463/small_2x/javascript-logo-javascript-icon-transparent-free-png.png',
      logoAlt: 'Logo de JavaScript',
      url: 'https://drive.google.com/file/d/1HV72jAgxTF_MWr-GOteSjOGec0GKdIJd/view?usp=drive_link'
    },
    {
      title: 'CCNA: Fundamentos de Conmutación, Enrutamiento y Redes Inalámbricas',
      issuer: 'Cisco Networking Academy',
      date: 'nov 2025',
      logoUrl: 'https://logodownload.org/wp-content/uploads/2014/04/cisco-logo-0.png',
      logoAlt: 'Logo de Cisco',
      url: 'https://drive.google.com/file/d/1TLfgJejZda09GBZCWKWAfxA4Zg11ns9g/view?usp=drive_link'
    },
    {
      title: 'JavaScript Essentials 2',
      issuer: 'Cisco Networking Academy',
      date: 'nov 2025',
      logoUrl: 'https://static.vecteezy.com/system/resources/thumbnails/027/127/463/small_2x/javascript-logo-javascript-icon-transparent-free-png.png',
      logoAlt: 'Logo de JavaScript',
      url: 'https://drive.google.com/file/d/1Z-CTPR2f8NklBzmt1GnRniuCcoLteUHm/view?usp=drive_link'
    },
    {
      title: 'CCNA: Introducción a las Redes',
      issuer: 'Cisco Networking Academy',
      date: 'jun 2025',
      logoUrl: 'https://logodownload.org/wp-content/uploads/2014/04/cisco-logo-0.png',
      logoAlt: 'Logo de Cisco',
      url: 'https://drive.google.com/file/d/1JPsTrUBt-pCPkmZ3kyb4C8xfYmWGt6LK/view?usp=drive_link'
    },
    {
      title: 'HTML Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'jun 2025',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/500px-HTML5_logo_and_wordmark.svg.png',
      logoAlt: 'Logo de HTML5',
      url: 'https://drive.google.com/file/d/1VlgCwPq1cwJDmkWBw_-9pfhpDclSwNzk/view?usp=drive_link'
    },
    {
      title: 'CSS Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'jun 2025',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/CSS3_logo_and_wordmark.svg/250px-CSS3_logo_and_wordmark.svg.png',
      logoAlt: 'Logo de CSS3',
      url: 'https://drive.google.com/file/d/1MZGGsc9Sb9gMC6zApOBppYNaeBtvGWML/view?usp=drive_link'
    },
    {
      title: 'Fundamentos de Linux',
      issuer: 'Cisco Networking Academy',
      date: 'jun 2025',
      logoUrl: 'https://images.vexels.com/media/users/3/140692/isolated/svg/72d1f12edf758d24f5b6db73bac4f297.svg',
      logoAlt: 'Logo de Linux',
      url: 'https://drive.google.com/file/d/1y9DltKE-pp6-JLNUsktV__2KbfFvu-XM/view?usp=drive_link'
    },
    {
      title: 'Inglés, programa avanzado',
      issuer: 'ICPNA',
      date: 'feb 2023',
      logoUrl: 'https://iepalfrednobel.edu.pe/wp-content/uploads/2022/11/logo-icpna.png',
      logoAlt: 'Logo de ICPNA',
      url: 'https://drive.google.com/file/d/1MH-VrN4y7uXoA3h_B467wz_cWYtIB7uZ/view?usp=drive_link'
    }
  ];

  get selectedProject(): ProjectItem | null {
    return this.projects.find((project) => project.id === this.selectedProjectId) ?? null;
  }

  setTheme(theme: string): void {
    this.theme = theme;

    if (theme === 'sistema') {
      delete document.documentElement.dataset['tema'];
    } else {
      document.documentElement.dataset['tema'] = theme;
    }

    try {
      localStorage.setItem('tema', theme);
    } catch {
      // Sin almacenamiento disponible, el tema dura solo esta visita.
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  selectProject(projectId: string, shouldScroll = true): void {
    this.selectedProjectId = projectId;

    if (shouldScroll) {
      setTimeout(() => {
        document.getElementById('project-readme')?.scrollIntoView({ block: 'start' });
      });
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen) {
      this.menuOpen = false;
    } else {
      this.closeProjectDetail();
    }
  }

  closeProjectDetail(): void {
    this.selectedProjectId = null;
  }
}
