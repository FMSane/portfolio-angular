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
    { id: 'python', name: 'Python', icon: '/icons/python.svg' },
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
        es: 'Arquitectura Fullstack, Cloud & Fulfillment Digital',
        en: 'Fullstack, Cloud & Digital Fulfillment Architecture',
      },
      title: {
        es: 'ThinWhitePlanner — E-Commerce de Productos Digitales',
        en: 'ThinWhitePlanner — Digital-First E-Commerce Platform',
      },
      shortDescription: {
        es: 'Plataforma e-commerce en producción diseñada para productos digitales. Incorpora un motor asíncrono de fulfillment en Go y Python que genera, firma criptográficamente y entrega copias únicas trazables por cada orden.',
        en: 'Production e-commerce platform engineered for digital products. Features an asynchronous Go and Python fulfillment engine that generates, cryptographically signs, and delivers uniquely traceable copies per order.',
      },
      fullDescription: {
        es: 'ThinWhitePlanner es una plataforma de comercio electrónico construida de extremo a extremo y orientada principalmente a la comercialización y entrega automatizada de planners, calendarios y plantillas digitales descargables (con soporte híbrido para productos físicos).\n\nSu principal diferencial técnico reside en el pipeline de fulfillment digital: en lugar de compartir enlaces estáticos a un archivo maestro, cada compra dispara un proceso en segundo plano que fabrica una copia individualizada para el comprador. Un worker híbrido (orquestado en Go junto con un motor de procesamiento en Python) toma la plantilla original desde almacenamiento privado, inyecta metadatos del pedido, marcas de agua visibles/invisibles y una firma criptográfica única por transacción, y deposita el documento resultante en un bucket aislado para su envío automatizado por correo.\n\nEl backend está estructurado sobre una arquitectura orientada a eventos en AWS (API Gateway, Lambdas en Go, SNS/SQS y EventBridge) con patrón Transactional Outbox sobre PostgreSQL y catálogo documental en MongoDB. La integración con Mercado Pago procesa webhooks de forma asíncrona e idempotente, garantizando que cada pago aprobado o descarga gratuita se liquide y entregue exactamente una vez sin bloquear la experiencia de compra.',
        en: 'ThinWhitePlanner is an end-to-end e-commerce platform built primarily around the automated sale and delivery of downloadable digital planners, calendars, and templates (with hybrid support for physical items).\n\nIts core engineering differentiator lies in the digital fulfillment pipeline: rather than exposing static links to a master file, every purchase triggers a background workflow that manufactures an individualized copy for the buyer. A hybrid worker (orchestrated in Go alongside a Python document-processing engine) retrieves the master template from private object storage, embeds order-specific metadata, visible/invisible watermarks, and a unique per-transaction cryptographic signature, and stores the resulting artifact in an isolated bucket for automated email delivery.\n\nThe backend runs on an event-driven serverless architecture on AWS (API Gateway, Go Lambdas, SNS/SQS, and EventBridge) implementing the Transactional Outbox pattern on PostgreSQL alongside a MongoDB catalog store. Checkout integrates Mercado Pago with asynchronous, idempotent webhook handling, ensuring every approved payment or free digital order is fulfilled once without adding latency to the storefront.',
      },
      images: ['ThinWhitePlanner/1.png'],
      // Opcional: agregá tu diagrama exportado en public/ThinWhitePlanner/architecture.webp
      // architectureDiagram: 'ThinWhitePlanner/architecture.webp',
      techStack: ['angular', 'go', 'python', 'aws', 'rabbitmq', 'postgresql', 'docker', 'tailwind-css'],
      liveUrl: 'https://thinwhiteplanner.com',
      highlights: [
        {
          icon: 'verified_user',
          title: {
            es: 'Copias Únicas con Firma Forense y Trazabilidad',
            en: 'Unique Copies with Forensic Signing & Traceability',
          },
          description: {
            es: 'Cada compra genera un PDF individualizado con huella digital del comprador, identificador de orden y firma criptográfica (HMAC/metadatos), desincentivando la redistribución sin alterar la calidad visual.',
            en: 'Every order produces an individualized PDF embedded with buyer fingerprinting, order ID, and a cryptographic signature (HMAC/metadata), deterring unauthorized sharing without degrading visual quality.',
          },
        },
        {
          icon: 'precision_manufacturing',
          title: {
            es: 'Motor de Fulfillment Híbrido (Go + Python en Docker)',
            en: 'Hybrid Fulfillment Engine (Dockerized Go + Python)',
          },
          description: {
            es: 'Worker serverless empaquetado en contenedor que combina la concurrencia de Go con librerías de manipulación y cifrado de PDFs en Python para procesar entregables aislados en almacenamiento temporal.',
            en: 'Containerized serverless worker pairing Go concurrency with Python PDF manipulation and cryptography libraries to process deliverables inside isolated storage.',
          },
        },
        {
          icon: 'hub',
          title: {
            es: 'Arquitectura Event-Driven y Patrón Outbox',
            en: 'Event-Driven Architecture & Outbox Pattern',
          },
          description: {
            es: 'Desacoplamiento entre el checkout y la generación de archivos mediante eventos persistidos en Outbox y distribuidos por SNS/SQS, asegurando tolerancia a fallos y reintentos controlados.',
            en: 'Checkout and file generation are decoupled via Outbox-persisted events routed through SNS/SQS, providing fault tolerance and controlled retries.',
          },
        },
        {
          icon: 'payments',
          title: {
            es: 'Checkout Idempotente y Entrega Automatizada',
            en: 'Idempotent Checkout & Automated Delivery',
          },
          description: {
            es: 'Procesamiento asíncrono de webhooks de Mercado Pago y aprobación instantánea de productos digitales gratuitos, encadenando el firmado del archivo con la notificación transaccional.',
            en: 'Asynchronous Mercado Pago webhook verification and instant fulfillment for free digital items, chaining document signing directly with transactional email dispatch.',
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
      images: ['mutantes.png'],
      techStack: ['java', 'angular', 'docker', 'tailwind-css'],
      liveUrl: 'https://mutantes-front.vercel.app',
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