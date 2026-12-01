import type { Metadata } from "next";
import {
  ShieldAlert, Terminal, Users, Globe, Compass, ShieldCheck,
  Radar, Bug, KeyRound, FileText, RefreshCw,
  Target, FileCheck, Lock, HeartHandshake,
  GraduationCap, Briefcase, ShoppingBag, Skull, ArrowRight,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactSection } from "@/components/contact-section";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const services = [
  { icon: Terminal, title: "Penetration Testing", body: "Simulación de ataques controlados a tu infraestructura, aplicaciones web, redes internas y externas. Identificamos vulnerabilidades explotables, no solo teóricas." },
  { icon: FileCheck, title: "Auditorías de Seguridad", body: "Evaluación exhaustiva de tu postura de seguridad: configuraciones, políticas, exposición de datos, y cumplimiento de estándares (OWASP, NIST, ISO 27001)." },
  { icon: ShieldCheck, title: "Asesoría en Cumplimiento LODPD", body: "Acompañamiento integral para adecuar tu organización a la Ley Orgánica de Protección de Datos Personales de Ecuador, con un enfoque práctico." },
  { icon: Users, title: "Red Team Assessment", body: "Simulación de ataques avanzados y prolongados que ponen a prueba no solo tu tecnología, sino también tus procesos y a tu equipo humano." },
  { icon: Globe, title: "Seguridad de Aplicaciones Web", body: "Detección de vulnerabilidades OWASP Top 10: inyecciones SQL, XSS, fallas de autenticación, exposición de datos sensibles, y más." },
  { icon: Compass, title: "Consultoría en Estrategia de Seguridad", body: "Acompañamiento continuo para fortalecer tu arquitectura de seguridad, priorizar inversiones, y construir una cultura de ciberseguridad dentro de tu organización." },
];

const method = [
  { n: "01", icon: Radar, title: "Reconocimiento", body: "Mapeamos tu superficie de ataque como lo haría un adversario real." },
  { n: "02", icon: Bug, title: "Explotación", body: "Identificamos y explotamos vulnerabilidades de forma controlada y autorizada." },
  { n: "03", icon: KeyRound, title: "Post-Explotación", body: "Evaluamos impacto real: movimiento lateral, escalación de privilegios, exfiltración." },
  { n: "04", icon: FileText, title: "Reporte Ejecutivo y Técnico", body: "Hallazgos claros, priorizados por riesgo real, con recomendaciones accionables." },
  { n: "05", icon: RefreshCw, title: "Remediación y Retest", body: "Te acompañamos en la corrección y validamos que los fixes sean efectivos." },
];

const whyUs = [
  { icon: Skull, title: "Mentalidad ofensiva real", body: "No auditamos por cumplir, auditamos para romper." },
  { icon: ShieldCheck, title: "Cumplimiento LODPD garantizado", body: "Te guiamos paso a paso en la adecuación a la Ley Orgánica de Protección de Datos Personales, evitando sanciones y fortaleciendo la confianza de tus clientes." },
  { icon: FileText, title: "Reportes que se entienden", body: "Técnicos para tu equipo de IT, claros para tu gerencia." },
  { icon: Target, title: "Experiencia certificada", body: "Metodologías alineadas a estándares internacionales." },
  { icon: Lock, title: "Confidencialidad total", body: "NDA en cada proyecto, manejo responsable de hallazgos críticos." },
  { icon: HeartHandshake, title: "Acompañamiento post-informe", body: "No te dejamos solo con una lista de problemas." },
];

const sectors = [
  { icon: GraduationCap, title: "Educación", body: "Plataformas Moodle / LMS y sistemas académicos." },
  { icon: Briefcase, title: "Servicios profesionales", body: "Consultoría y firmas con datos sensibles de clientes." },
  { icon: ShoppingBag, title: "Comercio y tecnología", body: "E-commerce, SaaS y aplicaciones críticas de negocio." },
];

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      {/* DECORACIÓN DE FONDO */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 dot-bg fade-y opacity-60" />
        <div className="absolute top-[18%] -left-40 h-[520px] w-[520px] rounded-full bg-primary/15 blur-[120px] animate-drift" />
        <div className="absolute top-[38%] -right-40 h-[560px] w-[560px] rounded-full bg-[oklch(0.55_0.16_285/0.14)] blur-[130px] animate-drift [animation-delay:-6s]" />
        <div className="absolute top-[62%] -left-32 h-[480px] w-[480px] rounded-full bg-primary/12 blur-[120px] animate-drift [animation-delay:-10s]" />
        <div className="absolute top-[82%] -right-32 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[120px] animate-drift [animation-delay:-3s]" />
      </div>

      <SiteHeader />

      {/* HERO */}
      <section id="inicio" className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 grid-bg fade-radial" />
        <div aria-hidden className="absolute left-1/2 top-0 h-[420px] w-[900px] max-w-full -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-8 pt-6 pb-12 md:pt-8 md:pb-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary mono">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              ATTACK DRIVEN SECURITY
            </div>
            <h1 className="mt-6 text-5xl md:text-7xl font-bold tracking-tighter">
              Torrus
            </h1>
            <p className="mt-4 text-2xl md:text-3xl font-medium text-foreground/90">
              Pensamos como atacantes<br />para que tú no tengas que sufrir como víctima.
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Realizamos pentesting y auditorías de seguridad ofensiva que
              exponen vulnerabilidades reales — antes de que un adversario lo haga.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#contacto" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition">
                Solicita tu Pentest <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#metodologia" className="inline-flex items-center gap-2 rounded-md border border-border bg-card/40 px-5 py-3 text-sm font-semibold hover:bg-card transition">
                Conoce Nuestra Metodología
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="mx-auto max-w-5xl px-4 md:px-8 py-10 md:py-14">
        <div className="rounded-2xl border border-border bg-card/40 p-8 md:p-12 backdrop-blur">
          <div className="flex items-start gap-4">
            <ShieldAlert className="h-8 w-8 text-primary shrink-0 mt-1" />
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">El Problema</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                La mayoría de auditorías de seguridad se quedan en checklists y
                cumplimiento normativo. <span className="text-foreground font-semibold">Nosotros no.</span>
              </p>
              <p className="mt-3 text-lg text-muted-foreground">
                En Torrus simulamos ataques reales, con las mismas técnicas,
                herramientas y mentalidad que usaría un adversario real —
                para que descubras tus vulnerabilidades antes que ellos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="mx-auto max-w-7xl px-4 md:px-8 py-10 md:py-14">
        <SectionHeading kicker="Servicios" title="Cómo protegemos tu organización" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group rounded-xl border border-border bg-card/50 p-6 hover:border-primary/50 transition">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/15 text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <div className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* METODOLOGIA */}
      <section id="metodologia" className="mx-auto max-w-7xl px-4 md:px-8 py-10 md:py-14">
        <SectionHeading kicker="Metodología" title="Un proceso probado en 5 fases" />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {method.map((m) => (
            <div key={m.n} className="relative rounded-xl border border-border bg-card/50 p-5">
              <div className="mono text-xs text-primary">{m.n}</div>
              <m.icon className="h-5 w-5 text-primary mt-3" />
              <h3 className="mt-3 font-semibold">{m.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-10 md:py-14">
        <SectionHeading kicker="Por qué Torrus" title="Lo que nos diferencia" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w) => (
            <div key={w.title} className="rounded-xl border border-border bg-card/50 p-6">
              <w.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-semibold">{w.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CASOS */}
      <section id="casos" className="mx-auto max-w-7xl px-4 md:px-8 py-10 md:py-14">
        <SectionHeading kicker="Casos de éxito" title="Sectores en los que hemos trabajado" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {sectors.map((s) => (
            <div key={s.title} className="rounded-xl border border-border bg-card/50 p-6">
              <s.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground text-center">
          Casos anonimizados disponibles bajo NDA a solicitud.
        </p>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="mx-auto max-w-5xl px-4 md:px-8 py-10 md:py-14">
        <SectionHeading kicker="Sobre nosotros" title="Seguridad real, no cumplimiento en papel" />
        <div className="mt-8 space-y-4 text-lg text-muted-foreground">
          <p>Torrus nace de la convicción de que la seguridad real no se mide por cumplimiento, sino por <span className="text-foreground font-semibold">resistencia ante ataques reales</span>.</p>
          <p>Somos un equipo de especialistas en seguridad ofensiva, con experiencia práctica en pentesting sobre infraestructura crítica, aplicaciones web y entornos corporativos reales.</p>
          <p>Con sede en Guayaquil, Ecuador, atendemos clientes en Ecuador y la región, con estándares internacionales de calidad y confidencialidad.</p>
        </div>
      </section>

      {/* CONTACTO */}
      <ContactSection />

      <SiteFooter />
    </div>
  );
}
