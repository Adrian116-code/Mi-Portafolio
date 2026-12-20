import { Component, HostListener, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ProjectItem {
  id: string;
  title: string;
  shortSubtitle: string;
  repoName: string;
  logoUrl: string;
  logoAlt: string;
  repoUrl: string;
  liveUrl?: string;
  summary: string;
  stack: string[];
  highlights: string[];
}

export interface CertificateItem {
  title: string;
  logoUrl: string;
  logoAlt: string;
  url: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class App {
  menuAbierto = false;
  selectedProjectId: string | null = null;

  readonly projects: ProjectItem[] = [
    {
      id: 'portafolio',
      title: 'Portafolio Profesional Web',
      shortSubtitle: 'Angular 20 · TypeScript · Swiper',
      repoName: 'Mi-Portafolio',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Angular_gradient_logo.png',
      logoAlt: 'Logo de Angular',
      repoUrl: 'https://github.com/Adrian116-code/Mi-Portafolio',
      liveUrl: 'https://adrian116-code.github.io/Mi-Portafolio/',
      summary:
        'Mi sitio web personal hecho con Angular y TypeScript para reunir mis proyectos, certificados y datos de contacto en una sola página.',
      stack: ['Angular 20', 'TypeScript', 'HTML5', 'CSS3', 'Swiper'],
      highlights: [
        'Carruseles responsivos con Swiper para proyectos y certificados.',
        'Menú adaptado a móvil y navegación directa entre secciones.',
        'Publicado en GitHub Pages.'
      ]
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce Supabase',
      shortSubtitle: 'Angular · Supabase · Mercado Pago',
      repoName: 'proyecto-e-commerce-2026',
      logoUrl: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/supabase.webp',
      logoAlt: 'Logo de Supabase',
      repoUrl: 'https://github.com/Adrian116-code/proyecto-e-commerce-2026',
      liveUrl: 'https://proyecto-e-commerce-2026.pages.dev/home',
      summary:
        'Tienda web funcional desarrollada con Angular y Supabase para gestionar productos, usuarios y un carrito de compras con datos en tiempo real.',
      stack: ['Angular', 'TypeScript', 'Supabase', 'PostgreSQL', 'Mercado Pago'],
      highlights: [
        'Registro e inicio de sesión con Supabase Auth.',
        'Catálogo conectado a PostgreSQL y carrito con cálculo de totales.',
        'Integración con el SDK de Mercado Pago y alertas con SweetAlert2.'
      ]
    },
    {
      id: 'retrojump',
      title: 'RetroJump (Unity 2D)',
      shortSubtitle: 'Unity 2022.3 · C# · Pixel Art',
      repoName: 'Retrojump',
      logoUrl: 'https://images.seeklogo.com/logo-png/27/2/unity-logo-png_seeklogo-274050.png',
      logoAlt: 'Logo de Unity',
      repoUrl: 'https://github.com/Adrian116-code/Retrojump',
      summary:
        'Videojuego de plataformas 2D en pixel art de 8 bits creado en Unity y C#, con modo individual y cooperativo local en el mismo teclado.',
      stack: ['Unity 2022.3', 'C#', 'Physics 2D', 'Pixel Art'],
      highlights: [
        'Controles separados para 2 jugadores en pantalla compartida (WASD/Flechas e IJKL).',
        'Colisiones poligonales ajustadas por sprite, disparo láser, sistema de vida y jefes por nivel.',
        'Compilado para Windows, 100% offline a 60 FPS.'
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
      summary:
        'Aplicación web en Python y Flask para proteger archivos con clave maestra y cifrado simétrico dentro de un laboratorio virtual en VirtualBox.',
      stack: ['Python 3', 'Flask', 'AES-256-GCM', 'VirtualBox', 'Kali Linux'],
      highlights: [
        'Acceso con clave maestra guardada como hash PBKDF2-SHA256.',
        'Cifrado de archivos con AES-256-GCM, derivación Scrypt y límite de 25 MB.',
        'Pruebas de red entre máquinas Windows 10 (LAN) y Kali Linux (WAN).'
      ]
    }
  ];

  readonly certificates: CertificateItem[] = [
    {
      title: 'Certificado Linux',
      logoUrl: 'https://images.vexels.com/media/users/3/140692/isolated/svg/72d1f12edf758d24f5b6db73bac4f297.svg',
      logoAlt: 'Logo de Linux',
      url: 'https://drive.google.com/file/d/1y9DltKE-pp6-JLNUsktV__2KbfFvu-XM/view?usp=drive_link'
    },
    {
      title: 'Certificado HTML',
      logoUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/500px-HTML5_logo_and_wordmark.svg.png',
      logoAlt: 'Logo de HTML5',
      url: 'https://drive.google.com/file/d/1VlgCwPq1cwJDmkWBw_-9pfhpDclSwNzk/view?usp=drive_link'
    },
    {
      title: 'Certificado CSS',
      logoUrl:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/CSS3_logo_and_wordmark.svg/250px-CSS3_logo_and_wordmark.svg.png',
      logoAlt: 'Logo de CSS3',
      url: 'https://drive.google.com/file/d/1MZGGsc9Sb9gMC6zApOBppYNaeBtvGWML/view?usp=drive_link'
    },
    {
      title: 'Certificado JavaScript Essentials 01',
      logoUrl:
        'https://static.vecteezy.com/system/resources/thumbnails/027/127/463/small_2x/javascript-logo-javascript-icon-transparent-free-png.png',
      logoAlt: 'Logo de JavaScript',
      url: 'https://drive.google.com/file/d/1HV72jAgxTF_MWr-GOteSjOGec0GKdIJd/view?usp=drive_link'
    },
    {
      title: 'Certificado JavaScript Essentials 02',
      logoUrl:
        'https://static.vecteezy.com/system/resources/thumbnails/027/127/463/small_2x/javascript-logo-javascript-icon-transparent-free-png.png',
      logoAlt: 'Logo de JavaScript',
      url: 'https://drive.google.com/file/d/1Z-CTPR2f8NklBzmt1GnRniuCcoLteUHm/view?usp=drive_link'
    },
    {
      title: 'Certificado CCNA 01',
      logoUrl: 'https://logodownload.org/wp-content/uploads/2014/04/cisco-logo-0.png',
      logoAlt: 'Logo de Cisco',
      url: 'https://drive.google.com/file/d/1JPsTrUBt-pCPkmZ3kyb4C8xfYmWGt6LK/view?usp=drive_link'
    },
    {
      title: 'Certificado CCNA 02',
      logoUrl: 'https://logodownload.org/wp-content/uploads/2014/04/cisco-logo-0.png',
      logoAlt: 'Logo de Cisco',
      url: 'https://drive.google.com/file/d/1TLfgJejZda09GBZCWKWAfxA4Zg11ns9g/view?usp=drive_link'
    },
    {
      title: 'Certificado Introducción a Ciberseguridad',
      logoUrl: 'https://logodownload.org/wp-content/uploads/2014/04/cisco-logo-0.png',
      logoAlt: 'Logo de Cisco',
      url: 'https://drive.google.com/file/d/12MIN9qeqxOA4PKaUelLpdGptauBbsMq8/view?usp=drive_link'
    },
    {
      title: 'Certificado ICPNA',
      logoUrl: 'https://iepalfrednobel.edu.pe/wp-content/uploads/2022/11/logo-icpna.png',
      logoAlt: 'Logo de ICPNA',
      url: 'https://drive.google.com/file/d/1MH-VrN4y7uXoA3h_B467wz_cWYtIB7uZ/view?usp=drive_link'
    }
  ];

  get selectedProject(): ProjectItem | null {
    if (!this.selectedProjectId) {
      return null;
    }
    return this.projects.find((project) => project.id === this.selectedProjectId) ?? null;
  }

  toggleMenu(): void {
    this.menuAbierto = !this.menuAbierto;
  }

  closeMenu(): void {
    this.menuAbierto = false;
  }

  selectProject(projectId: string, shouldScroll = true): void {
    this.selectedProjectId = projectId;

    if (shouldScroll) {
      setTimeout(() => {
        const panel = document.getElementById('project-readme');
        panel?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }

  closeProjectDetail(): void {
    this.selectedProjectId = null;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.menuAbierto) {
      this.closeMenu();
    } else if (this.selectedProjectId) {
      this.closeProjectDetail();
    }
  }
}
