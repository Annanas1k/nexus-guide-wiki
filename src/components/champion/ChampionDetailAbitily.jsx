import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useState } from 'react'
import { getAbilityVideoUrl } from '../../utils/helpers'
import { useLanguageContext } from '../../hooks/useLanguageContext'

export const ChampionDetailsAbility = ({ champion, version }) => {
  const { t } = useLanguageContext()
  const [selectedIndex, setSelectedIndex] = useState(0)

  const allAbilities = [
    { ...champion.passive, type: 'P' },
    ...champion.spells.map((spell, i) => ({ ...spell, type: ['Q', 'W', 'E', 'R'][i] })),
  ]

  const currentAbility = allAbilities[selectedIndex]

  return (
    <section className="abilities-lol-container" style={{ padding: '50px 0', background: '#010a13' }}>
      <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
        <div className="text-center mb-12">
          <h2
            className="abilities-main-title"
            style={{
              color: '#f0e6d2',
              textTransform: 'uppercase',
              fontWeight: '800',
              fontStyle: 'italic',
              letterSpacing: '4px',
            }}
          >
            {t('abilities')}
          </h2>
          <div
            className="gold-hr"
            style={{
              width: '60px',
              height: '2px',
              background: '#c8a84b',
              margin: '20px auto',
            }}
          ></div>
        </div>

        <div
          className="flex flex-wrap items-stretch bg-hextech-dark"
          style={{
            background: '#0a1428',
            border: '1px solid #1e2328',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
          }}
        >
          {/* Selector Vertical de Abilități */}
          <ToggleGroup
            type="single"
            value={String(selectedIndex)}
            onValueChange={(value) => {
              if (value) setSelectedIndex(Number(value))
            }}
            aria-label={t('abilities')}
            className="w-full min-[992px]:w-1/12 min-[992px]:flex-col justify-center gap-4 p-4"
            style={{
              background: 'linear-gradient(180deg, #010a13 0%, #0a1428 100%)',
              borderRight: '1px solid #1e2328',
            }}
          >
            {allAbilities.map((ability, index) => (
              <ToggleGroupItem
                key={ability.name}
                value={String(index)}
                aria-label={ability.name}
                className="ability-selector-item h-auto rounded-none p-0 data-[state=on]:bg-transparent"
                style={{
                  position: 'relative',
                  cursor: 'pointer',
                  transition: '0.3s',
                  textAlign: 'center',
                }}
              >
                <div
                  className="ability-hex-border"
                  style={{
                    width: '60px',
                    height: '60px',
                    padding: '2px',
                    transition: '0.3s',
                  }}
                >
                  <img
                    src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/${index === 0 ? 'passive' : 'spell'}/${ability.image.full}`}
                    alt={ability.name}
                    className="ability-icon-img"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: '0.3s',
                    }}
                  />
                </div>
                <span
                  className="ability-key-label"
                  style={{
                    display: 'block',
                    marginTop: '5px',
                    fontSize: '0.7rem',
                    fontWeight: '800',
                  }}
                >
                  {ability.type}
                </span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>

          {/* Detalii Abilitate */}
          <div className="w-full min-[992px]:w-4/12 p-6 min-[992px]:p-12 flex flex-col justify-center">
            <div className="ability-content-box">
              <span
                className="ability-type-tag"
                style={{
                  color: '#c8a84b',
                  textTransform: 'uppercase',
                  fontWeight: '800',
                  fontSize: '0.8rem',
                  letterSpacing: '2px',
                }}
              >
                {currentAbility.type === 'P' ? 'Passive' : `Ability ${currentAbility.type}`}
              </span>
              <h3
                className="ability-display-name"
                style={{
                  color: '#f0e6d2',
                  fontSize: '2rem',
                  fontWeight: '800',
                  fontStyle: 'italic',
                  margin: '10px 0 25px 0',
                }}
              >
                {currentAbility.name}
              </h3>
              <div
                className="ability-description-scroll"
                style={{ maxHeight: '300px', overflowY: 'auto', paddingRight: '15px' }}
              >
                <p
                  className="ability-text"
                  style={{ lineHeight: '1.6', fontSize: '1rem' }}
                  dangerouslySetInnerHTML={{ __html: currentAbility.description }}
                />
              </div>
            </div>
          </div>

          {/* Video Display */}
          <div className="w-full min-[992px]:w-7/12 relative overflow-hidden">
            <div
              className="video-glow-effect"
              style={{
                position: 'absolute',
                inset: 0,
                boxShadow: 'inset 0 0 100px rgba(0,0,0,0.8)',
                pointerEvents: 'none',
                zIndex: '2',
              }}
            ></div>
            <video
              key={currentAbility.name}
              autoPlay
              muted
              loop
              className="ability-video-player"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            >
              <source src={getAbilityVideoUrl(champion.key, selectedIndex)} type="video/mp4" />
            </video>
          </div>
        </div>
      </div>

      <style>{`
                /* Selector Styling */

                .ability-hex-border {
                    border: 2px solid #3c3c41;
                }

                .ability-selector-item[data-state="on"] .ability-hex-border,
                .ability-selector-item:hover .ability-hex-border {
                    border-color: #c8a84b;
                    box-shadow: 0 0 15px rgba(200, 168, 75, 0.4);
                }

                .ability-icon-img {
                    filter: grayscale(1);
                }

                .ability-selector-item[data-state="on"] .ability-icon-img,
                .ability-selector-item:hover .ability-icon-img {
                    filter: grayscale(0);
                }

                .ability-key-label {
                    color: #a09b8c;
                }

                .ability-selector-item[data-state="on"] .ability-key-label {
                    color: #c8a84b;
                }

                /* Info Styling */

                .ability-text {
                    color: #a09b8c;
                }

                .ability-text span, .ability-text font {
                    color: #f0e6d2 !important;
                }

                /* Video Player Styling */

                /* Scrollbar Custom */
                .ability-description-scroll::-webkit-scrollbar { width: 4px; }
                .ability-description-scroll::-webkit-scrollbar-track { background: #010a13; }
                .ability-description-scroll::-webkit-scrollbar-thumb { background: #c8a84b; }
            `}</style>
    </section>
  )
}
