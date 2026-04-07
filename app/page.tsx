import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  Clock3,
  Cpu,
  Instagram,
  Landmark,
  MapPin,
  User,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import eventImage from "./descarga (11).jpg";

const registrationUrl = "";
const instagramUrl = "https://www.instagram.com/finanzas.inteligentes";

const highlights = [
  "IA aplicada a finanzas",
  "Automatización",
  "Decisiones basadas en datos",
];

const learningCards = [
  {
    title: "Análisis financiero con IA",
    description:
      "Aprendé a detectar patrones, proyectar escenarios y mejorar tus evaluaciones financieras con modelos inteligentes.",
    icon: BarChart3,
  },
  {
    title: "Automatización de procesos",
    description:
      "Reducí tareas repetitivas en reportes, control y seguimiento para enfocarte en decisiones estratégicas.",
    icon: Workflow,
  },
  {
    title: "Trading algorítmico",
    description:
      "Conocé cómo construir reglas de ejecución y monitoreo para operar con mayor precisión y disciplina.",
    icon: Cpu,
  },
  {
    title: "Estrategias basadas en datos",
    description:
      "Integrá fuentes de datos para definir acciones de inversión con argumentos claros y medibles.",
    icon: Landmark,
  },
];

const eventInfo = [
  {
    title: "Fecha",
    value: "09/04/2026",
    icon: CalendarDays,
  },
  {
    title: "Horario",
    value: "10:00 a 13:07",
    icon: Clock3,
  },
  {
    title: "Ubicación",
    value: "Avenida Roca 2870, Yerba Buena, Tucumán, Argentina",
    icon: MapPin,
  },
  {
    title: "Categoría",
    value: "Conferencia",
    icon: BookOpen,
  },
  {
    title: "Speaker",
    value: "Franco Ledesma",
    icon: User,
  },
];

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-violet-600/30 blur-3xl" />
        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-blue-500/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
      </div>

      <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="fade-up">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-100 backdrop-blur">
              Seminario · Curso · Workshop
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Finanzas Inteligentes IA
            </h1>

            <p className="mt-4 text-lg text-slate-200 sm:text-xl">
              Descubrí el futuro de las finanzas con Inteligencia Artificial
            </p>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              En este evento aprenderás cómo la Inteligencia Artificial está transformando el mundo financiero: análisis de mercados, automatización de procesos y toma de decisiones con datos para profesionales y emprendedores.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={registrationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:bg-blue-400"
              >
                Inscribite ahora <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15"
              >
                Ver Instagram <Instagram className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 grid gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md sm:grid-cols-2">
              <div className="rounded-xl border border-white/15 bg-slate-900/40 p-3">
                <p className="text-xs uppercase tracking-wider text-blue-200">Fecha</p>
                <p className="mt-1 text-sm font-semibold text-white">09/04/2026 · 10:00 a 13:07</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-slate-900/40 p-3">
                <p className="text-xs uppercase tracking-wider text-blue-200">Lugar</p>
                <p className="mt-1 text-sm font-semibold text-white">Avenida Roca 2870, Yerba Buena</p>
              </div>
            </div>
          </div>

          <div className="fade-up delay-150">
            <div className="relative rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl shadow-violet-900/30 backdrop-blur-xl">
              <Image
                src={eventImage}
                alt="Visual de finanzas e inteligencia artificial"
                width={1400}
                height={920}
                priority
                className="h-[320px] w-full rounded-2xl object-cover sm:h-[420px]"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-slate-900/65 p-4 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.18em] text-blue-200">Evento presencial</p>
                <p className="mt-2 text-lg font-semibold text-white">Franco Ledesma</p>
                <p className="text-sm text-slate-300">Conferencia sobre IA y estrategias financieras</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-y border-white/10 bg-white/5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2 px-4 py-4 text-xs font-medium text-blue-100 sm:gap-4 sm:px-6 lg:px-8 sm:text-sm">
          {highlights.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 fade-up">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Qué vas a aprender</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Contenido práctico para aplicar IA en entornos financieros reales, con foco en eficiencia, análisis y mejores decisiones.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {learningCards.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="fade-up rounded-2xl border border-white/15 bg-white/10 p-5 shadow-lg shadow-slate-900/30 backdrop-blur-md"
                style={{ animationDelay: `${120 + index * 80}ms` }}
              >
                <div className="mb-4 inline-flex rounded-xl bg-blue-500/20 p-2 text-blue-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl sm:p-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Información del evento</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {eventInfo.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-white/10 bg-slate-900/45 p-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-white/10 p-2 text-blue-200">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">{item.title}</p>
                      <p className="mt-1 text-sm font-medium text-white">{item.value}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-blue-300/30 bg-gradient-to-r from-blue-600/30 via-violet-600/30 to-fuchsia-600/30 p-8 text-center shadow-xl shadow-blue-900/30 backdrop-blur-md sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">Cupos limitados</p>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            Sumate a Finanzas Inteligentes IA y potenciá tus decisiones financieras
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-200 sm:text-base">
            Reservá tu lugar hoy y aprendé herramientas concretas para aplicar IA en análisis, automatización y estrategias de inversión.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={registrationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-slate-100"
            >
              Inscribite ahora <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/50 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              Ver Instagram <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-medium text-slate-100">Finanzas Inteligentes IA</p>
          <div className="flex flex-wrap gap-4">
            <a href={registrationUrl} target="_blank" rel="noreferrer" className="hover:text-white">
              Inscripción
            </a>
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">
              Instagram
            </a>
          </div>
          <p className="text-xs text-slate-400">© 2026 Evento oficial. Todos los derechos reservados.</p>
        </div>
      </footer>
    </main>
  );
}
