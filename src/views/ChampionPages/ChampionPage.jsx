'use client'

import { Input } from '@/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useMemo } from 'react'
import { useCatalogStore } from '@/stores/catalogStore'
import { ChampionCard } from '@/components/shared/champion/ChampionCard'
import { ChampionSkeleton } from '../../components/shared/skeletons/ChampionSkeleton'
import { useCatalogSearchParams } from '../../hooks/useCatalogSearchParams'
import { useStoredPreference } from '../../hooks/useStoredPreference'
import roles from '../../data/roles.json'
import { ChampionListItem } from '@/components/shared/champion/ChampionListItem'
import { useTranslation } from 'react-i18next'
import { FaThLarge, FaList } from 'react-icons/fa'

export const ChampionPage = () => {
  const { t } = useTranslation()
  const champions = useCatalogStore(state => state.champions)
  const loading = useCatalogStore(state => state.loading)
  const version = useCatalogStore(state => state.version)
  const [searchParams, setSearchParams] = useCatalogSearchParams()

  const [viewMode, setViewMode] = useStoredPreference('viewMode', 'grid')

  const query = searchParams.get('search') || ''
  const activeRole = searchParams.get('role') || 'All'

  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams)
    if (value === 'All' && key === 'role') {
      newParams.delete('role')
    } else {
      newParams.set(key, value)
    }
    setSearchParams(newParams)
  }

  const filteredChampions = useMemo(() => {
    return champions.filter((champ) => {
      const matchesSearch = champ.name.toLowerCase().includes(query.toLowerCase())
      const matchesRole = activeRole === 'All' || champ.tags.includes(activeRole)
      return matchesSearch && matchesRole
    })
  }, [champions, query, activeRole])

  const renderedChampions = useMemo(() => {
    return filteredChampions.map((champ) =>
      viewMode === 'grid' ? (
        <div className="min-w-0" key={champ.id}>
          <ChampionCard champion={champ} />
        </div>
      ) : (
        <ChampionListItem key={champ.id} champion={champ} version={version} />
      ),
    )
  }, [version, filteredChampions, viewMode])

  const handleViewChange = (mode) => {
    setViewMode(mode)
  }

  return (
    <div
      className="champion-page-container"
      style={{ background: '#010a13', minHeight: '100vh', color: '#f0e6d2' }}
    >
      {/* Header Section */}
      <header
        className="champion-page-header"
        style={{
          background: 'linear-gradient(to bottom, #0a1428 0%, #010a13 100%)',
          padding: 'calc(var(--header-height) + 24px) 0 30px',
          borderBottom: '1px solid #1e2328',
        }}
      >
        <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
          <h1
            className="page-title uppercase"
            style={{
              fontSize: '3rem',
              fontWeight: '900',
              color: '#c8a84b',
              letterSpacing: '5px',
              fontStyle: 'italic',
              textAlign: 'center',
              marginBottom: '40px',
            }}
          >
            {t('page_champions_title')}
          </h1>

          {/* Toolbar: Search & View Toggle */}
          <div
            className="champion-toolbar"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '30px',
              gap: '20px',
            }}
          >
            <div className="search-wrapper" style={{ flexGrow: '1' }}>
              <Input
                type="search"
                aria-label={t('search_placeholder')}
                className="lol-search-input h-auto"
                style={{
                  width: '100%',
                  background: 'rgba(0,0,0,0.5)',
                  padding: '12px 20px',
                  color: '#f0e6d2',
                  transition: '0.3s',
                }}
                placeholder={t('search_placeholder')}
                value={query}
                onChange={(e) => updateFilter('search', e.target.value)}
              />
            </div>

            <ToggleGroup
              type="single"
              value={viewMode}
              onValueChange={(mode) => {
                if (mode) handleViewChange(mode)
              }}
              aria-label="Champion view"
              spacing={0}
              className="view-toggle-group border border-[#1e2328]"
            >
              <ToggleGroupItem
                value="grid"
                aria-label="Grid"
                className="view-btn h-auto rounded-none"
                style={{ border: 'none', padding: '12px 18px', transition: '0.3s' }}
              >
                <FaThLarge />
              </ToggleGroupItem>
              <ToggleGroupItem
                value="list"
                aria-label="List"
                className="view-btn h-auto rounded-none"
                style={{ border: 'none', padding: '12px 18px', transition: '0.3s' }}
              >
                <FaList />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          <ToggleGroup
            type="single"
            value={activeRole}
            onValueChange={(role) => {
              if (role) updateFilter('role', role)
            }}
            aria-label={t('role_stats')}
            className="mx-auto w-full flex-wrap justify-center gap-[15px]"
          >
            <ToggleGroupItem
              value="All"
              className="role-item h-auto rounded-none px-4 py-2 text-[0.8rem] font-extrabold tracking-[1px] uppercase"
            >
              {t('role_all')}
            </ToggleGroupItem>
            {roles.map((role) => (
              <ToggleGroupItem
                key={role.id}
                value={role.slug}
                className="role-item h-auto gap-2.5 rounded-none px-4 py-2 text-[0.8rem] font-extrabold tracking-[1px] uppercase"
              >
                <img src={role.iconUrl} alt="" className="size-6 brightness-[0.8]" />
                {t(`role_name_${role.id}`)}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </header>

      {/* Content Grid */}
      <main className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] py-12">
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-2 gap-6 min-[768px]:grid-cols-3 min-[992px]:grid-cols-4 min-[1200px]:grid-cols-5'
              : 'list-view-container'
          }
        >
          {loading
            ? Array(15)
                .fill(0)
                .map((_, i) => <ChampionSkeleton key={i} />)
            : renderedChampions}
        </div>
      </main>

      <style>{`
                .lol-search-input {
                    border: 1px solid #1e2328;
                }
                .lol-search-input:focus {
                    outline: none;
                    border-color: #c8a84b;
                    box-shadow: 0 0 10px rgba(200, 168, 75, 0.2);
                }
                .view-btn {
                    background: transparent;
                    color: #a09b8c;
                }
                .view-btn[data-state="on"] {
                    background: #c8a84b;
                    color: #010a13;
                }
                .role-item {
                    border: 1px solid transparent;
                    opacity: 0.6;
                }
                .role-item[data-state="on"] {
                    opacity: 1;
                    border-bottom: 2px solid #c8a84b;
                    background: rgba(200, 168, 75, 0.05);
                }
                .list-view-container {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }
            `}</style>
    </div>
  )
}
