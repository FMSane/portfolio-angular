// src/app/services/language.service.ts
import {
  Injectable,
  signal,
  computed,
  inject,
  PLATFORM_ID,
  TransferState,
  makeStateKey,
} from '@angular/core';
import { isPlatformBrowser, isPlatformServer, DOCUMENT } from '@angular/common';
import { USER_LANG } from '../tokens/app.tokens';

export type Dictionary = {
  nav: { projects: string; home: string; about: string; contact: string; cv: string };
  home: {
    greeting: string;
    role: string;
    description: string;
    contactBtn: string;
    educationTitle: string;
    educationDegree: string;
    educationStatus: string;
    eduStart: string;
    eduInstitution: string;
    eduEnd: string;
    educationDesc: string;
    languagesTitle: string;
    spanish: string;
    spanishLevel: string;
    english: string;
    englishLevel: string;
    techTitle: string;
    coreTechTitle: string;
    compTechTitle: string;
    softSkillsTitle: string;
    softSkills: { icon: string; text: string }[];
    aboutMeTitle: string;
    tabEducation: string;
    tabExperience: string;
    tabSecurity: string;
    tabInterests: string;
    experienceDesc: string;
    interestsDesc: string;
    securitySection: {
      intro: string;
      soc: {
        title: string;
        subtitle: string;
        description: string;
        capabilitiesLabel: string;
        capabilities: string[];
      };
      course: {
        title: string;
        subtitle: string;
        period: string;
        description: string;
        highlightTitle: string;
        highlightDesc: string;
        downloadReportLabel: string;
        toolsLabel: string;
        tools: string[];
      };
      ctf: {
        title: string;
        subtitle: string;
        period: string;
        badge: string;
        description: string;
        downloadCertLabel: string;
        topicsLabel: string;
        topics: string[];
      };
    };
  };
  projects: {
    title: string;
    filterBy: string;
    viewMore: string;
    viewArchitecture: string;
    live: string;
    code: string;
    privateCode: string;
    privateCodeNote: string;
    featuredBadge: string;
    statusInDev: string;
    statusProd: string;
    statusLabel: string;
    roleLabel: string;
    backToHome: string;
    aboutProject: string;
    highlightsTitle: string;
    architectureTitle: string;
    technologies: string;
    notFound: string;
  };
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailError: string;
    msgLabel: string;
    msgPlaceholder: string;
    msgError: string;
    btnSend: string;
    btnSending: string;
    successMsg: string;
    errorMsg: string;
    closeMsg: string;
  };
};

const ES: Dictionary = {
  nav: { projects: 'Proyectos', home: 'Inicio', about: 'Acerca', contact: 'Contacto', cv: 'Descargar CV' },
  home: {
    greeting: 'Hola, soy...',
    role: 'Fernanda Muñoz',
    description: 'Desarrolladora de Software radicada en Mendoza, Argentina. Especializada en la creación de arquitecturas escalables y soluciones backend robustas.',
    contactBtn: 'Contáctame',
    educationTitle: 'Formación Académica',
    educationDegree: 'Ingeniería en Sistemas de Información',
    educationStatus: 'Cursando 4to Año',
    eduStart: 'Año 1',
    eduInstitution: 'UTN',
    eduEnd: 'Año 5',
    languagesTitle: 'Idiomas',
    spanish: 'Español',
    spanishLevel: 'Nativo',
    english: 'Inglés',
    englishLevel: 'Fluido',
    techTitle: 'Especialidad Backend & Stack',
    coreTechTitle: 'Core / Backend',
    compTechTitle: 'Tecnologías Complementarias',
    softSkillsTitle: 'Habilidades y Metodologías',
    softSkills: [
      { icon: 'groups', text: 'Trabajo en equipo' },
      { icon: 'account_tree', text: 'Gestión de proyectos' },
      { icon: 'forum', text: 'Comunicación efectiva' },
      { icon: 'lightbulb', text: 'Resolución de problemas' },
      { icon: 'api', text: 'Integración de APIs y Pasarelas de Pago' },
      { icon: 'autorenew', text: 'Metodologías Ágiles (Scrum/Sprints)' },
      { icon: 'fact_check', text: 'Historias de Usuario (INVEST/SMART)' },
      { icon: 'psychology_alt', text: 'Análisis de soluciones IA' },
    ],
    aboutMeTitle: 'Sobre mí',
    tabEducation: 'Educación',
    tabExperience: 'Desarrollo',
    tabSecurity: 'Seguridad',
    tabInterests: 'Intereses',
    educationDesc: 'La Ingeniería en Sistemas de Información se centra en alinear la infraestructura tecnológica con los objetivos de negocio. Esta visión integral me permite no solo escribir código, sino comprender el ciclo de vida del software para diseñar soluciones que optimicen procesos y generen valor real a la empresa. Actualmente me encuentro cursando y finalizando las materias correspondientes al 4to año del plan de estudios de la carrera, consolidando conocimientos avanzados en arquitectura de software.',
    experienceDesc: 'He participado en el desarrollo de aplicaciones abarcando desde el diseño de interfaces (UI) en el frontend, hasta la construcción de APIs robustas en el backend. He configurado y desplegado infraestructuras en la nube utilizando AWS, operando servicios esenciales como EC2, RDS y S3 para poner en funcionamiento una plataforma e-commerce de productos digitales. Tengo experiencia práctica en la integración de APIs externas, desarrollando la lógica para procesar transacciones seguras mediante pasarelas como Mercado Pago, implementando arquitecturas Serverless con AWS Lambda para el procesamiento asíncrono de webhooks y tareas en segundo plano. Además, cuento con experiencia trabajando en arquitecturas tanto monolíticas como basadas en microservicios, gestionando bases de datos relacionales y no relacionales. Pongo un fuerte énfasis en la calidad mediante tests unitarios y diseño de sistemas resilientes: mi objetivo es que, ante cualquier caída del servidor, el sistema lo maneje de forma transparente para el cliente final, garantizando la continuidad operativa y protegiendo las ganancias del negocio.',
    interestsDesc: 'Me apasiona el diseño de sistemas altamente escalables y la seguridad informática. Dedico tiempo a investigar sobre la protección de infraestructuras y la fortificación de endpoints contra vulnerabilidades. Paralelamente, me interesa mucho la optimización de rendimiento y la experiencia de usuario (UX/UI), buscando siempre el equilibrio perfecto entre un backend impenetrable y una interfaz ágil, estética y centrada en el cliente.',
    securitySection: {
      intro: 'Como estudiante de 4.º año de Ingeniería en Sistemas de Información, complemento mi perfil de desarrollo con formación práctica en seguridad defensiva, monitoreo de eventos, análisis de logs, evaluación de vulnerabilidades y respuesta inicial ante incidentes.',
      soc: {
        title: 'Monitoreo, Análisis de Logs & Operaciones SOC',
        subtitle: 'Seguridad Defensiva · Detección Temprana · Remediación',
        description: 'Capacidad para analizar registros de sistemas operativos, red y aplicaciones en busca de eventos anómalos, realizar el triaje inicial de incidentes, ejecutar escaneos periódicos de vulnerabilidades y documentar hallazgos, indicadores de compromiso (IoCs) y acciones de mitigación junto a equipos técnicos.',
        capabilitiesLabel: 'Competencias Clave',
        capabilities: [
          'Lectura de Logs (syslog, auth.log, dmesg, auditd)',
          'Monitoreo de Alertas & Eventos Anómalos',
          'Triaje Inicial & Escalamiento de Incidentes',
          'Redes (TCP/IP, DNS, HTTP/S, Firewalls)',
          'Sistemas Operativos Linux & Windows',
          'Escaneo de Vulnerabilidades & Remediación',
          'OWASP Top 10 & Telemetría Blue Team',
          'Documentación Técnica de Hallazgos',
        ],
      },
      course: {
        title: 'Seguridad Ofensiva Avanzada',
        subtitle: 'Materia Electiva — Ingeniería en Sistemas de Información (UTN FRM)',
        period: 'Ago – Nov 2026',
        description: 'Formación teórico-práctica sobre el ciclo completo de evaluación de seguridad: metodología y ética profesional, reconocimiento y enumeración (OSINT), análisis de superficie de ataque, pentesting de infraestructura y escalamiento de privilegios, seguridad en aplicaciones web (SQLi, XSS, SSRF, Path Traversal), pentesting móvil (Android/iOS) y ejercicios Red Team.',
        highlightTitle: 'Informe Técnico: Explotación y Análisis de CVE-2021-3156 (Baron Samedit)',
        highlightDesc: 'Laboratorio controlado (Kali Linux + Ubuntu Server 20.04.1 LTS) sobre desbordamiento de búfer en heap en sudo. Análisis de causa raíz, validación de escalada local de privilegios, remediación mediante parcheo y definición de reglas de detección Blue Team (IoCs y telemetría de procesos).',
        downloadReportLabel: 'Descargar Informe Técnico (PDF)',
        toolsLabel: 'Arsenal & Herramientas',
        tools: [
          'Kali Linux', 'Burp Suite', 'OWASP ZAP', 'Nmap', 'Metasploit',
          'Wireshark', 'Gobuster', 'FFUF', 'SQLMap', 'MobSF', 'Frida', 'CyberOps UTN'
        ],
      },
      ctf: {
        title: 'Hacklab 2026 Internacional — Competencia CTF',
        subtitle: 'GISSIC · UTN (Córdoba y Facultades Regionales) · UAEH México',
        period: 'Oct 2026 · 32 hs',
        badge: 'Certificado',
        description: 'Competencia universitaria internacional por equipos de 32 horas (10 y 11 de octubre de 2026) enfocada en análisis de sistemas, investigación de incidentes, identificación de vulnerabilidades y resolución de desafíos sobre instancias web y máquinas virtuales Linux.',
        downloadCertLabel: 'Descargar Certificado (PDF)',
        topicsLabel: 'Áreas de Desafío',
        topics: [
          'Seguridad Web', 'Linux', 'Mobile', 'Criptografía',
          'Forense Digital', 'Reverse Engineering', 'Redes', 'Blockchain'
        ],
      },
    },
  },
  projects: {
    title: 'Mis Proyectos',
    filterBy: 'Filtrar por tecnología',
    viewMore: 'Ver detalle',
    viewArchitecture: 'Ver arquitectura',
    live: 'Ver Online',
    code: 'Ver Código',
    privateCode: 'Código Privado',
    privateCodeNote: 'Repositorio privado por tratarse de una plataforma comercial en producción. Los detalles de arquitectura y diseño del sistema están documentados en esta ficha.',
    featuredBadge: 'Proyecto Principal',
    statusInDev: 'En desarrollo',
    statusProd: 'En producción',
    statusLabel: 'Estado',
    roleLabel: 'Rol',
    backToHome: 'Volver al inicio',
    aboutProject: 'Sobre el proyecto',
    highlightsTitle: 'Arquitectura y Decisiones Técnicas',
    architectureTitle: 'Diagrama de Arquitectura',
    technologies: 'Stack Tecnológico',
    notFound: 'Proyecto no encontrado',
  },
  contact: {
    title: 'Contáctame',
    subtitle: '¿Tienes un proyecto en mente? ¡Hablemos!',
    nameLabel: 'Nombre',
    namePlaceholder: 'Tu nombre',
    nameError: 'El nombre es requerido',
    emailLabel: 'Email',
    emailPlaceholder: 'tucorreo@ejemplo.com',
    emailError: 'Email inválido',
    msgLabel: 'Mensaje',
    msgPlaceholder: 'Cuéntame sobre tu proyecto...',
    msgError: 'El mensaje es requerido',
    btnSend: 'Enviar Mensaje',
    btnSending: 'Enviando...',
    successMsg: '¡Mensaje enviado con éxito!',
    errorMsg: 'Error al enviar el mensaje. Intenta más tarde.',
    closeMsg: 'Cerrar',
  },
};

const EN: Dictionary = {
  nav: { projects: 'Projects', home: 'Home', about: 'About', contact: 'Contact', cv: 'Download CV' },
  home: {
    greeting: 'Hi, it\'s me...',
    role: 'Fernanda Muñoz',
    description: 'Software Developer based in Mendoza, Argentina. Specialized in creating scalable architectures and robust backend solutions.',
    contactBtn: 'Contact Me',
    educationTitle: 'Education',
    educationDegree: 'Information Systems Engineering',
    educationStatus: '4th Year Student',
    eduStart: 'Year 1',
    eduInstitution: 'UTN',
    eduEnd: 'Year 5',
    languagesTitle: 'Languages',
    spanish: 'Spanish',
    spanishLevel: 'Native',
    english: 'English',
    englishLevel: 'Fluent',
    techTitle: 'Backend Specialty & Stack',
    coreTechTitle: 'Core / Backend',
    compTechTitle: 'Complementary Technologies',
    softSkillsTitle: 'Skills & Methodologies',
    softSkills: [
      { icon: 'groups', text: 'Teamwork' },
      { icon: 'account_tree', text: 'Project Management' },
      { icon: 'forum', text: 'Effective Communication' },
      { icon: 'lightbulb', text: 'Problem Solving' },
      { icon: 'api', text: 'API Integration & Payment Gateways' },
      { icon: 'autorenew', text: 'Agile Methodologies (Scrum/Sprints)' },
      { icon: 'fact_check', text: 'User Stories (INVEST/SMART)' },
      { icon: 'psychology_alt', text: 'AI Solutions Analysis' },
    ],
    aboutMeTitle: 'About me',
    tabEducation: 'Education',
    tabExperience: 'Development',
    tabSecurity: 'Security',
    tabInterests: 'Interests',
    educationDesc: 'Information Systems Engineering focuses on aligning technological infrastructure with business objectives. This comprehensive vision allows me not only to write code but to understand the software lifecycle to design solutions that optimize processes and deliver real business value. I am currently completing the subjects corresponding to the actual 4th year of the degree curriculum, consolidating advanced knowledge in software architecture.',
    experienceDesc: 'I have participated in application development ranging from UI design on the frontend to building robust backend APIs. I have configured and deployed cloud infrastructures using AWS, operating essential services such as EC2, RDS, and S3 to launch and run a digital products e-commerce platform. I have hands-on experience integrating external APIs, developing the logic to process secure transactions through gateways like Mercado Pago, and implementing Serverless architectures with AWS Lambda for asynchronous webhook processing and background tasks. Furthermore, my experience includes working with monolithic and microservices architectures, as well as managing relational and non-relational databases. I place a strong emphasis on code quality through unit testing and designing fault-tolerant systems: my primary goal is to ensure that in the event of a server outage, the system handles it transparently to the end-user, guaranteeing operational continuity and protecting business revenue.',
    interestsDesc: 'I am passionate about designing highly scalable systems and cybersecurity. I dedicate time to researching infrastructure protection and fortifying endpoints against vulnerabilities. At the same time, I am deeply interested in performance optimization and user experience (UX/UI), always striving for the perfect balance between an impenetrable backend and an agile, aesthetically pleasing, and customer-centric interface.',
    securitySection: {
      intro: 'As a 4th-year Information Systems Engineering student, I complement my software development background with hands-on training in defensive security, alert monitoring, log analysis, vulnerability assessment, and initial incident triage.',
      soc: {
        title: 'Monitoring, Log Analysis & SOC Operations',
        subtitle: 'Defensive Security · Early Detection · Remediation Tracking',
        description: 'Skilled in inspecting OS, network, and application logs for anomalous events, performing initial incident triage and escalation, running periodic vulnerability scans, and documenting findings, Indicators of Compromise (IoCs), and remediation actions alongside engineering teams.',
        capabilitiesLabel: 'Core Capabilities',
        capabilities: [
          'Log Analysis (syslog, auth.log, dmesg, auditd)',
          'Security Alert & Anomaly Monitoring',
          'Initial Incident Triage & Escalation',
          'Networking (TCP/IP, DNS, HTTP/S, Firewalls)',
          'Linux & Windows Operating Systems',
          'Vulnerability Scanning & Remediation Tracking',
          'OWASP Top 10 & Blue Team Telemetry',
          'Technical Event & Incident Documentation',
        ],
      },
      course: {
        title: 'Advanced Offensive Security',
        subtitle: 'Elective Course — Information Systems Engineering (UTN FRM)',
        period: 'Aug – Nov 2026',
        description: 'Hands-on training covering the full security assessment lifecycle: methodology and professional ethics, reconnaissance and enumeration (OSINT), attack surface analysis, infrastructure pentesting and privilege escalation, web application security (SQLi, XSS, SSRF, Path Traversal), mobile pentesting (Android/iOS), and Red Team exercises.',
        highlightTitle: 'Technical Report: Exploitation & Analysis of CVE-2021-3156 (Baron Samedit)',
        highlightDesc: 'Controlled lab research (Kali Linux + Ubuntu Server 20.04.1 LTS) on the sudo heap-based buffer overflow. Analyzed root cause, validated local privilege escalation, documented patch remediation, and defined Blue Team detection rules (IoCs and process telemetry).',
        downloadReportLabel: 'Download Technical Report (PDF · Spanish)',
        toolsLabel: 'Operator Arsenal & Tools',
        tools: [
          'Kali Linux', 'Burp Suite', 'OWASP ZAP', 'Nmap', 'Metasploit',
          'Wireshark', 'Gobuster', 'FFUF', 'SQLMap', 'MobSF', 'Frida', 'CyberOps UTN'
        ],
      },
      ctf: {
        title: 'Hacklab 2026 International — CTF Competition',
        subtitle: 'GISSIC · UTN (Córdoba & Regional Faculties) · UAEH Mexico',
        period: 'Oct 2026 · 32 hrs',
        badge: 'Certified',
        description: '32-hour international university team Capture The Flag competition (October 10–11, 2026) focused on system analysis, incident investigation, vulnerability identification, and hands-on challenges across live web instances and Linux virtual machines.',
        downloadCertLabel: 'Download Certificate (PDF · Spanish)',
        topicsLabel: 'Challenge Domains',
        topics: [
          'Web Security', 'Linux', 'Mobile', 'Cryptography',
          'Digital Forensics', 'Reverse Engineering', 'Networking', 'Blockchain'
        ],
      },
    },
  },
  projects: {
    title: 'My Projects',
    filterBy: 'Filter by tech',
    viewMore: 'View details',
    viewArchitecture: 'View architecture',
    live: 'Live Demo',
    code: 'View Code',
    privateCode: 'Private Source',
    privateCodeNote: 'Private repository as this is a commercial platform in production. System architecture and design decisions are documented below.',
    featuredBadge: 'Featured Project',
    statusInDev: 'In development',
    statusProd: 'In production',
    statusLabel: 'Status',
    roleLabel: 'Role',
    backToHome: 'Back to home',
    aboutProject: 'About the project',
    highlightsTitle: 'Architecture & Technical Decisions',
    architectureTitle: 'System Architecture',
    technologies: 'Tech Stack',
    notFound: 'Project not found',
  },
  contact: {
    title: 'Contact Me',
    subtitle: 'Have a project in mind? Let\'s talk!',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    nameError: 'Name is required',
    emailLabel: 'Email',
    emailPlaceholder: 'youremail@example.com',
    emailError: 'Invalid email',
    msgLabel: 'Message',
    msgPlaceholder: 'Tell me about your project...',
    msgError: 'Message is required',
    btnSend: 'Send Message',
    btnSending: 'Sending...',
    successMsg: 'Message sent successfully!',
    errorMsg: 'Error sending message. Try again later.',
    closeMsg: 'Close',
  },
};

const LANG_STATE_KEY = makeStateKey<'es' | 'en'>('USER_LANG_STATE');

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private platformId = inject(PLATFORM_ID);
  private document = inject(DOCUMENT);
  private transferState = inject(TransferState);
  private initialLang = inject(USER_LANG);

  currentLang = signal<'es' | 'en'>(this.resolveInitialLang());

  dict = computed(() => (this.currentLang() === 'es' ? ES : EN));

  constructor() {
    this.document.documentElement.lang = this.currentLang();
  }

  toggleLang(lang: 'es' | 'en') {
    this.currentLang.set(lang);
    this.document.documentElement.lang = lang;
    if (isPlatformBrowser(this.platformId)) {
      document.cookie = `user-lang=${lang}; path=/; max-age=31536000; SameSite=Lax`;
    }
  }

  private resolveInitialLang(): 'es' | 'en' {
    if (isPlatformServer(this.platformId)) {
      this.transferState.set(LANG_STATE_KEY, this.initialLang);
      return this.initialLang;
    }

    if (this.transferState.hasKey(LANG_STATE_KEY)) {
      return this.transferState.get(LANG_STATE_KEY, this.initialLang);
    }

    return this.initialLang;
  }
}