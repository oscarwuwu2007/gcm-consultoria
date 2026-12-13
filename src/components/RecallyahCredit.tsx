export function RecallyahCredit() {
  return (
    <a
      href="https://oscar-wu.vercel.app/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hecho por oscarteam: ver portafolio"
      className="credit-pill inline-flex w-fit text-xs font-medium"
    >
      <span className="credit-pill__inner">
        <span aria-hidden="true" className="text-brand">&lt;/&gt;</span>
        <span>
          Hecho por <span className="font-bold text-brand">oscarteam</span>
        </span>
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-brand" fill="none" aria-hidden="true">
          <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  )
}
