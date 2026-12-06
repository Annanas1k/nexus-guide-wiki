'use client'

import { FaDiscord, FaReddit, FaYoutube } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

export const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer
      className="footer-lol mt-auto"
      style={{
        background: '#010a13',
        color: '#555',
        padding: '60px 0 40px',
        borderTop: '1px solid rgba(200, 168, 75, 0.1)',
      }}
    >
      <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
        {/* Linia decorativă de sus cu diamant central */}
        <div
          className="footer-divider mb-12"
          style={{
            position: 'relative',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(200, 168, 75, 0.4), transparent)',
            width: '100%',
          }}
        >
          <div
            className="divider-diamond"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) rotate(45deg)',
              width: '8px',
              height: '8px',
              background: '#010a13',
              border: '1px solid #c8a84b',
            }}
          ></div>
        </div>

        <div className="text-center">
          {/* Social Icons cu Glow effect la hover */}
          <div className="mb-6 flex justify-center gap-6">
            <a href="#" className="social-link" style={{ transition: 'all 0.3s ease' }}>
              <FaYoutube size={24} />
            </a>
            <a href="#" className="social-link" style={{ transition: 'all 0.3s ease' }}>
              <FaDiscord size={24} />
            </a>
            <a href="#" className="social-link" style={{ transition: 'all 0.3s ease' }}>
              <FaReddit size={24} />
            </a>
          </div>

          {/* Copyright & Disclaimer */}
          <div className="footer-disclaimer mb-6">
            <p className="mb-1 uppercase font-bold" style={{ letterSpacing: '1.5px', fontSize: '0.75rem' }}>
              ™ & © 2026 Riot Games, Inc. {t('footer_copyright_notice')}
            </p>
            <p
              className="footer-legal-text mx-auto"
              style={{
                maxWidth: '700px',
                fontSize: '0.65rem',
                lineHeight: '1.5',
                color: '#444',
                fontStyle: 'italic',
              }}
            >
              {t('footer_disclaimer', { defaultValue: 'Nexus Guide isn’t endorsed by Riot Games and doesn’t reflect the views or opinions of Riot Games or anyone officially involved in producing or managing League of Legends.' })}
            </p>
          </div>

          {/* Legal Links */}
          <div className="flex justify-center flex-wrap gap-6 pt-4 border-t border-gold-transparent">
            {['privacy', 'terms', 'cookies'].map((key) => (
              <a
                key={key}
                href="#"
                className="legal-link"
                style={{
                  textDecoration: 'none',
                  fontSize: '0.7rem',
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  transition: 'color 0.3s ease',
                }}
              >
                {t(`footer_${key}`)}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
                .social-link {
                    color: #555;
                }
                .social-link:hover {
                    color: #f0e6d2;
                    filter: drop-shadow(0 0 8px rgba(240, 230, 210, 0.5));
                }
                .legal-link {
                    color: #a0a0a0;
                }
                .legal-link:hover {
                    color: #c8a84b;
                }
                .border-gold-transparent {
                    border-color: rgba(200, 168, 75, 0.1) !important;
                }
            `}</style>
    </footer>
  )
}
