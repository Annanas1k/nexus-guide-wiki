import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useState } from 'react'
import mapData from '../../data/mapData.json'
import { useTranslation } from 'react-i18next'

export const MapSection = () => {
  const { t } = useTranslation()
  const [activeZone, setActiveZone] = useState('nexus-blue')
  const zone = mapData.zones.find((z) => z.id === activeZone)

  return (
    <section className="flex min-h-svh items-center py-12" id="map-section" style={{ background: '#010a13', color: '#f0e6d2' }}>
      <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
        {/* Header cu design minimalist */}
        <div className="mb-12 text-center">
          <div
            className="uppercase text-[0.875em] font-bold mb-2"
            style={{ color: '#c8a84b', letterSpacing: '4px' }}
          >
            {t('map_eyebrow')}
          </div>
          <h2 className="text-[calc(1.575rem+3.3vw)] min-[1200px]:text-[4rem] leading-[1.2] font-bold uppercase">
            {t('map_title')} <span style={{ color: '#c8a84b' }}>{t('map_accent')}</span>
          </h2>
          <div style={{ width: '60px', height: '3px', background: '#c8a84b', margin: '20px auto' }} />
        </div>

        {/* Navigație tip "Tabs/Chips" Orizontală */}
        <ToggleGroup
          type="single"
          value={activeZone}
          onValueChange={(value) => {
            if (value) setActiveZone(value)
          }}
          aria-label={t('map_title')}
          className="mx-auto flex-wrap justify-center gap-2 mb-12"
        >
          {mapData.zones.map((z) => (
            <ToggleGroupItem
              key={z.id}
              value={z.id}
              className="h-auto gap-2 px-4 py-2"
              style={{
                background: activeZone === z.id ? '#c8a84b' : 'rgba(255,255,255,0.05)',
                color: activeZone === z.id ? '#010a13' : '#f0e6d2',
                border: `1px solid ${activeZone === z.id ? '#c8a84b' : 'rgba(200, 168, 75, 0.2)'}`,
                borderRadius: '0',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                letterSpacing: '1px',
              }}
            >
              <img
                src={z.icon}
                alt=""
                width="20"
                height="20"
                style={{ filter: activeZone === z.id ? 'brightness(0)' : 'none' }}
              />
              {t(`map_zone_${z.id}_label`, { defaultValue: z.label }).toUpperCase()}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        {/* Tactical Display Card */}
        <div className="flex flex-wrap -mx-3 [&>*]:px-3 justify-center">
          <div className="w-full min-[1200px]:w-10/12">
            {zone && (
              <div
                className="overflow-hidden shadow-lg"
                style={{ background: 'rgba(5, 10, 15, 0.8)', border: '1px solid rgba(200, 168, 75, 0.3)' }}
              >
                <div className="flex flex-wrap">
                  {/* Zona Vizuală (Stânga) */}
                  <div className="w-full min-[768px]:w-6/12 relative">
                    <img
                      src={zone.photo}
                      alt={t(`map_zone_${zone.id}_label`, { defaultValue: zone.title })}
                      className="w-full h-full"
                      style={{ objectFit: 'cover', minHeight: '400px' }}
                    />
                    <div
                      className="absolute top-0 left-0 w-full h-full"
                      style={{ background: 'linear-gradient(to right, rgba(1,10,19,0.4), transparent)' }}
                    />
                  </div>

                  {/* Zona de Date (Dreapta) */}
                  <div className="w-full min-[768px]:w-6/12 p-12 flex flex-col justify-center">
                    <div className="mb-2 flex items-center gap-2">
                      <div
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          background: '#c8a84b',
                          boxShadow: '0 0 10px #c8a84b',
                        }}
                      />
                      <span
                        className="uppercase font-bold"
                        style={{ color: '#c8a84b', fontSize: '0.7rem', letterSpacing: '2px' }}
                      >
                        {t('map_obj_label')}
                      </span>
                    </div>

                    <h3
                      className="text-[calc(1.425rem+2.1vw)] min-[1200px]:text-[3rem] leading-[1.2] font-bold uppercase mb-6"
                      style={{ fontFamily: 'Cinzel, serif' }}
                    >
                      {t(`map_zone_${zone.id}_label`, { defaultValue: zone.title })}
                    </h3>
                    <p className="text-base font-light mb-6 opacity-75" style={{ lineHeight: '1.8' }}>
                      {t(`map_zone_${zone.id}_desc`, { defaultValue: zone.desc })}
                    </p>

                    <div
                      className="mt-auto p-6"
                      style={{ background: 'rgba(200, 168, 75, 0.05)', borderLeft: '2px solid #c8a84b' }}
                    >
                      <span
                        className="font-bold uppercase block mb-2"
                        style={{ color: '#c8a84b', fontSize: '0.8rem' }}
                      >
                        // {t('map_pro_tip')}
                      </span>
                      <p className="text-[0.875em] m-0 italic opacity-90">{t(`map_zone_${zone.id}_tip`, { defaultValue: zone.tip })}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
