import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useState, useEffect } from 'react'
import { useCatalogStore } from '@/stores/catalogStore'
import { useTranslation } from 'react-i18next'
import { fetchSummonerSpells } from '../../services/api' //
import itemsData from '../../data/itemsData.json'

export const AbilitiesSection = () => {
  const version = useCatalogStore(state => state.version)
  const { i18n, t } = useTranslation()
  const locale = i18n.language
  const [activeTab, setActiveTab] = useState('summoners')
  const [summoners, setSummoners] = useState([])

  const cleanDescription = (text) => text.replace(/<[^>]*>?/gm, '')

  useEffect(() => {
    const getSummoners = async () => {
      try {
        if (!version) return

        // Fetch direct de la Riot pentru a primi descrierile traduse
        const data = await fetchSummonerSpells(version, locale)

        const relevantIds = [
          'SummonerFlash',
          'SummonerDot',
          'SummonerTeleport',
          'SummonerSmite',
          'SummonerHeal',
          'SummonerExhaust',
        ]
        const filtered = Object.values(data).filter((s) => relevantIds.includes(s.id))
        setSummoners(filtered)
      } catch (err) {
        console.error('Failed to fetch summoners:', err)
      }
    }

    getSummoners()
  }, [version, locale]) // Se declanșează la schimbarea limbii

  return (
    <section className="abilities-section py-12" style={{ background: '#010a13', color: '#f0e6d2' }}>
      <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
        {/* Header Tradus */}
        <div className="text-center mb-12">
          <h2
            className="text-[calc(1.475rem+2.7vw)] min-[1200px]:text-[3.5rem] leading-[1.2] font-bold uppercase italic"
            style={{ color: '#c8a84b', fontStyle: 'italic' }}
          >
            {t('abilities_title')} <span className="text-[#f8f9fa]">{t('abilities_accent')}</span>
          </h2>
        </div>

        {/* Tab Navigation Tradus */}
        <ToggleGroup
          type="single"
          value={activeTab}
          onValueChange={(value) => {
            if (value) setActiveTab(value)
          }}
          aria-label={t('abilities_title')}
          className="mx-auto mb-12 justify-center gap-4"
        >
          <ToggleGroupItem
            value="summoners"
            className="h-auto rounded-[0.375rem] border border-[#6c757d] px-6 py-2 uppercase font-bold data-[state=on]:border-[#ffc107] data-[state=on]:bg-[#ffc107] data-[state=on]:text-black"
          >
            {t('tab_summoners')}
          </ToggleGroupItem>
          <ToggleGroupItem
            value="items"
            className="h-auto rounded-[0.375rem] border border-[#6c757d] px-6 py-2 uppercase font-bold data-[state=on]:border-[#ffc107] data-[state=on]:bg-[#ffc107] data-[state=on]:text-black"
          >
            {t('tab_items')}
          </ToggleGroupItem>
        </ToggleGroup>

        <div className="flex flex-wrap -mx-3 [&>*]:px-3 justify-center">
          <div className="w-full min-[992px]:w-10/12">
            {activeTab === 'summoners' && (
              <div className="flex flex-wrap -mx-3 [&>*]:px-3 gap-y-6">
                {summoners.map((s) => (
                  <div key={s.id} className="w-full min-[768px]:w-6/12">
                    <div
                      className="flex items-start gap-4 p-4 h-full rounded-[0.375rem]"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(200, 168, 75, 0.2)',
                      }}
                    >
                      <img
                        src={`https://ddragon.leagueoflegends.com/cdn/${version || '14.9.1'}/img/spell/${s.image.full}`}
                        alt={s.name}
                        className="rounded-[0.375rem] border border-[#ffc107]"
                        width="54"
                        height="54"
                      />
                      <div>
                        <div
                          className="font-bold text-[#ffc107] uppercase mb-1"
                          style={{ fontSize: '0.9rem' }}
                        >
                          {s.name}
                        </div>
                        <div
                          className="text-[0.875em] opacity-75"
                          style={{ fontSize: '0.8rem', lineHeight: '1.4' }}
                        >
                          {cleanDescription(s.description)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'items' && (
              <div className="items-view animate-fade-in">
                <div className="flex flex-wrap -mx-3 [&>*]:px-3 gap-y-6">
                  {itemsData.phases.map((phase) => {
                    // Generăm slug-ul pentru cheia de traducere (ex: "Starter Items" -> "starter_items")
                    const phaseKey = phase.name.toLowerCase().replace(/ /g, '_')

                    return (
                      <div key={phase.name} className="w-full min-[768px]:w-4/12">
                        <div
                          className="p-6 rounded-[0.375rem] h-full text-center"
                          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid #333' }}
                        >
                          <div className="text-[calc(1.375rem+1.5vw)] min-[1200px]:text-[2.5rem] font-light leading-[1.2] mb-4">
                            {phase.icon}
                          </div>

                          <h5 className="uppercase font-bold" style={{ color: phase.color }}>
                            {t(`phase_${phaseKey}_name`)}
                          </h5>

                          <p className="text-[0.875em] opacity-50 mt-2">{t(`phase_${phaseKey}_desc`)}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-12 flex flex-wrap -mx-3 [&>*]:px-3 justify-center">
                  {itemsData.goldSources.map((source, index) => (
                    <div key={index} className="w-auto px-6 border-r border-[#6c757d] last:border-r-0">
                      <span className="text-[#ffc107] font-bold">{source.val}</span>
                      <span className="ms-2 opacity-75 text-[0.875em]">{source.src}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
