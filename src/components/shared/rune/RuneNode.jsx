import Link from 'next/link'
import { cn } from '@/lib/utils'

export const RuneNode = ({ rune, isKeystone, isSelected, href, onNavigate }) => (
  <Link
    href={href}
    prefetch={false}
    onNavigate={onNavigate}
    className={cn(
      'group block rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--rune-accent)',
      'motion-safe:transition-[scale,translate] motion-safe:duration-200 motion-safe:ease-out',
      isSelected ? 'motion-safe:scale-105' : 'motion-safe:hover:-translate-y-0.5',
    )}
    aria-current={isSelected ? 'true' : undefined}
    title={rune.name}
  >
    <span
      className={cn(
        'rune-node-icon flex items-center justify-center overflow-hidden rounded-full border-2 border-white/8 bg-black/45 motion-safe:transition-[border-color,box-shadow,background-color] motion-safe:duration-200',
        'group-hover:border-(--rune-accent) group-hover:bg-(--rune-accent)/12 group-hover:shadow-[0_0_16px_var(--rune-glow)]',
        'group-aria-[current=true]:border-(--rune-accent) group-aria-[current=true]:bg-(--rune-accent)/12 group-aria-[current=true]:shadow-[0_0_16px_var(--rune-glow)]',
        isKeystone ? 'rune-node-keystone size-[72px]' : 'size-[52px]',
      )}
    >
      <img
        src={`https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`}
        alt={rune.name}
        className={cn(
          'object-cover brightness-70 saturate-70 motion-safe:transition-[filter] motion-safe:duration-200',
          'group-hover:brightness-110 group-hover:saturate-110 group-aria-[current=true]:brightness-110 group-aria-[current=true]:saturate-110',
          isKeystone ? 'size-[52px]' : 'size-[38px]',
        )}
      />
    </span>
  </Link>
)
