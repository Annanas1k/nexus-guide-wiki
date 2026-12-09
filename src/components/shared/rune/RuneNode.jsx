import { cn } from '@/lib/utils'

export const RuneNode = ({ rune, isKeystone, isSelected, onClick }) => (
  <button
    type="button"
    className="group relative cursor-pointer motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-safe:hover:scale-112 motion-safe:aria-pressed:scale-108 motion-safe:aria-pressed:hover:scale-108"
    aria-pressed={isSelected}
    onClick={() => onClick(rune)}
    title={rune.name}
  >
    <span
      className={cn(
        'flex items-center justify-center overflow-hidden rounded-full border-2 border-white/8 bg-black/45 transition-[border-color,box-shadow,background-color] duration-200',
        'group-hover:border-(--rune-accent) group-hover:bg-(--rune-accent)/12 group-hover:shadow-[0_0_16px_var(--rune-glow)]',
        'group-aria-pressed:border-(--rune-accent) group-aria-pressed:bg-(--rune-accent)/12 group-aria-pressed:shadow-[0_0_16px_var(--rune-glow)]',
        isKeystone ? 'size-[72px]' : 'size-[52px]',
      )}
    >
      <img
        src={`https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`}
        alt={rune.name}
        className={cn(
          'object-cover brightness-70 saturate-70 transition-[filter] duration-200',
          'group-hover:brightness-110 group-hover:saturate-110 group-aria-pressed:brightness-110 group-aria-pressed:saturate-110',
          isKeystone ? 'size-[52px]' : 'size-[38px]',
        )}
      />
    </span>
    {isSelected && (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-full border border-(--rune-accent)/50 motion-safe:animate-ping motion-safe:[animation-duration:1.8s]"
      />
    )}
  </button>
)
