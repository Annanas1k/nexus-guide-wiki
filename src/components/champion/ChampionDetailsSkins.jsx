import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Mousewheel } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { getChampSkinSplash } from '../../utils/helpers'
import { useLanguageContext } from '../../hooks/useLanguageContext'

export const ChampionDetailsSkins = ({ champion }) => {
  const { t } = useLanguageContext()
  const skins = champion.skins.filter((skin) => !skin.parentSkin)
  const [activeSkin, setActiveSkin] = useState(skins[0])

  return (
    <section
      className="skins-lol-section"
      style={{ background: '#010a13', overflow: 'hidden', paddingTop: '50px' }}
    >
      <div className="mx-auto w-full px-3 px-0">
        {/* Titlu Stilizat */}
        <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
          <div className="flex items-center gap-4 mb-12">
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
          className="main-splash-wrapper"
          style={{
            position: 'relative',
            width: '100%',
            height: '80vh',
            overflow: 'hidden',
            borderTop: '1px solid rgba(200, 168, 75, 0.3)',
            borderBottom: '1px solid rgba(200, 168, 75, 0.3)',
          }}
        >
          <img
            key={activeSkin.id}
            src={getChampSkinSplash(champion.id, activeSkin.num)}
            alt={activeSkin.name}
            className="main-splash-img"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 20%',
              animation: 'fadeIn 0.8s ease-out',
            }}
          />
          <div
            className="splash-overlay"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(0deg, #010a13 0%, transparent 50%, rgba(1, 10, 19, 0.4) 100%)',
            }}
          >
            <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] h-full flex flex-col justify-end pb-12">
              <h3
                className="active-skin-name"
                style={{
                  color: '#f0e6d2',
                  fontSize: '3rem',
                  fontWeight: '900',
                  textTransform: 'uppercase',
                  fontStyle: 'italic',
                  marginBottom: '10px',
                  textShadow: '0 0 20px rgba(0,0,0,0.8)',
                  letterSpacing: '2px',
                }}
              >
                {activeSkin.name === 'default' ? champion.name : activeSkin.name}
              </h3>
              <div
                className="gold-accent-bar"
                style={{
                  width: '100px',
                  height: '4px',
                  background: '#c8a84b',
                  boxShadow: '0 0 15px #c8a84b',
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Caruselul de miniaturi (Carousel) */}
        <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] py-12">
          <Swiper
            modules={[Navigation, Pagination, Mousewheel]}
            spaceBetween={15}
            slidesPerView={2}
            navigation
            mousewheel
            breakpoints={{
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 6 },
            }}
            className="skin-swiper-lol"
          >
            {skins.map((skin) => (
              <SwiperSlide key={skin.id}>
                <div
                  onClick={() => setActiveSkin(skin)}
                  className={`skin-card ${activeSkin.id === skin.id ? 'active' : ''}`}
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
                      alt={skin.name}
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
                      fontSize: '0.65rem',
                      textTransform: 'uppercase',
                      fontWeight: '800',
                      letterSpacing: '1px',
                      textAlign: 'center',
                      transition: '0.3s',
                    }}
                  >
                    {skin.name === 'default' ? 'Classic' : skin.name}
                  </p>
                </div>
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
                    filter: grayscale(0.5) brightness(0.6);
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
                    from { opacity: 0; transform: scale(1.05); }
                    to { opacity: 1; transform: scale(1); }
                }

                /* Swiper Navigation Customization */
                .swiper-button-next, .swiper-button-prev {
                    color: #c8a84b !important;
                }
            `}</style>
    </section>
  )
}
