

const cleanHtml = (html) => {
  if (!html) return ''
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?[^>]+(>|$)/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export const RuneDetail = ({ rune, path }) => {
  if (!rune) return (
    <div className="flex h-full flex-col items-center justify-center gap-4 opacity-40">
      <img
        src={`https://ddragon.leagueoflegends.com/cdn/img/${path.icon}`}
        alt={path.name}
        className="size-12 object-contain opacity-20"
      />
      <div className="text-xs tracking-[0.12em] text-[#c8bea5]/50 uppercase">
        Select a rune to see details
      </div>
    </div>
  )

  const desc = cleanHtml(rune.longDesc || rune.shortDesc || '')
  const paragraphs = desc.split('\n').filter(Boolean)

  return (
    <div className="max-w-[480px] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-250" key={rune.id}>
      <div className="mb-6 flex items-center gap-5">
        <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-(--rune-accent) bg-black/50 shadow-[0_0_28px_var(--rune-glow)]">
          <img
            src={`https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`}
            alt={rune.name}
            className="size-[58px] object-cover"
          />
        </div>
        <div>
          <div className="mb-1.5 text-[10px] font-semibold tracking-[0.2em] text-(--rune-accent) uppercase">
            {path.name}
          </div>
          <div className="text-2xl font-bold tracking-[0.08em] text-[#e8e0cc] uppercase">{rune.name}</div>
        </div>
      </div>

      <div className="mb-5 h-px bg-linear-to-r from-(--rune-accent)/38 to-transparent" />

      {rune.shortDesc && (
        <div className="mb-5 rounded-r-sm border-l-2 border-(--rune-accent)/31 bg-white/2 px-3.5 py-2 text-[13px] leading-[1.6] text-[#e8e0cc]/70 italic">
          {cleanHtml(rune.shortDesc)}
        </div>
      )}

      <div className="text-sm leading-[1.75] text-[#e8e0cc]/55">
        {paragraphs.map((p, i) => (
          <p key={i} className="mb-3">{p}</p>
        ))}
      </div>
    </div>
  )
}
