import { useEffect, useRef, useState } from "react"
import type { MouseEvent, ReactNode } from "react"
import contactImg from "../assets/mission.webp"
import jobImg from "../assets/hero-manos-docs.webp"
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONES } from "../content/contacto"
import { Reveal } from "./Reveal"
import { Decor } from "./ui/Decor"
import { SectionTitle } from "./ui/SectionTitle"

const field =
  "peer w-full border-0 border-b-2 border-line bg-transparent px-0 pb-2 pt-6 text-base font-semibold text-ink outline-none transition-colors placeholder:text-transparent focus:border-brand-deep"
const label =
  "pointer-events-none absolute left-0 top-1 text-xs font-bold text-ink-soft transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-placeholder-shown:font-medium peer-focus:top-1 peer-focus:text-xs peer-focus:font-bold peer-focus:text-brand-deep"

type Provider = "gmail" | "outlook" | "yahoo"

/** Arma la dirección que abre el correo del visitante con el mensaje ya escrito, dirigido a GCM. */
function composeUrl(provider: Provider, subject: string, body: string) {
  const to = encodeURIComponent(CONTACT_EMAIL)
  const su = encodeURIComponent(subject)
  const bd = encodeURIComponent(body)
  if (provider === "gmail") return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${bd}`
  if (provider === "yahoo") return `https://compose.mail.yahoo.com/?to=${to}&subject=${su}&body=${bd}`
  return `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${su}&body=${bd}`
}

/** Un campo de texto con la etiqueta que sube al escribir. */
function Field({ id, name, label: text, type = "text", max = 100, auto }: { id: string; name: string; label: string; type?: string; max?: number; auto?: string }) {
  return (
    <div className="relative">
      <input id={id} name={name} type={type} required maxLength={max} autoComplete={auto} placeholder=" " className={field} />
      <label htmlFor={id} className={label}>{text}</label>
    </div>
  )
}

type Mail = { subject: string; body: string }

/**
 * No envía nada por su cuenta: abre el correo de la persona con el mensaje listo para enviar.
 * children: los campos del formulario; build: arma asunto y texto con lo que la persona escribió.
 */
function MailForm({ children, build, note }: { children: ReactNode; build: (d: FormData) => Mail; note?: ReactNode }) {
  const send = (provider: Provider) => (e: MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form!
    if (!form.reportValidity()) return
    const mail = build(new FormData(form))
    window.open(composeUrl(provider, mail.subject, mail.body), "_blank", "noopener")
  }

  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3">
      {children}
      {note}

      <p className="mt-3 text-sm font-semibold text-ink-soft">Enviar desde:</p>
      <div className="grid gap-2 sm:grid-cols-3">
        <button type="button" onClick={send("gmail")} className="btn btn-deep h-12 px-4 text-[15px]">
          Gmail
        </button>
        <button type="button" onClick={send("outlook")} className="btn btn-deep h-12 px-4 text-[15px]">
          Outlook
        </button>
        <button type="button" onClick={send("yahoo")} className="btn btn-deep h-12 px-4 text-[15px]">
          Yahoo
        </button>
      </div>
      <p className="text-xs font-medium text-ink-soft">
        Se abre su correo con el mensaje listo; solo debe presionar enviar. ¿Usa otro correo? Escríbanos a{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-brand-deep underline underline-offset-2">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </form>
  )
}

function ContactForm() {
  return (
    <MailForm
      build={(d) => ({ subject: String(d.get("asunto")), body: `${d.get("mensaje")}\n\n— ${d.get("nombre")}` })}
    >
      <Field id="c-nombre" name="nombre" label="Nombre" max={80} auto="name" />
      <Field id="c-asunto" name="asunto" label="Asunto" />
      <div className="relative">
        <textarea id="c-mensaje" name="mensaje" required maxLength={800} rows={4} placeholder=" " className={`${field} resize-none`} />
        <label htmlFor="c-mensaje" className={label}>Mensaje</label>
      </div>
    </MailForm>
  )
}

const ACTIVIDADES = [
  "Arte / Diseño", "Belleza / Bienestar", "Call Center / Atención al Cliente", "Ciencias sociales / Humanidades",
  "Comercial", "Compras / Cadena de Suministro", "Comunicaciones / Redacción", "Construcción / Arquitectura",
  "Contabilidad", "Deportes / Entretenimiento", "Derecho / Leyes", "Dirección / Gerencia", "Economía / Finanzas",
  "Educación / Investigación", "Electricidad / Electrónica", "Gastronomía / Restaurante", "Informática / Tecnología",
  "Ingeniería / Cumplimiento / Calidad", "Mecánica / Mantenimiento", "Medicina / Salud", "Mercadeo / Ventas",
  "Minería / Energía / Recursos Naturales", "Operaciones", "Producción / Manufactura / Industria",
  "Publicidad / Relaciones Públicas", "Recursos Humanos", "Seguros / Riesgos", "Servicio General / Limpieza / Seguridad",
  "Transporte / Carga", "Turismo / Hostelería", "Veterinaria / Agricultura", "Otros",
]

/** Selector propio (lista desplegable) para la actividad de interés. */
function ActivitySelect() {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", close)
    return () => {
      document.removeEventListener("mousedown", close)
      document.removeEventListener("keydown", close)
    }
  }, [open])

  return (
    <div ref={box} className="relative">
      <input name="actividad" required readOnly tabIndex={-1} value={value} aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-px w-px opacity-0" />
      <span className="pointer-events-none absolute left-0 top-1 text-xs font-bold text-ink-soft">Actividad de interés</span>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between border-b-2 bg-transparent px-0 pb-2 pt-6 text-left text-base font-semibold outline-none transition-colors focus:border-brand-deep ${open ? "border-brand-deep" : "border-line"} ${value ? "text-ink" : "text-ink-soft/70"}`}
      >
        <span>{value || "Seleccione una actividad"}</span>
        <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} fill="none" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul role="listbox" className="absolute left-0 right-0 z-20 mt-1 max-h-64 overflow-y-auto rounded-2xl border border-line bg-white py-2 shadow-lg">
          {ACTIVIDADES.map((a) => (
            <li key={a} role="option" aria-selected={a === value}>
              <button
                type="button"
                onClick={() => { setValue(a); setOpen(false) }}
                className={`w-full px-4 py-2 text-left text-[15px] font-semibold transition-colors hover:bg-brand-pale ${a === value ? "bg-brand-pale/60 text-brand-ink" : "text-ink"}`}
              >
                {a}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Bolsa de empleo: datos de la persona; el currículum lo adjunta ella en su correo. */
function JobForm() {
  return (
    <MailForm
      build={(d) => ({
        subject: `Bolsa de empleo: ${d.get("actividad")} — ${d.get("nombre")}`,
        body: `Nombre: ${d.get("nombre")}
Teléfono: ${d.get("telefono")}
Correo electrónico: ${d.get("correo")}
Actividad de interés: ${d.get("actividad")}

Adjunto mi currículum.`,
      })}
      note={
        <p className="mt-2 flex items-start gap-3 rounded-2xl border border-brand/40 bg-brand-pale/60 p-4 text-[15px] font-semibold leading-snug text-brand-ink">
          <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" aria-hidden="true">
            <path d="M21 11.5l-8.6 8.6a5 5 0 01-7.1-7.1l8.6-8.6a3.3 3.3 0 014.7 4.7l-8.6 8.6a1.7 1.7 0 01-2.4-2.4l7.9-7.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>
            Importante: adjunte su currículum en el correo antes de enviarlo (PDF, Word o imagen).
          </span>
        </p>
      }
    >
      <Field id="b-nombre" name="nombre" label="Nombre completo" max={80} auto="name" />
      <Field id="b-telefono" name="telefono" label="Teléfono" type="tel" max={20} auto="tel" />
      <Field id="b-correo" name="correo" label="Correo electrónico" type="email" max={100} auto="email" />
      <ActivitySelect />
    </MailForm>
  )
}

type Variant = "contacto" | "bolsa"

const PAGES: Record<Variant, { img: string; title: string; lead: string; formTitle: string; Form: () => ReactNode }> = {
  contacto: {
    img: contactImg,
    title: "Contáctenos",
    lead: "Estamos para colaborarle. Escríbanos y agende su cita.",
    formTitle: "Escríbanos",
    Form: ContactForm,
  },
  bolsa: {
    img: jobImg,
    title: "Bolsa de empleo",
    lead: "¿Busca trabajo? Déjenos sus datos y su currículum: le contactamos cuando haya una oportunidad para usted.",
    formTitle: "Envíe sus datos",
    Form: JobForm,
  },
}

/** /contacto y /bolsa-empleo: media sección con imagen y datos de GCM, media con el formulario. */
export function ContactPage({ variant = "contacto" }: { variant?: Variant }) {
  const page = PAGES[variant]
  return (
    <section className="grid min-h-svh lg:grid-cols-2">
      <div className="relative flex min-h-[26rem] flex-col justify-end overflow-hidden bg-forest px-5 pb-10 pt-32 text-white sm:px-10 sm:pb-14 lg:pt-40">
        <img src={page.img} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest via-forest/70 to-forest/40" />
        <Decor variant="hero" />
        <div className="relative max-w-md">
          <SectionTitle title={page.title} tone="dark" bar />
          <p className="mt-6 text-xl font-semibold leading-snug text-white/90">{page.lead}</p>
          <address className="mt-8 space-y-1.5 text-[15px] font-medium not-italic text-white/85">
            <p>{CONTACT_ADDRESS}</p>
            {CONTACT_PHONES.map((p) => (
              <p key={p.href}>
                <a href={p.href} className="transition-colors hover:text-brand">
                  {p.label}
                </a>
              </p>
            ))}
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-brand">
                {CONTACT_EMAIL}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="flex items-center bg-white px-5 py-12 sm:px-10 lg:pt-32">
        <Reveal className="mx-auto w-full max-w-md">
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-brand-ink sm:text-3xl">{page.formTitle}</h2>
          <page.Form />
        </Reveal>
      </div>
    </section>
  )
}
