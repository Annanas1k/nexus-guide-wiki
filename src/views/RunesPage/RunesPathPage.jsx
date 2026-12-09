'use client'

import { useParams, useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { useCatalogStore } from '@/stores/catalogStore'
import { RuneDetail } from '@/components/shared/rune/RuneDetail'
import { RuneNode } from '@/components/shared/rune/RuneNode'
import { getRunePathSlug, getRuneSlug, readRuneSlug, toRuneSlug } from './runeRoutes'

const PATH_COLORS = {
  8000: {
    accent: '#c8a84b',
    glow: 'rgba(200,168,75,0.3)',
    dim: 'rgba(200,168,75,0.12)',
    ring: '#c8a84b',
  },
  8100: {
    accent: '#d04455',
    glow: 'rgba(208,68,85,0.3)',
    dim: 'rgba(208,68,85,0.12)',
    ring: '#d04455',
  },
  8200: {
    accent: '#9b72e0',
    glow: 'rgba(155,114,224,0.3)',
    dim: 'rgba(155,114,224,0.12)',
    ring: '#9b72e0',
  },
  8400: { accent: '#4caa6e', glow: 'rgba(76,170,110,0.3)', dim: 'rgba(76,170,110,0.12)', ring: '#4caa6e' },
  8300: {
    accent: '#4abfcf',
    glow: 'rgba(74,191,207,0.3)',
    dim: 'rgba(74,191,207,0.12)',
    ring: '#4abfcf',
  },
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

  const color = path ? PATH_COLORS[path.id] || PATH_COLORS[8000] : PATH_COLORS[8000]

  if (loading)
    return (
      <div
        className="runes-loading"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          background: '#05070a',
          color: 'rgba(200,168,75,0.5)',
          fontSize: '11px',
          letterSpacing: '0.2em',
          gap: '14px',
          fontFamily: "'Syne', sans-serif",
        }}
      >
        <div className="runes-loading-bar" style={{ overflow: 'hidden' }} />
        <span>{t('catalog_loading', { defaultValue: 'LOADING...' })}</span>
      </div>
    )

  if (!path)
    return (
      <div
        className="runes-loading"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          background: '#05070a',
          color: 'rgba(200,168,75,0.5)',
          fontSize: '11px',
          letterSpacing: '0.2em',
          gap: '14px',
          fontFamily: "'Syne', sans-serif",
        }}
      >
        <span>{t('rune_path_not_found', { defaultValue: 'Path not found' })}</span>
      </div>
    )

  return (
    <div
      className="runepath-page"
      style={{ '--accent': color.accent, '--glow': color.glow, '--dim': color.dim }}
    >
      <style>{`
        .runepath-page {
          min-height: 100vh;
          background: #05070a;
          display: flex;
          flex-direction: column;
          font-family: 'Syne', 'Rajdhani', sans-serif;
        }

        /* ── TOP NAV ── */

        .runepath-back {
          border: 1px solid rgba(255,255,255,0.08);
          color: rgba(200,190,165,0.5);
          border-radius: 4px;
        }

        .runepath-back:hover {
          color: var(--accent);
          border-color: var(--accent);
        }

        .path-tab {
          display: flex;
          align-items: center;
          gap: 7px;
          background: none;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 6px;
          padding: 6px 14px;
          cursor: pointer;
          font-family: inherit;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(200,190,165,0.4);
          transition: all 0.2s;
        }

        .path-tab img {
          width: 20px;
          height: 20px;
          object-fit: contain;
          opacity: 0.5;
          transition: opacity 0.2s;
        }

        .path-tab:hover {
          color: rgba(200,190,165,0.8);
          border-color: rgba(255,255,255,0.15);
        }

        .path-tab:hover img { opacity: 0.8; }

        .path-tab.active {
          border-color: var(--accent);
          color: var(--accent);
          background: var(--dim);
        }

        .path-tab.active img { opacity: 1; }

        /* ── MAIN LAYOUT ── */

        /* ── TREE PANEL ── */

        .tree-path-ring {
          width: 60px;
          height: 60px;
        }

        .tree-path-ring img {
          width: 36px;
          height: 36px;
          object-fit: contain;
        }

        /* ── RUNE NODES ── */
        .rune-node {
          position: relative;
          cursor: pointer;
          transition: transform 0.2s cubic-bezier(0.34,1.56,0.64,1);
        }

        .rune-node:hover { transform: scale(1.12); }
        .rune-node.selected { transform: scale(1.08); }

        .rune-node-ring {
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0.45);
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          overflow: hidden;
        }

        .rune-node:hover .rune-node-ring,
        .rune-node.selected .rune-node-ring {
          border-color: var(--accent);
          box-shadow: 0 0 16px var(--glow);
          background: var(--dim);
        }

        .rune-node.keystone .rune-node-ring {
          width: 72px;
          height: 72px;
          border-radius: 50%;
        }

        .rune-node:not(.keystone) .rune-node-ring {
          width: 52px;
          height: 52px;
        }

        .rune-node.keystone .rune-node-img {
          width: 52px;
          height: 52px;
        }

        .rune-node:not(.keystone) .rune-node-img {
          width: 38px;
          height: 38px;
        }

        .rune-node-img {
          object-fit: cover;
          filter: brightness(0.7) saturate(0.7);
          transition: filter 0.2s;
        }

        .rune-node:hover .rune-node-img,
        .rune-node.selected .rune-node-img {
          filter: brightness(1.1) saturate(1.1);
        }

        .rune-node-pulse {
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1px solid var(--accent);
          opacity: 0.5;
          animation: pulse 1.8s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.12); opacity: 0; }
        }

        /* ── DETAIL PANEL ── */

        .rune-detail {
          max-width: 480px;
          animation: fadeUp 0.25s ease;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .rune-detail-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }

        .rune-detail-img-wrap {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 2px solid var(--accent);
          box-shadow: 0 0 28px var(--glow);
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0.5);
          flex-shrink: 0;
          overflow: hidden;
        }

        .rune-detail-img {
          width: 58px;
          height: 58px;
          object-fit: cover;
        }

        .rune-detail-path {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 6px;
          font-weight: 600;
        }

        .rune-detail-name {
          font-size: 24px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #e8e0cc;
        }

        .rune-detail-divider {
          height: 1px;
          margin-bottom: 20px;
          border: none;
        }

        .rune-detail-short {
          font-size: 13px;
          color: rgba(232,224,204,0.7);
          border-left: 2px solid;
          padding: 8px 14px;
          margin-bottom: 20px;
          font-style: italic;
          line-height: 1.6;
          background: rgba(255,255,255,0.02);
          border-radius: 0 4px 4px 0;
        }

        .rune-detail-desc {
          font-size: 14px;
          color: rgba(232,224,204,0.55);
          line-height: 1.75;
        }

        .rune-detail-desc p {
          margin: 0 0 12px;
        }

        .rune-detail-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          gap: 16px;
          opacity: 0.4;
        }

        .rune-detail-empty-text {
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(200,190,165,0.5);
        }

        /* ── LOADING ── */

        .runes-loading-bar {
          width: 160px;
          height: 1px;
          background: rgba(200,168,75,0.1);
          position: relative;
        }

        .runes-loading-bar::after {
          content: '';
          position: absolute;
          left: -60%;
          top: 0;
          width: 60%;
          height: 100%;
          background: linear-gradient(90deg, transparent, #c8a84b, transparent);
          animation: shimmer 1.2s ease-in-out infinite;
        }

        @keyframes shimmer { to { left: 100%; } }
      `}</style>

      {/* TOP NAV */}
      <div
        className="runepath-nav"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          padding: 'calc(var(--header-height) + 20px) 32px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <button
          className="runepath-back"
          style={{
            background: 'none',
            fontFamily: 'inherit',
            fontSize: '11px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            padding: '7px 14px',
            cursor: 'pointer',
            transition: 'color 0.15s, border-color 0.15s',
          }}
          onClick={() => router.push('/runes')}
        >
          ← {t('rune_paths', { defaultValue: 'Rune Paths' })}
        </button>
        <div
          className="runepath-path-tabs"
          style={{
            display: 'flex',
            gap: '10px',
            flex: '1',
            justifyContent: 'center',
          }}
        >
          {allPaths.map((p) => {
            const c = PATH_COLORS[p.id] || PATH_COLORS[8000]
            return (
              <button
                key={p.id}
                className={`path-tab${p.id === path.id ? ' active' : ''}`}
                style={
                  p.id === path.id
                    ? { '--accent': c.accent, '--glow': c.glow, '--dim': c.dim }
                    : {}
                }
                onClick={() => {
                  router.push(`/runes/${getRunePathSlug(p)}`)
                }}
              >
                <img src={`https://ddragon.leagueoflegends.com/cdn/img/${p.icon}`} alt={p.name} />
                {p.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* BODY */}
      <div className="runepath-body" style={{ display: 'flex', flex: '1', gap: 0 }}>
        {/* LEFT: TREE */}
        <div
          className="runepath-tree"
          style={{
            flex: '0 0 420px',
            padding: '40px 32px 40px 48px',
            borderRight: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            flexDirection: 'column',
            gap: 0,
          }}
        >
          <div
            className="tree-path-header"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '40px',
            }}
          >
            <div
              className="tree-path-ring"
              style={{
                borderRadius: '50%',
                border: '2px solid var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0,0,0,0.5)',
                boxShadow: '0 0 20px var(--glow)',
                flexShrink: 0,
              }}
            >
              <img src={`https://ddragon.leagueoflegends.com/cdn/img/${path.icon}`} alt={path.name} />
            </div>
            <div
              className="tree-path-name"
              style={{
                fontSize: '20px',
                fontWeight: '700',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
              }}
            >
              {path.name}
            </div>
          </div>

          {path.slots.map((slot, slotIdx) => (
            <div key={slotIdx}>
              {slotIdx > 0 && (
                <div
                  className="tree-connector"
                  style={{
                    width: '1px',
                    height: '28px',
                    background: 'linear-gradient(180deg, var(--accent), transparent)',
                    margin: '0 auto',
                    opacity: '0.2',
                  }}
                />
              )}
              <div
                className="tree-slot"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  marginBottom: '8px',
                  position: 'relative',
                }}
              >
                <div
                  className="tree-slot-label"
                  style={{
                    fontSize: '9px',
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.2)',
                    marginBottom: '4px',
                  }}
                >
                  {slotIdx === 0 ? 'Keystone' : `Slot ${slotIdx}`}
                </div>
                <div
                  className="tree-slot-runes"
                  style={{ display: 'flex', alignItems: 'center', gap: '16px' }}
                >
                  {slot.runes.map((rune) => (
                    <RuneNode
                      key={rune.id}
                      rune={rune}
                      isKeystone={slotIdx === 0}
                      color={color}
                      isSelected={selectedRune?.id === rune.id}
                      onClick={handleSelectRune}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT: DETAIL */}
        <div
          className="runepath-detail"
          style={{
            flex: '1',
            padding: '48px 48px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
          }}
        >
          <RuneDetail rune={selectedRune} path={path} color={color} />
        </div>
      </div>
    </div>
  )
}
