'use client'

import { useState } from 'react'
import { Globe2Icon, MoonStarIcon } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { useCompactLayout } from '@/hooks/useCompactLayout'
import { useLanguageStore } from '@/stores/languageStore'
import { supportedLocales } from '@/i18n'

const languageNames = {
  en: 'English',
  ro: 'Română',
  ru: 'Русский',
  es: 'Español (Latinoamérica)',
  'pt-BR': 'Português (Brasil)',
}

const actionClass = 'size-12 rounded-full p-0 text-primary hover:text-primary aria-expanded:bg-transparent'
const tooltipStyle = { '--foreground': '#010a13', '--background': '#f0e6d2' }

function ActionTooltip({ children, label }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="left" sideOffset={8} style={tooltipStyle}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

export function QuickActions() {
  const { t } = useTranslation()
  const compact = useCompactLayout()
  const locale = useLanguageStore(state => state.locale)
  const setLocale = useLanguageStore(state => state.setLocale)
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false)
  const languageLabel = t('quick_actions_language')

  return (
    <TooltipProvider delayDuration={250}>
      <div
        role="group"
        aria-label={t('quick_actions_label')}
        className="quick-actions fixed z-40 flex flex-col gap-1"
        style={{
          right: 'max(14px, env(safe-area-inset-right))',
          bottom: 'max(14px, env(safe-area-inset-bottom))',
        }}
      >
        <Popover open={languageMenuOpen} onOpenChange={setLanguageMenuOpen}>
          <ActionTooltip label={languageLabel}>
            <PopoverTrigger asChild>
              <Button type="button" variant="ghost" size="icon" className={actionClass} aria-label={languageLabel}>
                <Globe2Icon className="size-5" aria-hidden="true" />
              </Button>
            </PopoverTrigger>
          </ActionTooltip>
          <PopoverContent
            side={compact ? 'bottom' : 'top'}
            align="end"
            sideOffset={4}
            aria-label={languageLabel}
            className="w-12 gap-0 bg-transparent p-0 shadow-none ring-0 data-open:animate-none motion-reduce:animate-none"
          >
            <ToggleGroup
              type="single"
              orientation="vertical"
              spacing={1}
              value={locale}
              aria-label={languageLabel}
              className="w-full"
              onValueChange={value => {
                if (value) setLocale(value)
                setLanguageMenuOpen(false)
              }}
            >
              {supportedLocales.map((language, index) => (
                <ToggleGroupItem
                  key={language}
                  value={language}
                  lang={language}
                  aria-label={languageNames[language]}
                  title={languageNames[language]}
                  className="size-12 rounded-full p-0 text-[11px] font-semibold animate-in fade-in-0 slide-in-from-bottom-3 duration-200 data-[state=on]:bg-transparent data-[state=on]:text-primary motion-reduce:animate-none"
                  style={{
                    animationDelay: `${(supportedLocales.length - 1 - index) * 35}ms`,
                    animationFillMode: 'both',
                  }}
                >
                  {language.toUpperCase()}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </PopoverContent>
        </Popover>

        <ActionTooltip label={t('quick_actions_theme_pending')}>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={`${actionClass} quick-action-theme opacity-50 hover:bg-transparent`}
            aria-disabled="true"
            aria-label={t('quick_actions_theme')}
          >
            <MoonStarIcon className="size-5" aria-hidden="true" />
          </Button>
        </ActionTooltip>

        <ActionTooltip label={t('quick_actions_github')}>
          <Button asChild variant="ghost" size="icon" className={`${actionClass} quick-action-github`}>
            <a href="https://github.com/Annanas1k/react-LoL-wiki" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub className="size-5" aria-hidden="true" />
            </a>
          </Button>
        </ActionTooltip>
      </div>
    </TooltipProvider>
  )
}
