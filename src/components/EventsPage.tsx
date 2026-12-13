import heroImg from "../assets/eventos/hero-eventos.webp"
import capacitacionImg from "../assets/eventos/capacitacion.webp"
import seminariosImg from "../assets/eventos/seminarios.webp"
import congresosImg from "../assets/eventos/congresos.webp"
import { Reveal } from "./Reveal"
import { LeafFragment } from "./decorative/Decorative"
import { Decor } from "./ui/Decor"
import { openContact } from "./ui/contact"
import { PageCta } from "./ui/PageCta"
import { Arrow, PageHero } from "./ui/PageHero"
import { BODY, TONES } from "./ui/typography"

/**
 * Contenido del documento "GCM-Información página-V2" (Eventos corporativos).
 * Fotos: Pexels (licencia libre), en src/assets/eventos/.
 */
const TIPOS = [
  { title: "Capacitación", detail: "Cursos, charlas y talleres", img: capacitacionImg },
  { title: "Seminarios", detail: "Para equipos y empresas", img: seminariosImg },
  { title: "Congresos", detail: "Nacionales e internacionales", img: congresosImg },
]

/** Lo que incluye el servicio, ordenado por grupos para leerlo rápido. */
const INCLUYE: { title: string; icon: keyof typeof ICONS; items: string[] }[] = [
  {
    title: "Espacios y montaje",
    icon: "venue",
    items: ["Locaciones", "Salones", "Montajes", "Decoración", "Equipo audiovisual"],
  },
  {
    title: "Personal del evento",
    icon: "people",
    items: ["Ejecutivos de eventos", "Maestro de ceremonias", "Edecanes bilingües", "Recepción de participantes"],
  },
  {
    title: "Atención a participantes",
    icon: "food",
    items: ["Alimentación", "Hospitality", "Amenidades"],
  },
  {
    title: "Hospedaje y traslados",
    icon: "travel",
    items: ["Hospedajes", "Transporte", "Tours"],
  },
  {
    title: "Contenido y ambiente",
    icon: "design",
    items: ["Diseño gráfico", "Materiales", "Presentaciones", "Música"],
  },
]

const ICONS = {
  venue: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6",
  people:
    "M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 10a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 19v-1a4 4 0 00-3-3.9M15.5 3.1a3.5 3.5 0 010 6.8",
  food: "M4 3v7a3 3 0 003 3v8M7 3v6M10 3v7a3 3 0 01-3 3M17 21V3c-2.2 0-4 2.5-4 6.5S15 14 17 14",
  travel: "M2 16l20-7-3.5-2L12 9.5 6 6 4 7l4 4-4.5 1.6L2 11v5zM3 21h18",
  design: "M12 3a9 9 0 100 18c1 0 1.5-.7 1.5-1.5 0-.9-.7-1.3-.7-2.2 0-.9.7-1.6 1.6-1.6H17a4 4 0 004-4c0-4.7-4-8.7-9-8.7zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01",
} as const

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d={ICONS[name]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const Check = () => (
  <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-brand" fill="none" aria-hidden="true">
    <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/** /eventos-corporativos */
export function EventsPage() {
  return (
    <>
      <PageHero
        title="Eventos corporativos"
        lead="Logística y organización completa de sus eventos."
        image={heroImg}
      >
        <button type="button" onClick={openContact} className="btn btn-brand mt-8 h-14 gap-3 px-8 text-base">
          Cotice su evento
          <Arrow />
        </button>
      </PageHero>

      {/* Presentación */}
      <section className="relative overflow-hidden bg-white px-4 py-14 sm:px-8 sm:py-24">
        <Decor variant="band" />
        <div className="relative mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-14">
          <Reveal>
            <h2 className="text-[2rem] font-extrabold leading-[1.05] tracking-tight text-brand-ink sm:text-5xl">
              Usted se enfoca en su evento. <span className="text-brand-deep">Nosotros, en todo lo demás.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className={`${BODY} ${TONES.light.body}`}>
              Organizamos capacitaciones, seminarios y congresos nacionales e internacionales: desde el salón y el
              equipo audiovisual hasta la recepción de los participantes, la alimentación y el hospedaje.
            </p>
          </Reveal>
        </div>

        {/* Tipos de eventos */}
        <ul className="relative mx-auto mt-12 grid max-w-5xl gap-4 sm:mt-16 sm:grid-cols-3 sm:gap-5">
          {TIPOS.map((t, i) => (
            <li key={t.title}>
              <Reveal delay={i * 90} className="h-full">
                <div className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl bg-forest text-white shadow-[0_10px_30px_rgba(14,26,9,0.18)] sm:aspect-[3/4]">
                  <img
                    src={t.img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-transparent" />
                  <span className="relative p-6 sm:p-7">
                    <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-forest">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="block text-2xl font-extrabold leading-tight tracking-tight sm:text-[1.7rem]">{t.title}</span>
                    <span className="mt-1 block text-[15px] font-medium text-white/80">{t.detail}</span>
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Qué incluye */}
      <section className="relative overflow-hidden bg-forest px-4 py-14 text-white sm:px-8 sm:py-24">
        <LeafFragment color="#87c244" className="pointer-events-none absolute -right-10 top-10 h-64 w-auto opacity-10" />
        <div className="relative mx-auto max-w-5xl">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand">Logística y organización</p>
            <h2 className="mt-3 max-w-2xl text-[2rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              Todo lo que su evento necesita
            </h2>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUYE.map((g, i) => (
              <li key={g.title}>
                <Reveal delay={(i % 3) * 90} className="h-full">
                  <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-brand/60 hover:bg-white/[0.07] sm:p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-forest">
                      <Icon name={g.icon} />
                    </span>
                    <h3 className="mt-5 text-xl font-extrabold tracking-tight">{g.title}</h3>
                    <ul className="mt-4 space-y-2">
                      {g.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[15px] font-medium text-white/80">
                          <Check />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta text="Organicemos juntos su próximo evento." action="Cotice su evento" />
    </>
  )
}
