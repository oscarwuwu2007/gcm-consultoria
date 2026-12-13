/**
 * Menú principal (escritorio y celular). Las categorías de Consultoría y Capacitación
 * salen solas de src/content/servicios.ts; para agregar un enlace nuevo, agréguelo aquí.
 */
import { CAPACITACION, CONSULTORIA } from "./servicios"

export type NavChild = { label: string; href: string; short?: string }
export type NavItem = { label: string; href: string; children?: NavChild[] }

export const NAV_ITEMS: NavItem[] = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Quiénes somos", href: "/#quienes-somos" },
  { label: "Consultoría", href: CONSULTORIA.path },
  { label: "Capacitación", href: CAPACITACION.path },
  { label: "Eventos corporativos", href: "/eventos-corporativos" },
  { label: "Bolsa de empleo", href: "/bolsa-empleo" },
]

export const NAV_CTA = { label: "Contáctenos" }
