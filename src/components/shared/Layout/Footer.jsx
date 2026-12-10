'use client'

import { useTranslation } from 'react-i18next'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { legalDocuments } from './legalDocuments'

export const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer className="footer-lol relative mt-auto bg-[#010a13] pt-12 pb-10 text-[#555] sm:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex -translate-y-1/2 items-center justify-center"
      >
        <span className="absolute inset-x-0 h-[2px] bg-linear-to-r from-[#c8a84b]/10 via-[#c8a84b] to-[#c8a84b]/10" />
        <span className="absolute inset-x-[8%] -translate-y-1.5 border-t border-[#c8a84b]/25 [mask-image:linear-gradient(90deg,transparent,black,transparent)]" />
        <span className="absolute inset-x-[8%] translate-y-1.5 border-t border-[#c8a84b]/25 [mask-image:linear-gradient(90deg,transparent,black,transparent)]" />

        <div className="relative flex items-center justify-center gap-3 sm:gap-5">
          <span className="size-2 rotate-45 border border-[#c8a84b] bg-[#010a13]" />

          <div className="relative grid h-10 w-20 place-items-center sm:h-12 sm:w-24">
            <span className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-linear-to-b from-[#f0d488] to-[#8d682d] [clip-path:polygon(0_0,25%_18%,50%_52%,75%_18%,100%_0,89%_45%,79%_48%,77%_68%,50%_100%,23%_68%,21%_48%,11%_45%)]" />
            <span className="relative grid size-6 rotate-45 place-items-center border border-[#f0d488] bg-[#010a13] shadow-[0_0_12px_#c8a84b55] sm:size-7">
              <span className="size-3 bg-linear-to-br from-[#f8e4a5] via-[#d7b85c] to-[#8d682d] sm:size-3.5" />
            </span>
          </div>

          <span className="size-2 rotate-45 border border-[#c8a84b] bg-[#010a13]" />
        </div>
      </div>

      <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
        <div className="text-center">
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
            <a
              href="https://github.com/Annanas1k/react-LoL-wiki"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-footer-github legal-link hidden"
            >
              GitHub
            </a>
            {legalDocuments.map(({ key, title, sections }) => (
              <Dialog key={key}>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="legal-link cursor-pointer rounded-sm text-[0.7rem] font-extrabold tracking-[2px] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a84b]"
                  >
                    {t(`footer_${key}`)}
                  </button>
                </DialogTrigger>

                <DialogContent
                  lang="en"
                  data-legal-dialog=""
                  className="max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)] gap-5 p-0 sm:max-w-2xl"
                >
                  <DialogHeader className="relative px-5 pt-6 pr-14 pb-5 sm:px-8 sm:pr-16">
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>Last updated: December 7, 2026</DialogDescription>
                  </DialogHeader>

                  <div
                    role="region"
                    aria-label={title}
                    tabIndex={0}
                    className="legal-dialog-body flex flex-col gap-6 overflow-y-auto overscroll-contain px-5 pb-6 leading-relaxed break-words focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-8"
                  >
                    {sections.map(([heading, ...paragraphs], index) => (
                      <section key={heading} className="flex flex-col gap-2">
                        <h3 className="font-semibold text-foreground">{index + 1}. {heading}</h3>
                        {paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </section>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </div>

      <style>{`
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
