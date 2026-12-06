import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Navigation, Mousewheel } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { getChampSkinSplash } from '../../utils/helpers'
import { useTranslation } from 'react-i18next'

export const ChampionDetailsSkins = ({ champion }) => {
  const { t } = useTranslation()
  const skins = champion.skins.filter((skin) => !skin.parentSkin)
  const [activeSkin, setActiveSkin] = useState(skins[0])

  return (
    <section
      className="skins-lol-section flex min-h-svh flex-col px-4 pt-8 sm:px-6 lg:pt-12"
      style={{ background: '#010a13', overflow: 'hidden' }}
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col">
        {/* Titlu Stilizat */}
        <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
          <div className="mb-6 flex items-center gap-4 text-center sm:mb-8">
            <div
              className="title-line"
              style={{
                height: '1px',
                flexGrow: '1',
                background: 'linear-gradient(90deg, transparent, #c8a84b, transparent)',
                opacity: '0.5',
              }}
            ></div>
            <h2
              className="skin-section-title"
              style={{
                color: '#c8a84b',
                textTransform: 'uppercase',
                fontWeight: '800',
                letterSpacing: '5px',
                fontStyle: 'italic',
                margin: 0,
                fontSize: '1.5rem',
              }}
            >
              {t('avaible_skins')}
            </h2>
            <div
              className="title-line"
              style={{
                height: '1px',
                flexGrow: '1',
                background: 'linear-gradient(90deg, transparent, #c8a84b, transparent)',
                opacity: '0.5',
              }}
            ></div>
          </div>
        </div>

        {/* Main Display - Splash Art Principal */}
        <div
          className="main-splash-wrapper min-h-[clamp(12rem,48svh,30rem)] flex-1 rounded-sm bg-[#05070a]"
          style={{
            position: 'relative',
            width: '100%',
            overflow: 'hidden',
            borderTop: '1px solid rgba(200, 168, 75, 0.3)',
            borderBottom: '1px solid rgba(200, 168, 75, 0.3)',
          }}
        >
          <img
            key={activeSkin.id}
            src={getChampSkinSplash(champion.id, activeSkin.num)}
            alt={activeSkin.name === 'default' ? champion.name : activeSkin.name}
            className="main-splash-img absolute inset-0"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              animation: 'fadeIn 0.8s ease-out',
            }}
          />
        </div>
        <div className="px-3 pt-4 text-center">
          <h3
            className="active-skin-name wrap-break-word text-xl leading-tight sm:text-3xl"
            style={{
              color: '#f0e6d2',
              fontWeight: '900',
              textTransform: 'uppercase',
              fontStyle: 'italic',
              textShadow: '0 0 20px rgba(0,0,0,0.8)',
              letterSpacing: '2px',
            }}
          >
            {activeSkin.name === 'default' ? champion.name : activeSkin.name}
          </h3>
        </div>

        {/* Caruselul de miniaturi (Carousel) */}
        <div className="w-full py-5 sm:py-8">
          <Swiper
            modules={[A11y, Navigation, Mousewheel]}
            spaceBetween={15}
            slidesPerView={2}
            navigation
            mousewheel={{ forceToAxis: true }}
            breakpoints={{
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 6 },
            }}
            className="skin-swiper-lol"
          >
            {skins.map((skin) => (
              <SwiperSlide key={skin.id}>
                <button
                  type="button"
                  aria-pressed={activeSkin.id === skin.id}
                  onClick={() => setActiveSkin(skin)}
                  className={`skin-card block w-full rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#f0e6d2] ${activeSkin.id === skin.id ? 'active' : ''}`}
                  style={{ cursor: 'pointer', transition: '0.3s', padding: '5px' }}
                >
                  <div
                    className="skin-thumb-frame"
                    style={{
                      position: 'relative',
                      aspectRatio: '16/9',
                      overflow: 'hidden',
                      transition: '0.3s',
                    }}
                  >
                    <img
                      src={getChampSkinSplash(champion.id, skin.num)}
                      alt=""
                      className="skin-thumb-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: '0.3s',
                      }}
                    />
                  </div>
                  <p
                    className="skin-thumb-name"
                    style={{
                      marginTop: '10px',
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      fontWeight: '800',
                      letterSpacing: '1px',
                      textAlign: 'center',
                      transition: '0.3s',
                    }}
                  >
                    {skin.name === 'default' ? 'Classic' : skin.name}
                  </p>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style>{`
                .skin-card {
                    border: 1px solid transparent;
                }

                .skin-thumb-frame {
                    border: 1px solid #1e2328;
                }

                .skin-thumb-img {
                    filter: brightness(0.85);
                }

                .skin-card.active .skin-thumb-frame {
                    border-color: #c8a84b;
                    box-shadow: 0 0 15px rgba(200, 168, 75, 0.4);
                }

                .skin-card.active .skin-thumb-img, .skin-card:hover .skin-thumb-img {
                    filter: grayscale(0) brightness(1);
                    transform: scale(1.1);
                }

                .skin-thumb-name {
                    color: #a09b8c;
                }

                .skin-card.active .skin-thumb-name {
                    color: #c8a84b;
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                /* Swiper Navigation Customization */
                .skin-swiper-lol .swiper-button-next, .skin-swiper-lol .swiper-button-prev {
                    color: #c8a84b !important;
                    background: rgba(1, 10, 19, 0.9);
                    width: 2rem;
                    height: 2rem;
                    padding: 0.5rem;
                    border-radius: 50%;
                }
            `}</style>
    </section>
  )
}
