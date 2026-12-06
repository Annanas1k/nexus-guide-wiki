import { StatRow } from './StatRow'
import { getChampSplash } from '../../utils/helpers'
import { useTranslation } from 'react-i18next'

export const ChampionDetailsInfo = ({ champion }) => {
  const { t } = useTranslation()

  const difficultyLabel =
    champion.info.difficulty < 4 ? 'low' : champion.info.difficulty < 8 ? 'medium' : 'high'

  return (
    <section
      className="champion-hero flex min-h-svh items-end"
      style={{
        position: 'relative',
        background: '#010a13',
        overflow: 'hidden',
      }}
    >
      {/* Background cu Parallax subtil și Overlay */}
      <div className="hero-video-bg absolute inset-0">
        <img
          src={getChampSplash(champion.id)}
          alt=""
          className="hero-img"
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top center',
            opacity: '0.5',
          }}
        />
        <div
          className="hero-mask"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 20% 50%, transparent 0%, rgba(1, 10, 19, 0.8) 70%, #010a13 100%)',
          }}
        ></div>
      </div>

      <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] relative z-2">
        <div className="flex flex-wrap -mx-3 [&>*]:px-3 items-end pt-[var(--header-height)] pb-12">
          {/* Partea Stângă: Lore & Main Titles */}
          <div className="w-full min-[992px]:w-7/12 mb-12 min-[992px]:mb-0">
            <div className="champion-header-content">
              <h2
                className="champion-title-top uppercase"
                style={{
                  color: '#c8a84b',
                  fontWeight: '800',
                  letterSpacing: '4px',
                  fontStyle: 'italic',
                  marginBottom: '5px',
                  fontSize: '1.2rem',
                }}
              >
                {champion.title}
              </h2>
              <h1
                className="champion-name-main uppercase"
                style={{
                  color: '#f0e6d2',
                  fontSize: '6rem',
                  fontWeight: '900',
                  lineHeight: '0.9',
                  letterSpacing: '-2px',
                  fontStyle: 'italic',
                  marginBottom: '20px',
                }}
              >
                {champion.name}
              </h1>

              <div
                className="divider-gold mb-6"
                style={{
                  width: '100px',
                  height: '3px',
                  background: '#c8a84b',
                  boxShadow: '0 0 15px #c8a84b',
                }}
              ></div>

              <p
                className="champion-lore-text"
                style={{
                  color: '#a09b8c',
                  maxWidth: '550px',
                  lineHeight: '1.7',
                  fontSize: '1.2rem',
                }}
              >
                {champion.lore}
              </p>

              <div className="flex items-center gap-6 mt-12">
                {/* Role Card */}
                <div
                  className="stat-box"
                  style={{
                    background: 'rgba(1, 10, 19, 0.6)',
                    border: '1px solid rgba(200, 168, 75, 0.2)',
                    padding: '10px 20px',
                    minWidth: '150px',
                    textAlign: 'left',
                  }}
                >
                  <span
                    className="stat-box-label"
                    style={{
                      display: 'block',
                      fontSize: '0.65rem',
                      color: '#555',
                      textTransform: 'uppercase',
                      fontWeight: '800',
                      letterSpacing: '1px',
                    }}
                  >
                    {t('role_stats')}
                  </span>
                  <span
                    className="stat-box-value"
                    style={{
                      color: '#c8a84b',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      fontSize: '0.9rem',
                    }}
                  >
                    {champion.tags.join(' / ')}
                  </span>
                </div>

                {/* Difficulty Card */}
                <div
                  className="stat-box"
                  style={{
                    background: 'rgba(1, 10, 19, 0.6)',
                    border: '1px solid rgba(200, 168, 75, 0.2)',
                    padding: '10px 20px',
                    minWidth: '150px',
                    textAlign: 'left',
                  }}
                >
                  <span
                    className="stat-box-label"
                    style={{
                      display: 'block',
                      fontSize: '0.65rem',
                      color: '#555',
                      textTransform: 'uppercase',
                      fontWeight: '800',
                      letterSpacing: '1px',
                    }}
                  >
                    {t('difficulty_stats')}
                  </span>
                  <span
                    className="stat-box-value"
                    style={{
                      color: '#c8a84b',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      fontSize: '0.9rem',
                    }}
                  >
                    {t(`difficulty_${difficultyLabel}`, { defaultValue: difficultyLabel.toUpperCase() })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Partea Dreaptă: Stats Panel */}
          <div className="w-full min-[992px]:w-4/12 min-[992px]:ml-[8.333333333333332%]">
            <div
              className="stats-panel-hex"
              style={{
                background: 'rgba(1, 10, 19, 0.8)',
                borderTop: '2px solid #c8a84b',
                padding: '30px',
                backdropFilter: 'blur(10px)',
              }}
            >
              <h6
                className="stats-panel-title"
                style={{
                  color: '#f0e6d2',
                  letterSpacing: '3px',
                  fontWeight: '800',
                  marginBottom: '25px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span
                  className="title-decor"
                  style={{ width: '4px', height: '15px', background: '#c8a84b' }}
                ></span>
                {t('champion_stats', { defaultValue: 'CHAMPION STATS' })}
              </h6>
              <div className="stats-rows">
                <StatRow label={t('stat_attack', { defaultValue: 'Attack' })} value={champion.info.attack} />
                <StatRow label={t('stat_defense', { defaultValue: 'Defense' })} value={champion.info.defense} />
                <StatRow label={t('stat_magic', { defaultValue: 'Magic' })} value={champion.info.magic} />
                <StatRow label={t('difficulty_label', { defaultValue: 'Difficulty' })} value={champion.info.difficulty} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
