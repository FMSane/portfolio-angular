// src/app/services/projects.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { Project, Tech } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectsService {

  technologies = signal<Tech[]>([
    { id: 'angular', name: 'Angular', icon: '/icons/angular.svg' },
    { id: 'go', name: 'Go', icon: '/icons/go.svg' },
    { id: 'python', name: 'Python', icon: '/icons/python.svg' },
    { id: 'aws', name: 'AWS', icon: '/icons/aws.svg' },
    { id: 'postgresql', name: 'PostgreSQL', icon: '/icons/postgresql.svg' },
    { id: 'redis', name: 'Redis', icon: '/icons/redis.svg' },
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
        es: 'ThinWhitePlanner es una plataforma de comercio electrónico construida de extremo a extremo y orientada principalmente a la comercialización y entrega automatizada de planners, calendarios y plantillas digitales descargables (con soporte híbrido para productos físicos).\n\nSu principal diferencial técnico reside en el pipeline de fulfillment digital: en lugar de compartir enlaces estáticos a un archivo maestro, cada compra dispara un proceso en segundo plano que fabrica una copia individualizada para el comprador. Un worker híbrido (orquestado en Go junto con un motor de procesamiento en Python) toma la plantilla original desde un bucket privado de S3, inyecta metadatos del pedido, marcas de agua visibles/invisibles y una firma criptográfica HMAC única por transacción, y deposita el documento resultante en un bucket aislado para su envío automatizado.\n\nEl backend está estructurado sobre una arquitectura serverless orientada a eventos en AWS (API Gateway, Lambdas en Go, EventBridge Scheduler, SNS y SQS) con patrón Transactional Outbox sobre PostgreSQL serverless (Neon) y caché en Redis. La integración con Mercado Pago procesa webhooks de forma asíncrona e idempotente, garantizando que cada pago aprobado o descarga gratuita se liquide y entregue exactamente una vez sin bloquear la experiencia de compra.',
        en: 'ThinWhitePlanner is an end-to-end e-commerce platform built primarily around the automated sale and delivery of downloadable digital planners, calendars, and templates (with hybrid support for physical items).\n\nIts core engineering differentiator lies in the digital fulfillment pipeline: rather than exposing static links to a master file, every purchase triggers a background workflow that manufactures an individualized copy for the buyer. A hybrid worker (orchestrated in Go alongside a Python document-processing engine) retrieves the master template from a private S3 bucket, embeds order-specific metadata, visible/invisible watermarks, and a unique per-transaction HMAC cryptographic signature, and stores the resulting artifact in an isolated bucket for automated delivery.\n\nThe backend runs on an event-driven serverless architecture on AWS (API Gateway, Go Lambdas, EventBridge Scheduler, SNS, and SQS) implementing the Transactional Outbox pattern on serverless PostgreSQL (Neon) paired with a Redis cache layer. Checkout integrates Mercado Pago with asynchronous, idempotent webhook handling, ensuring every approved payment or free digital order is fulfilled once without adding latency to the storefront.',
      },
      images: ['ThinWhitePlanner/1.webp'],
      architectureDiagram: 'ThinWhitePlanner/architecture.webp',
      techStack: ['angular', 'go', 'python', 'aws', 'postgresql', 'redis', 'docker', 'tailwind-css'],
      liveUrl: 'https://thinwhiteplanner.com',
      highlights: [
        {
          icon: 'verified_user',
          title: {
            es: 'Copias Únicas con Firma Forense y Trazabilidad',
            en: 'Unique Copies with Forensic Signing & Traceability',
          },
          description: {
            es: 'Cada compra genera un PDF individualizado con huella digital del comprador, identificador de orden y firma criptográfica HMAC, desincentivando la redistribución sin alterar la calidad visual.',
            en: 'Every order produces an individualized PDF embedded with buyer fingerprinting, order ID, and an HMAC cryptographic signature, deterring unauthorized sharing without degrading visual quality.',
          },
        },
        {
          icon: 'precision_manufacturing',
          title: {
            es: 'Motor de Fulfillment Híbrido (Go + Python en Docker)',
            en: 'Hybrid Fulfillment Engine (Dockerized Go + Python)',
          },
          description: {
            es: 'Worker serverless empaquetado en contenedor que combina la concurrencia de Go con librerías de manipulación y cifrado de PDFs en Python (pypdf, cryptography) en almacenamiento efímero aislado.',
            en: 'Containerized serverless worker pairing Go concurrency with Python PDF manipulation and cryptography libraries (pypdf, cryptography) inside isolated ephemeral storage.',
          },
        },
        {
          icon: 'hub',
          title: {
            es: 'Arquitectura Event-Driven y Patrón Outbox',
            en: 'Event-Driven Architecture & Outbox Pattern',
          },
          description: {
            es: 'Desacoplamiento entre el checkout y la generación de archivos mediante eventos persistidos en outbox_events, disparados por EventBridge Scheduler y distribuidos por AWS SNS/SQS.',
            en: 'Checkout and file generation are decoupled via outbox_events persistence, polled by EventBridge Scheduler and routed through AWS SNS/SQS.',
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
      businessFlows: [
        {
          icon: 'sync_lock',
          title: {
            es: 'A. Procesamiento de Pagos y Webhooks Idempotentes',
            en: 'A. Payment Processing & Idempotent Webhooks',
          },
          summary: {
            es: 'Evita órdenes duplicadas o dobles entregas ante reintentos de red o demoras en las notificaciones asíncronas de Mercado Pago.',
            en: 'Prevents duplicate orders or double deliveries when Mercado Pago retries asynchronous payment notifications.',
          },
          steps: {
            es: [
              'Creación de orden y checkout: El Order Service (Go en AWS Lambda) registra la orden en estado PENDING en PostgreSQL (Neon) y crea la preferencia de pago en Mercado Pago asociada al ID interno (los productos gratuitos pasan directo a aprobación interna).',
              'Recepción y validación del webhook: El endpoint verifica la autenticidad de la notificación y consulta el estado real del pago directamente contra la API de Mercado Pago para evitar spoofing.',
              'Garantía de idempotencia: Antes de marcar la orden como PAID, verifica transaccionalmente el ID único de transacción de la pasarela como clave de idempotencia; si ya fue procesado, responde 200 OK sin repetir efectos secundarios.',
              'Registro atómico del evento: Dentro de la misma transacción en que la orden pasa a PAID, inserta el evento order.paid en la tabla outbox_events, asegurando que ningún pago confirmado quede sin orden de entrega.',
            ],
            en: [
              'Order creation & checkout: The Order Service (Go on AWS Lambda) persists the order as PENDING in PostgreSQL (Neon) and creates the Mercado Pago preference bound to the internal order ID (free digital products bypass the gateway straight to internal approval).',
              'Webhook reception & verification: The webhook handler validates notification authenticity and queries the payment status directly against Mercado Pago’s API to prevent spoofing.',
              'Idempotency enforcement: Before transitioning the order to PAID, it transactionally checks the gateway’s unique transaction ID as an idempotency key; duplicate events return 200 OK immediately with zero side effects.',
              'Atomic event recording: Within the exact same database transaction that marks the order PAID, it inserts an order.paid record into outbox_events so no confirmed payment ever lacks a fulfillment job.',
            ],
          },
        },
        {
          icon: 'enhanced_encryption',
          title: {
            es: 'B. Generación, Protección y Entrega de Activos Digitales',
            en: 'B. Digital Asset Generation, Protection & Delivery',
          },
          summary: {
            es: 'Reemplaza los enlaces estáticos compartibles por archivos individuales sellados criptográficamente en tiempo de compra.',
            en: 'Replaces shareable static links with individualized, cryptographically sealed files generated per purchase.',
          },
          steps: {
            es: [
              'Aislamiento del archivo maestro: Las plantillas originales residen en un bucket privado de AWS S3 sin acceso público bajo políticas IAM restringidas.',
              'Fabricación de copia única por compra: Al consumir order.paid desde SQS, el Fulfillment Worker (contenedor Docker con Go + Python en Lambda) descarga el PDF maestro en almacenamiento efímero.',
              'Personalización y firma forense: Con pypdf y cryptography descifra la plantilla, incrusta marcas de agua visibles/invisibles, inyecta metadatos de la orden y aplica una firma HMAC única.',
              'Almacenamiento aislado y entrega: Deposita el PDF sellado en un segundo bucket privado de entregables y encola el evento en SQS para que el Notification Service envíe el correo transaccional con acceso temporal.',
            ],
            en: [
              'Master file isolation: Original templates live inside a private AWS S3 master bucket with zero public access governed by least-privilege IAM policies.',
              'Per-order copy fabrication: Upon consuming order.paid from SQS, the Fulfillment Worker (Dockerized Go + Python on Lambda) loads the master PDF into isolated ephemeral storage.',
              'Personalization & forensic signing: Using pypdf and cryptography, it decrypts the master template, embeds visible/invisible watermarks, injects order metadata, and applies a unique HMAC signature.',
              'Isolated storage & delivery: Writes the sealed PDF to a separate private deliverables bucket and publishes to the Notification SQS queue so the Notification Service dispatches the transactional email with a temporary URL.',
            ],
          },
        },
        {
          icon: 'health_and_safety',
          title: {
            es: 'C. Resiliencia y Tolerancia a Fallos (Transactional Outbox)',
            en: 'C. Resilience & Fault Tolerance (Transactional Outbox)',
          },
          summary: {
            es: 'Garantiza continuidad operativa y cero pérdida de compras incluso ante picos de tráfico o fallos temporales en workers secundarios.',
            en: 'Guarantees operational continuity and zero lost purchases even under traffic spikes or transient worker/SMTP failures.',
          },
          steps: {
            es: [
              'Persistencia durable del pago: Al guardar order.paid en PostgreSQL dentro de la transacción de cobro, la confirmación queda asegurada aunque el broker o un worker fallen en ese instante.',
              'Publicación desacoplada: EventBridge Scheduler activa periódicamente el Outbox Worker, que lee los eventos pendientes y los publica hacia el tópico order.paid de AWS SNS.',
              'Reintentos con backoff en SQS: Si el Fulfillment Worker o el servicio SMTP sufren una caída transitoria, los mensajes permanecen en sus colas SQS y se reintentan automáticamente sin afectar la tienda ni duplicar cobros.',
            ],
            en: [
              'Durable payment persistence: Storing order.paid in PostgreSQL inside the checkout transaction guarantees payment confirmation survives any downstream broker or worker outage.',
              'Decoupled event publishing: EventBridge Scheduler periodically triggers the Outbox Worker to poll pending rows and publish them to the AWS SNS order.paid topic.',
              'SQS retries with backoff: If the Fulfillment Worker or SMTP provider experiences a transient outage, messages remain safely buffered in SQS and retry automatically without impacting storefront availability or double-charging.',
            ],
          },
        },
      ],
      tradeOffs: [
        {
          decision: {
            es: 'Procesamiento asíncrono con SNS/SQS frente a ejecución síncrona en el request HTTP',
            en: 'Asynchronous processing with SNS/SQS vs. synchronous execution inside the HTTP request',
          },
          rationale: {
            es: 'Descargar un PDF pesado, aplicar marcas de agua, firmarlo criptográficamente, subirlo a S3 y despachar un correo toma varios segundos. Hacerlo de forma síncrona bloquearía el webhook de Mercado Pago (provocando timeouts y reintentos) y degradaría la UX.',
            en: 'Downloading a multi-megabyte PDF, watermarking, cryptographically signing it, uploading to S3, and sending an email takes several seconds. Running this synchronously would time out Mercado Pago webhooks and degrade storefront UX.',
          },
          tradeOff: {
            es: 'Se asume mayor complejidad arquitectónica (consistencia eventual, colas y observabilidad distribuida) a cambio de respuestas HTTP en milisegundos, desacoplamiento total y escalado independiente.',
            en: 'Accepted higher architectural complexity (eventual consistency, queues, and distributed tracing) in exchange for millisecond HTTP responses, full service decoupling, and independent scaling.',
          },
        },
        {
          decision: {
            es: 'Contenedor híbrido Go + Python en AWS Lambda (Container Image)',
            en: 'Hybrid Go + Python Docker Container Image on AWS Lambda',
          },
          rationale: {
            es: 'Go ofrece cold starts mínimos, bajo consumo de memoria y concurrencia sólida para APIs y workers; Python aporta librerías maduras (pypdf, cryptography) para manipulación interna y firmado de PDFs.',
            en: 'Go provides minimal cold starts, low memory footprint, and strong concurrency for APIs and workers, while Python offers mature libraries (pypdf, cryptography) for low-level PDF manipulation and signing.',
          },
          tradeOff: {
            es: 'Una imagen Docker ligeramente más pesada en despliegue respecto a un binario puro de Go, compensada por mayor velocidad de desarrollo y fiabilidad en el procesamiento documental sin servidores 24/7.',
            en: 'A slightly larger container deployment artifact compared to a standalone Go binary, offset by faster development and proven PDF processing reliability without always-on servers.',
          },
        },
        {
          decision: {
            es: 'Infraestructura Serverless en AWS + Neon PostgreSQL + Frontend Angular en Vercel',
            en: 'Serverless AWS Infrastructure + Neon PostgreSQL + Angular Frontend on Vercel',
          },
          rationale: {
            es: 'Un e-commerce de nicho tiene demanda variable con picos en lanzamientos y fechas clave. Combinar API Gateway, Lambda, S3 y Neon elimina costos fijos por instancias ociosas y escala bajo demanda, mientras Angular SSR optimiza SEO y conversión.',
            en: 'A niche e-commerce storefront sees bursty traffic around launches and seasonal peaks. Combining API Gateway, Lambda, S3, and Neon eliminates idle instance costs and autoscales on demand, while Angular SSR optimizes SEO and conversion.',
          },
          tradeOff: {
            es: 'Requiere gestionar cold starts y límites de ejecución efímera en Lambda a cambio de una infraestructura altamente elástica y costo operativo proporcional al tráfico real.',
            en: 'Requires managing Lambda cold starts and ephemeral execution limits in exchange for elastic scaling and operational costs proportional to actual traffic.',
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
      images: ['mutantes.webp'],
      techStack: ['java', 'angular', 'redis', 'docker', 'tailwind-css'],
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