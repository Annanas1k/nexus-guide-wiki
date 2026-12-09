'use client'

import { useParams, useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { useCatalogStore } from '@/stores/catalogStore'
import { cn } from '@/lib/utils'
import { RuneDetail } from '@/components/shared/rune/RuneDetail'
import { RuneNode } from '@/components/shared/rune/RuneNode'
import { getRunePathSlug, getRuneSlug, readRuneSlug, toRuneSlug } from './runeRoutes'

const PATH_COLORS = {
  8000: '[--rune-accent:#c8a84b]',
  8100: '[--rune-accent:#d04455]',
  8200: '[--rune-accent:#9b72e0]',
  8400: '[--rune-accent:#4caa6e]',
  8300: '[--rune-accent:#4abfcf]',
}

export const RunePathPage = () => {
  const { pathId, runeName } = useParams()
  const router = useRouter()
  const { t } = useTranslation()
  const allPaths = useCatalogStore(state => state.runes)
  const loading = useCatalogStore(state => state.loading)
  const pathSlug = readRuneSlug(pathId)
  const runeSlug = readRuneSlug(runeName)
  const path = allPaths.find((p) =>
    getRunePathSlug(p) === pathSlug || String(p.id) === pathSlug || toRuneSlug(p.name) === pathSlug,
  )
  const selectedRune =
    path?.slots
      .flatMap((slot) => slot.runes)
      .find((rune) => getRuneSlug(rune) === runeSlug) ?? null

  const handleSelectRune = (rune) => {
    router.replace(`/runes/${getRunePathSlug(path)}/${getRuneSlug(rune)}`, { scroll: false })
  }

  if (loading || !path) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-3.5 bg-[#05070a] font-[Syne,sans-serif] text-[11px] tracking-[0.2em] text-[#c8a84b]/50">
        {loading && (
          <div className="h-px w-40 bg-[#c8a84b] motion-safe:animate-pulse" aria-hidden="true" />
        )}
        <span>
          {loading
            ? t('catalog_loading', { defaultValue: 'LOADING...' })
            : t('rune_path_not_found', { defaultValue: 'Path not found' })}
        </span>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex min-h-screen flex-col bg-[#05070a] font-[Syne,Rajdhani,sans-serif]',
        '[--rune-glow:color-mix(in_srgb,var(--rune-accent)_30%,transparent)]',
        PATH_COLORS[path.id] || PATH_COLORS[8000],
      )}
    >
      <div className="flex items-center gap-4 border-b border-white/5 px-8 pb-5 pt-[calc(var(--header-height)+20px)]">
        <button
          type="button"
          className="cursor-pointer rounded-sm border border-white/8 px-3.5 py-[7px] text-[11px] tracking-[0.12em] text-[#c8bea5]/50 uppercase transition-colors hover:border-(--rune-accent) hover:text-(--rune-accent)"
          onClick={() => router.push('/runes')}
        >
          ← {t('rune_paths', { defaultValue: 'Rune Paths' })}
        </button>
        <div className="flex flex-1 justify-center gap-2.5">
          {allPaths.map((entry) => {
            const active = entry.id === path.id

            return (
              <button
                key={entry.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group flex cursor-pointer items-center gap-[7px] rounded-md border px-3.5 py-1.5 text-[11px] tracking-[0.1em] uppercase transition-colors duration-200',
                  active
                    ? 'border-(--rune-accent) bg-(--rune-accent)/12 text-(--rune-accent)'
                    : 'border-white/6 text-[#c8bea5]/40 hover:border-white/15 hover:text-[#c8bea5]/80',
                )}
                onClick={() => router.push(`/runes/${getRunePathSlug(entry)}`)}
              >
                <img
                  className={cn('size-5 object-contain transition-opacity duration-200', !active && 'opacity-50 group-hover:opacity-80')}
                  src={`https://ddragon.leagueoflegends.com/cdn/img/${entry.icon}`}
                  alt=""
                />
                {entry.name}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-1">
        <div className="flex shrink-0 basis-[420px] flex-col border-r border-white/5 py-10 pr-8 pl-12">
          <div className="mb-10 flex items-center gap-4">
            <div className="flex size-[60px] shrink-0 items-center justify-center rounded-full border-2 border-(--rune-accent) bg-black/50 shadow-[0_0_20px_var(--rune-glow)]">
              <img
                className="size-9 object-contain"
                src={`https://ddragon.leagueoflegends.com/cdn/img/${path.icon}`}
                alt=""
              />
            </div>
            <div className="text-xl font-bold tracking-[0.15em] text-(--rune-accent) uppercase">
              {path.name}
            </div>
          </div>

          {path.slots.map((slot, slotIdx) => (
            <div key={slotIdx}>
              {slotIdx > 0 && (
                <div className="mx-auto h-7 w-px bg-linear-to-b from-(--rune-accent) to-transparent opacity-20" />
              )}
              <div className="mb-2 flex flex-col gap-4">
                <div className="text-[9px] tracking-[0.25em] text-white/20 uppercase">
                  {slotIdx === 0 ? 'Keystone' : `Slot ${slotIdx}`}
                </div>
                <div className="flex items-center gap-4">
                  {slot.runes.map((rune) => (
                    <RuneNode
                      key={rune.id}
                      rune={rune}
                      isKeystone={slotIdx === 0}
                      isSelected={selectedRune?.id === rune.id}
                      onClick={handleSelectRune}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-1 items-start p-12">
          <RuneDetail rune={selectedRune} path={path} />
        </div>
      </div>
    </div>
  )
}
