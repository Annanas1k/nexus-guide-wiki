'use client'

import { useRouter } from 'next/navigation'
import { useCatalogStore } from '@/stores/catalogStore'
import { useTranslation } from 'react-i18next'
import { LoadingSpinner } from '../NotFound/LoadingSpinner'
import { getRunePathSlug } from './runeRoutes'

const PATH_SUBTITLES = {
  8000: 'Become a legend',
  8100: 'Hunt and eliminate prey',
  8200: 'Unleash destruction',
  8400: 'Live forever',
  8300: 'Outwit mere mortals',
}

const PATH_COLORS = {
  8000: { accent: '#c8a84b', glow: 'rgba(200,168,75,0.25)', bg: 'rgba(200,168,75,0.06)' },
  8100: { accent: '#c0374a', glow: 'rgba(192,55,74,0.25)', bg: 'rgba(192,55,74,0.06)' },
  8200: { accent: '#7b57cc', glow: 'rgba(123,87,204,0.25)', bg: 'rgba(123,87,204,0.06)' },
  8400: { accent: '#4caa6e', glow: 'rgba(76,170,110,0.25)', bg: 'rgba(76,170,110,0.06)' },
  8300: { accent: '#4abfcf', glow: 'rgba(74,191,207,0.25)', bg: 'rgba(74,191,207,0.06)' },
}

export const RunesPage = () => {
  const paths = useCatalogStore(state => state.runes)
  const loading = useCatalogStore(state => state.loading)
  const router = useRouter()
  const { t } = useTranslation()

  if (loading) return <LoadingSpinner />

  return (
    <div
      className="runes-overview"
      style={{
        minHeight: '100vh',
        background: '#05070a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'calc(var(--header-height) + 20px) 24px 60px',
        fontFamily: "'Syne', 'Rajdhani', sans-serif",
      }}
    >
      <style>{`

        .runes-heading {
          color: #e8e0cc;
        }

        .runes-heading span {
          color: #c8a84b;
        }

        .path-card {
          width: 190px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 10px;
          padding: 32px 20px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1),
                      border-color 0.25s, background 0.25s, box-shadow 0.25s;
          position: relative;
          overflow: hidden;
        }

        .path-card::before {
          content: '';
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.25s;
        }

        .path-card:hover {
          transform: translateY(-6px);
        }

        .path-icon-ring {
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.1);
        }

        .path-card:hover .path-icon-ring {
          border-color: var(--accent);
          box-shadow: 0 0 24px var(--glow), inset 0 0 12px rgba(0,0,0,0.5);
        }

        .path-icon {
          filter: brightness(0.75) saturate(0.8);
        }

        .path-card:hover .path-icon {
          filter: brightness(1.1) saturate(1.1);
        }

        .path-name {
          color: #c8bfa0;
        }

        .path-card:hover .path-name {
          color: var(--accent);
        }

        .path-keystone-img {
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.1);
        }

        .path-card:hover .path-keystone-img {
          border-color: var(--accent);
          box-shadow: 0 0 8px var(--glow);
        }

        .path-divider {
          opacity: 0;
        }

        .path-card:hover .path-divider {
          opacity: 1;
        }

        .runes-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh;
          background: #05070a;
          color: rgba(200,168,75,0.5);
          font-size: 12px;
          letter-spacing: 0.2em;
          gap: 16px;
          font-family: 'Syne', sans-serif;
        }

        .runes-loading-bar {
          width: 180px;
          height: 1px;
          background: rgba(200,168,75,0.1);
          position: relative;
          overflow: hidden;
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

      <div
        className="runes-title"
        style={{
          fontSize: '11px',
          letterSpacing: '0.35em',
          color: 'rgba(200,168,75,0.5)',
          textTransform: 'uppercase',
          marginBottom: '8px',
          textAlign: 'center',
        }}
      >
        {t('runes_title')}
      </div>
      <div
        className="runes-heading"
        style={{
          fontSize: '32px',
          fontWeight: '700',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          textAlign: 'center',
          marginBottom: '64px',
        }}
      >
        {t('runes_path_start')} <span>{t('runes_path_accent')}</span>
      </div>

      <div
        className="runes-paths"
        style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          maxWidth: '1100px',
        }}
      >
        {paths.map((path) => {
          const color = PATH_COLORS[path.id] || PATH_COLORS[8000]
          const keystones = path.slots[0]?.runes || []
          return (
            <div
              key={path.id}
              className="path-card"
              style={{
                '--accent': color.accent,
                '--glow': color.glow,
              }}
              onClick={() => router.push(`/runes/${getRunePathSlug(path)}`)}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = color.bg
                e.currentTarget.style.borderColor = color.accent + '40'
                e.currentTarget.style.boxShadow = `0 16px 48px ${color.glow}`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div
                className="path-icon-ring"
                style={{
                  width: '88px',
                  height: '88px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  background: 'rgba(0,0,0,0.4)',
                  transition: 'border-color 0.25s, box-shadow 0.25s',
                  position: 'relative',
                  zIndex: '1',
                }}
              >
                <img
                  className="path-icon"
                  style={{
                    width: '52px',
                    height: '52px',
                    objectFit: 'contain',
                    transition: 'filter 0.25s',
                  }}
                  src={`https://ddragon.leagueoflegends.com/cdn/img/${path.icon}`}
                  alt={path.name}
                />
              </div>

              <div
                className="path-name"
                style={{
                  fontSize: '13px',
                  fontWeight: '700',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                  textAlign: 'center',
                  position: 'relative',
                  zIndex: '1',
                  transition: 'color 0.25s',
                }}
              >
                {path.name}
              </div>
              <div
                className="path-subtitle"
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.08em',
                  color: 'rgba(200,190,165,0.35)',
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  position: 'relative',
                  zIndex: '1',
                  marginBottom: '24px',
                }}
              >
                {t(`rune_subtitle_${path.id}`, { defaultValue: PATH_SUBTITLES[path.id] || '' })}
              </div>

              <div
                className="path-divider"
                style={{
                  width: '40px',
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
                  margin: '0 auto 20px',
                  transition: 'opacity 0.25s',
                  position: 'relative',
                  zIndex: '1',
                }}
              />

              <div
                className="path-keystones"
                style={{
                  display: 'flex',
                  gap: '8px',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  position: 'relative',
                  zIndex: '1',
                }}
              >
                {keystones.map((rune) => (
                  <img
                    key={rune.id}
                    className="path-keystone-img"
                    style={{
                      width: '34px',
                      height: '34px',
                      objectFit: 'cover',
                      background: 'rgba(0,0,0,0.3)',
                      transition: 'border-color 0.2s, box-shadow 0.2s',
                    }}
                    src={`https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`}
                    alt={rune.name}
                    title={rune.name}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
