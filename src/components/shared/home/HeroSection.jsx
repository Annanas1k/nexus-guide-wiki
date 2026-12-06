import { Button } from '@/components/ui/button'
import React from 'react'
import { useTranslation } from 'react-i18next'

export const HeroSection = () => {
  const { t } = useTranslation()

  // Link-ul pentru background-ul de tip Nexus
  const bgUrl =
    'https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/d79ab89872173d65758e134c07ef0645f7a0e504-3288x2100.png?accountingTag=LoL&auto=format&fit=fill&q=80&w=736'

  return (
    <section
      className="relative flex min-h-svh items-center overflow-hidden pt-[calc(var(--header-height)+1.5rem)] pb-28 text-[#f8f9fa] lg:pt-28"
      style={{
        background: `linear-gradient(rgba(1, 10, 19, 0.7), rgba(1, 10, 19, 0.7)), url(${bgUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(#c8a84b 0.5px, transparent 0.5px)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] relative">
        <div className="flex flex-wrap -mx-3 [&>*]:px-3">
          <div className="w-full min-[992px]:w-7/12 min-[768px]:w-10/12">
            {/* Eyebrow */}
            <div
              className="uppercase mb-4 font-bold tracking-widest"
              style={{ color: '#c8a84b', letterSpacing: '3px', fontSize: '0.8rem' }}
            >
              {t('hero_eyebrow')}
            </div>

            {/* Title */}
            <h1 className="text-[calc(1.625rem+4.5vw)] min-[1200px]:text-[5rem] leading-[1.2] font-bold uppercase mb-6">
              {t('hero_title_part1')} <span style={{ color: '#c8a84b' }}>{t('hero_title_accent')}</span>
            </h1>

            {/* Description */}
            <p className="text-xl font-light mb-12 opacity-75" style={{ maxWidth: '600px' }}>
              {t('hero_description')}
            </p>

            {/* CTA */}
            <Button
              asChild
              variant="outline"
              className="h-auto rounded-none border-2 border-[#ffc107] px-6 py-4 mb-12 uppercase font-bold text-[#ffc107] hover:bg-[#ffc107] hover:text-black"
            >
              <a href="#map-section">
                {t('hero_cta')}
                <svg data-icon="inline-end" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M3 7h8M7 3l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </Button>

            {/* Stats */}
            <div className="flex flex-wrap -mx-3 [&>*]:px-3 gap-y-6 mt-2">
              <div className="w-3/12">
                <div className="text-[calc(1.275rem+0.3vw)] min-[1200px]:text-[1.5rem] leading-[1.2] mb-0 font-bold">
                  160+
                </div>
                <div className="text-[0.875em] uppercase opacity-50">{t('stat_champions')}</div>
              </div>
              <div className="w-3/12 border-l border-[#6c757d]">
                <div className="text-[calc(1.275rem+0.3vw)] min-[1200px]:text-[1.5rem] leading-[1.2] mb-0 font-bold">
                  5v5
                </div>
                <div className="text-[0.875em] uppercase opacity-50">{t('stat_team')}</div>
              </div>
              <div className="w-3/12 border-l border-[#6c757d]">
                <div className="text-[calc(1.275rem+0.3vw)] min-[1200px]:text-[1.5rem] leading-[1.2] mb-0 font-bold">
                  3
                </div>
                <div className="text-[0.875em] uppercase opacity-50">{t('stat_lanes')}</div>
              </div>
              <div className="w-3/12 border-l border-[#6c757d]">
                <div className="text-[calc(1.275rem+0.3vw)] min-[1200px]:text-[1.5rem] leading-[1.2] mb-0 font-bold">
                  ∞
                </div>
                <div className="text-[0.875em] uppercase opacity-50">{t('stat_strategies')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 mb-6 text-center">
        <div className="text-[0.875em] uppercase opacity-50 mb-2" style={{ letterSpacing: '2px' }}>
          {t('hero_scroll')}
        </div>
        <div style={{ width: '1px', height: '40px', background: '#c8a84b', margin: '0 auto' }} />
      </div>
    </section>
  )
}
