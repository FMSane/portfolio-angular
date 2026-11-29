// src/app/services/projects.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { Project, Tech } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectsService {

  technologies = signal<Tech[]>([
    { id: 'angular', name: 'Angular', icon: '/icons/angular.svg' },
    { id: 'go', name: 'Go', icon: '/icons/go.svg' },
    { id: 'aws', name: 'AWS', icon: '/icons/aws.svg' },
    { id: 'rabbitmq', name: 'RabbitMQ', icon: '/icons/rabbitmq.svg' },
    { id: 'postgresql', name: 'PostgreSQL', icon: '/icons/postgresql.svg' },
    { id: 'docker', name: 'Docker', icon: '/icons/docker.svg' },
    { id: 'tailwind-css', name: 'Tailwind', icon: '/icons/tailwind-css.svg' },
    { id: 'java', name: 'Java', icon: '/icons/java.svg' },
  ]);

  private projectsData: Project[] = [
    {
      id: 'thin-white-planner',
      featured: true,
      status: 'production',
      isPrivateRepo: true,
      year: '2026',
      role: {
        es: 'Arquitectura Fullstack & Cloud',
        en: 'Fullstack & Cloud Architecture',
      },
      title: {
        es: 'ThinWhitePlanner — E-Commerce',
        en: 'ThinWhitePlanner — E-Commerce',
      },
      shortDescription: {
        es: 'Plataforma e-commerce en producción para productos físicos y digitales. Arquitectura distribuida con microservicios en Go, mensajería con RabbitMQ, pasarela Mercado Pago e infraestructura cloud en AWS.',
        en: 'Production e-commerce platform for physical and digital planners. Built on distributed Go microservices, RabbitMQ event-driven messaging, Mercado Pago checkout, and AWS cloud infrastructure.',
      },
      fullDescription: {
        es: 'ThinWhitePlanner es una plataforma de comercio electrónico diseñada y desplegada de extremo a extremo para la venta de agendas, planners académicos y productos digitales descargables.\n\nEl backend está estructurado sobre microservicios desacoplados desarrollados en Go que se comunican de forma asíncrona mediante RabbitMQ. Esta separación permite aislar el catálogo, la gestión de órdenes, el procesamiento de pagos y la generación de entregables digitales sin bloquear la experiencia de compra del usuario.\n\nPara los cobros se integró Mercado Pago junto con procesamiento asíncrono de webhooks e idempotencia, garantizando que cada notificación de pago sea validada y procesada una única vez ante reintentos o picos de tráfico. La infraestructura corre contenedorizada con Docker sobre AWS (EC2, RDS, S3 y Lambda), incorporando entrega segura y trazabilidad sobre los archivos digitales adquiridos.',
        en: 'ThinWhitePlanner is an end-to-end e-commerce platform designed and deployed in production for selling physical planners, academic organizers, and downloadable digital stationery.\n\nThe backend is built on decoupled Go microservices communicating asynchronously through RabbitMQ. This event-driven design isolates catalog browsing, order management, payment processing, and digital asset fulfillment so high-latency tasks never block the storefront experience.\n\nCheckout integrates Mercado Pago with asynchronous, idempotent webhook processing, ensuring every payment event is verified and fulfilled exactly once even under network retries or traffic spikes. The platform runs containerized with Docker on AWS (EC2, RDS, S3, and Lambda), featuring secure delivery and traceability for purchased digital products.',
      },
      images: ['ThinWhitePlanner/1.png'],
      // Cuando exportes el diagrama de arquitectura, guardalo en public/ThinWhitePlanner/ y descomentá esta línea:
      // architectureDiagram: 'ThinWhitePlanner/architecture.svg',
      techStack: ['angular', 'go', 'aws', 'rabbitmq', 'postgresql', 'docker', 'tailwind-css'],
      liveUrl: 'https://thinwhiteplanner.com',
      highlights: [
        {
          icon: 'hub',
          title: {
            es: 'Microservicios y Eventos con Go + RabbitMQ',
            en: 'Event-Driven Microservices (Go + RabbitMQ)',
          },
          description: {
            es: 'Desacoplamiento entre la gestión de órdenes, el procesamiento de pagos y la entrega digital mediante colas de mensajes con reintentos controlados y tolerancia a fallos.',
            en: 'Decoupled order management, payment confirmation, and digital fulfillment through message queues with controlled retries and fault tolerance.',
          },
        },
        {
          icon: 'payments',
          title: {
            es: 'Checkout y Webhooks Idempotentes',
            en: 'Checkout & Idempotent Webhooks',
          },
          description: {
            es: 'Integración con Mercado Pago verificando firmas y estados de transacción de forma asíncrona para evitar duplicación de órdenes o cobros inconsistentes.',
            en: 'Mercado Pago integration verifying signatures and payment states asynchronously to prevent duplicate orders or inconsistent billing states.',
          },
        },
        {
          icon: 'verified_user',
          title: {
            es: 'Protección y Entrega de Activos Digitales',
            en: 'Digital Asset Protection & Delivery',
          },
          description: {
            es: 'Procesamiento dinámico en segundo plano para personalizar y resguardar los archivos PDF descargables antes de habilitar el acceso temporal desde almacenamiento seguro.',
            en: 'Background processing pipeline to personalize and protect downloadable PDF files before granting time-limited access from secure object storage.',
          },
        },
        {
          icon: 'cloud_done',
          title: {
            es: 'Infraestructura Cloud Resiliente en AWS',
            en: 'Resilient Cloud Infrastructure on AWS',
          },
          description: {
            es: 'Despliegue contenedorizado sobre EC2, persistencia relacional en RDS, almacenamiento de activos en S3 y ejecución serverless con Lambda para tareas asíncronas.',
            en: 'Containerized deployment on EC2, relational persistence on RDS, asset storage in S3, and serverless execution with Lambda for background tasks.',
          },
        },
      ],
    },
    {
      id: 'mutant-detector',
      status: 'completed',
      year: '2025',
      role: {
        es: 'Arquitectura Backend API & Visualizador Frontend',
        en: 'Backend API Architecture & Frontend Visualizer',
      },
      title: {
        es: 'Detector de Mutantes — API REST & Visualizador de ADN',
        en: 'Mutant Detector — REST API & DNA Visualizer',
      },
      shortDescription: {
        es: 'API REST en Java y Spring Boot que analiza matrices cuadradas de ADN para detectar secuencias mutantes mediante recorrido multidireccional, acompañada de un visualizador interactivo en Angular 19 para construir muestras y consultar métricas en tiempo real.',
        en: 'REST API built with Java and Spring Boot that inspects square DNA matrices to detect mutant sequences via multi-directional traversal, paired with an interactive Angular 19 visualizer to build samples and monitor real-time metrics.',
      },
      fullDescription: {
        es: 'Sistema cliente-servidor basado en el desafío de ingeniería para la detección de ADN mutante. El núcleo del proyecto reside en una API REST desarrollada en Java 17 y Spring Boot —empaquetada con Gradle y Docker, y desplegada en Render— que recibe matrices cuadradas (NxN) de bases nitrogenadas (A, C, G, T) y determina si existen más de una secuencia de cuatro caracteres iguales consecutivos en dirección horizontal, vertical u oblicua.\n\nCada secuencia verificada se persiste en base de datos evitando duplicados, lo que permite consultar métricas consolidadas a través del endpoint /stats y calcular dinámicamente el ratio entre muestras mutantes y humanas. La arquitectura está preparada para escalar lecturas recurrentes mediante caché en memoria (Redis).\n\nComo interfaz de prueba y demostración, incorpora un cliente web en Angular 19 con Server-Side Rendering (SSR) que ofrece un editor visual celda por celda, sincronización bidireccional con JSON y texto plano, modo de simulación local y detección automática del idioma del navegador.',
        en: 'Client-server system based on the mutant DNA detection engineering challenge. The core of the project is a REST API built with Java 17 and Spring Boot—packaged with Gradle and Docker, and deployed on Render—that inspects square (NxN) matrices of nitrogenous bases (A, C, G, T) to determine whether more than one sequence of four consecutive identical characters appears horizontally, vertically, or diagonally.\n\nEach verified sequence is persisted in the database without duplicates, enabling aggregated metrics queries through the /stats endpoint to dynamically compute the mutant-to-human ratio. The architecture is designed to scale frequent reads using an in-memory cache layer (Redis).\n\nFor interactive testing and demonstration, it pairs the API with an Angular 19 Server-Side Rendering (SSR) web client featuring a cell-by-cell visual grid painter, bidirectional JSON/plain-text synchronization, a client-side simulation mode, and automatic browser language detection.',
      },
      images: ['mutantes.png'], // Si la guardaste dentro de una subcarpeta (ej. public/Mutantes/), cambiá a 'Mutantes/mutantes.png'
      techStack: ['java', 'angular', 'docker', 'tailwind-css'],
      liveUrl: 'https://mutantes-front.vercel.app', // Verificar que coincida con la URL asignada por Vercel
      repoUrl: 'https://github.com/FMSane/Parcial-BackEnd-API-Mutantes---Fernanda-Mu-oz---3k9',
      highlights: [
        {
          icon: 'grid_on',
          title: {
            es: 'Detección Matricial Multidireccional',
            en: 'Multi-Directional Matrix Traversal',
          },
          description: {
            es: 'Recorrido de filas, columnas y ambas diagonales sobre matrices NxN con corte temprano apenas se confirman más de una secuencia consecutiva de cuatro bases.',
            en: 'Traversal across rows, columns, and both diagonals on NxN matrices with early exit as soon as more than one four-base consecutive sequence is confirmed.',
          },
        },
        {
          icon: 'verified_user',
          title: {
            es: 'Validación Estricta y Contrato REST',
            en: 'Strict Validation & REST Contract',
          },
          description: {
            es: 'Validadores personalizados en Spring Boot para verificar dimensiones cuadradas y bases permitidas (A, C, G, T), respondiendo con semántica HTTP diferenciada (200 OK para mutantes y 403 Forbidden para humanos o payloads inválidos).',
            en: 'Custom Spring Boot validators enforcing square dimensions and allowed nitrogenous bases (A, C, G, T), returning distinct HTTP semantics (200 OK for mutants and 403 Forbidden for humans or malformed payloads).',
          },
        },
        {
          icon: 'analytics',
          title: {
            es: 'Persistencia sin Duplicados y Métricas (/stats)',
            en: 'Deduplicated Persistence & Metrics (/stats)',
          },
          description: {
            es: 'Almacenamiento de los análisis realizados para evitar reprocesamientos redundantes y cálculo en tiempo real del ratio mutantes/humanos con manejo seguro de división por cero.',
            en: 'Storage of analyzed DNA records to prevent redundant checks and real-time computation of the mutant-to-human ratio with safe zero-division handling.',
          },
        },
        {
          icon: 'tune',
          title: {
            es: 'Visualizador Interactivo Angular 19 SSR',
            en: 'Interactive Angular 19 SSR Visualizer',
          },
          description: {
            es: 'Cliente web con edición visual por arrastre, sincronización instantánea con JSON, modo simulación offline ante arranques en frío y soporte bilingüe (EN/ES) con SSR.',
            en: 'Web client featuring click-and-drag grid painting, live JSON synchronization, an offline simulation fallback during cold starts, and bilingual (EN/ES) SSR support.',
          },
        },
      ],
    },
    {
      id: 'portfolio-v2',
      title: { es: 'Portfolio Personal', en: 'Personal Portfolio' },
      shortDescription: {
        es: 'Mi portafolio personal hecho con Angular 19, SSR y soporte bilingüe.',
        en: 'My personal portfolio built with Angular 19, SSR, and bilingual support.',
      },
      fullDescription: {
        es: 'Aplicación web desarrollada con Angular 19, Server-Side Rendering (SSR), Signals y Tailwind CSS v4, con detección automática de idioma y tema del sistema operativo.',
        en: 'Web application built with Angular 19, Server-Side Rendering (SSR), Signals, and Tailwind CSS v4, featuring automatic OS theme and language detection.',
      },
      images: ['82QD00DHUS-16gb-1.webp'],
      techStack: ['angular', 'tailwind-css'],
      liveUrl: 'https://tu-portfolio.com',
      repoUrl: 'https://github.com/tu/repo',
      status: 'completed',
    },
  ];

  projects = signal<Project[]>(this.projectsData);
  activeFilters = signal<string[]>([]);

  filteredProjects = computed(() => {
    const active = this.activeFilters();
    const all = this.projects();
    if (active.length === 0) return all;
    return all.filter(p => active.every(techId => p.techStack.includes(techId)));
  });

  toggleFilter(techId: string) {
    this.activeFilters.update(filters => {
      if (filters.includes(techId)) return filters.filter(id => id !== techId);
      return [...filters, techId];
    });
  }

  getProjectById(id: string) {
    return this.projectsData.find(p => p.id === id);
  }

  getTechName(techId: string): string {
    return this.technologies().find(t => t.id === techId)?.name ?? techId;
  }
}