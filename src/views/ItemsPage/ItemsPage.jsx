'use client'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useMemo, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useCompactLayout } from '@/hooks/useCompactLayout'
import { useCatalogResource } from '@/hooks/useCatalogResource'
import { ItemSidebar } from '@/components/shared/items/ItemSidebar'
import { ItemSectionAccordion } from '@/components/shared/items/ItemSectionAccordion'
import { useTranslation } from 'react-i18next'

import { useCatalogSearchParams } from '../../hooks/useCatalogSearchParams'

export const ItemsPage = () => {
  const { t } = useTranslation()
  const compact = useCompactLayout()
  const { data, loading, version, error, reload } = useCatalogResource('items')
  const { items, itemTree } = data ?? {}
  const { section } = useParams()
  const router = useRouter()
  const [searchParams, setSearchParams] = useCatalogSearchParams()

  const search = searchParams.get('q') || ''
  const sort = searchParams.get('sort') || 'gold'
  const selectedTags = useMemo(() => {
    const raw = searchParams.get('tags')
    return raw ? new Set(raw.split(',').filter(Boolean)) : new Set()
  }, [searchParams])

  const setSearch = useCallback(
    (val) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        if (val) next.set('q', val)
        else next.delete('q')
        return next
      })
    },
    [setSearchParams],
  )

  const setSort = useCallback(
    (val) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        next.set('sort', val)
        return next
      })
    },
    [setSearchParams],
  )

  const onTagToggle = useCallback(
    (tag) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        const current = new Set((prev.get('tags') || '').split(',').filter(Boolean))
        if (current.has(tag)) current.delete(tag)
        else current.add(tag)
        if (current.size > 0) next.set('tags', [...current].join(','))
        else next.delete('tags')
        return next
      })
    },
    [setSearchParams],
  )

  const onClear = useCallback(() => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.delete('tags')
      return next
    })
  }, [setSearchParams])

  const allItemsArray = useMemo(() => {
    if (!items || typeof items !== 'object') return []
    const all = Object.entries(items).map(([id, data]) => ({ id, ...data }))
    const byName = new Map()
    for (const item of all) {
      const existing = byName.get(item.name)
      if (!existing || (item.gold?.total ?? 0) > (existing.gold?.total ?? 0)) {
        byName.set(item.name, item)
      }
    }
    return [...byName.values()]
  }, [items])

  // Lookup map cu TOATE itemele (inclusiv componentele) dupa ID — pentru recipe tree
  const allItemsMap = useMemo(() => {
    if (!items || typeof items !== 'object') return {}
    return items
  }, [items])

  const filteredItems = useMemo(() => {
    let result = allItemsArray.filter((item) => item.gold?.purchasable)

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (item) => item.name?.toLowerCase().includes(q) || item.plaintext?.toLowerCase().includes(q),
      )
    }

    if (selectedTags.size > 0) {
      result = result.filter((item) =>
        [...selectedTags].some((tag) => item.tags?.some((t) => t.toUpperCase() === tag.toUpperCase())),
      )
    }

    if (sort === 'gold') {
      result = [...result].sort((a, b) => (a.gold?.total ?? 0) - (b.gold?.total ?? 0))
    } else if (sort === 'gold-desc') {
      result = [...result].sort((a, b) => (b.gold?.total ?? 0) - (a.gold?.total ?? 0))
    } else if (sort === 'name') {
      result = [...result].sort((a, b) => a.name?.localeCompare(b.name))
    }

    return result
  }, [allItemsArray, search, selectedTags, sort])

  const sectionsWithItems = useMemo(() => {
    if (!itemTree || itemTree.length === 0) return []
    const assignedIds = new Set()
    return itemTree.map((cat) => {
      const sectionItems = filteredItems.filter((item) => {
        if (assignedIds.has(item.id)) return false
        const matches = cat.tags.some((tag) => item.tags?.some((t) => t.toUpperCase() === tag.toUpperCase()))
        if (matches) assignedIds.add(item.id)
        return matches
      })
      return { ...cat, items: sectionItems }
    })
  }, [itemTree, filteredItems])

  const activeSection = section?.toLowerCase() || null

  const handleSectionClick = (header) => {
    const slug = header.toLowerCase()
    const nextPath = activeSection === slug ? '/items' : `/items/${encodeURIComponent(slug)}`
    const query = compact ? searchParams.toString() : ''
    const href = query ? `${nextPath}?${query}` : nextPath
    const options = compact ? { scroll: false } : undefined
    if (activeSection === slug) router.replace(href, options)
    else router.push(href, options)
  }

  if (loading && !data)
    return (
      <div
        role="status"
        className="flex h-screen flex-col items-center justify-center gap-4 bg-[#040404] text-[13px] tracking-[0.15em] text-[#c8aa55]/60"
      >
        <Skeleton className="h-0.5 w-[200px] rounded-sm bg-[#c8aa55]/40" />
        <span>{t('catalog_loading', { defaultValue: 'LOADING DATA...' })}</span>
      </div>
    )

  if (error && !data) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-[#040404] text-[#f0e6d2]">
        <p role="alert">{t('catalog_unavailable')}</p>
        <button type="button" onClick={reload} className="underline focus-visible:outline">
          {t('catalog_retry')}
        </button>
      </div>
    )
  }

  return (
    <div
      className="items-page"
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#040404',
        fontFamily: "'Syne', 'Rajdhani', sans-serif",
      }}
    >
      <style>{`
        .items-search-wrap {
          position: relative;
        }

        .items-search-wrap svg {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          opacity: 0.4;
        }

        .items-search {
          border: 1px solid rgba(200,170,85,0.2);
          border-radius: 6px;
          color: #e8e0cc;
        }

        .items-search::placeholder { color: rgba(200,170,85,0.35); }
        .items-search:focus { border-color: rgba(200,170,85,0.5); }

      `}</style>

      <div
        className="items-sidebar-col"
        style={{
          width: '220px',
          flexShrink: 0,
          borderRight: '1px solid rgba(200,170,85,0.15)',
          padding: '28px 0 28px 0',
          position: 'sticky',
          top: 'var(--header-height)',
          height: 'calc(100dvh - var(--header-height))',
          overflowY: 'auto',
        }}
      >
        <ItemSidebar selectedTags={selectedTags} onTagToggle={onTagToggle} onClear={onClear} />
      </div>

      <div className="items-main" style={{ flex: '1', padding: 'calc(var(--header-height) + 28px) 32px 28px', overflow: 'hidden' }}>
        <div
          className="items-topbar"
          style={{
            display: 'flex',
            gap: '12px',
            marginBottom: '28px',
            alignItems: 'center',
          }}
        >
          <div className="items-search-wrap" style={{ flex: '1' }}>
            <svg width="14" height="14" fill="none" stroke="#c8aa55" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <Input
              className="items-search h-auto"
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.04)',
                padding: '9px 14px 9px 38px',
                fontSize: '13px',
                fontFamily: 'inherit',
                letterSpacing: '0.03em',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              type="search"
              aria-label={t('item_search')}
              placeholder={t('item_search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button type="button" variant="outline" className="mobile-item-filters hidden">
                {t('item_filters')}{selectedTags.size > 0 ? ` (${selectedTags.size})` : ''}
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" aria-describedby={undefined} className="mobile-item-filter-sheet">
              <SheetTitle>{t('item_filters')}</SheetTitle>
              <ItemSidebar selectedTags={selectedTags} onTagToggle={onTagToggle} onClear={onClear} />
            </SheetContent>
          </Sheet>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger
              className="sort-select h-auto"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(200,170,85,0.2)',
                borderRadius: '6px',
                color: '#c8aa55',
                padding: '9px 12px',
                fontSize: '12px',
                fontFamily: 'inherit',
                letterSpacing: '0.08em',
                outline: 'none',
                cursor: 'pointer',
              }}
              aria-label={t('name_sort')}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="gold">{t('gold_sort')} ↑</SelectItem>
                <SelectItem value="gold-desc">{t('gold_sort')} ↓</SelectItem>
                <SelectItem value="name">{t('name_sort')}</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div>
          {sectionsWithItems.map((cat) => (
            <ItemSectionAccordion
              key={cat.header}
              section={cat}
              version={version}
              isOpen={activeSection === cat.header.toLowerCase()}
              onToggle={() => handleSectionClick(cat.header)}
              allItemsMap={allItemsMap}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
