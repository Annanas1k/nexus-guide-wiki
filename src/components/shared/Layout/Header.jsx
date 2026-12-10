'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MenuIcon } from 'lucide-react'
import { GiDervishSwords } from 'react-icons/gi'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const links = ['learn', 'champions', 'items', 'runes']

export function Header() {
  const pathname = usePathname()
  const { t } = useTranslation()

  function renderLinks(inSheet) {
    return links.map((item) => {
      const href = item === 'learn' ? '/' : `/${item}`
      const isActive = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
      const link = (
        <Link
          href={href}
          aria-current={pathname === href ? 'page' : undefined}
          className={cn(
            'relative flex items-center whitespace-nowrap text-[0.8rem] font-bold tracking-[2px] uppercase transition-colors hover:text-[#f0e6d2]',
            inSheet ? 'py-5' : 'h-full',
            isActive
              ? 'text-[#f0e6d2] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#c8a84b] after:shadow-[0_0_10px_#c8a84b]'
              : 'text-[#a0a0a0]',
          )}
        >
          {t(`nav_${item}`)}
        </Link>
      )
      return <li key={item}>{inSheet ? <SheetClose asChild>{link}</SheetClose> : link}</li>
    })
  }

  return (
    <nav className="site-header sticky top-0 z-40 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-bottom-16 before:-z-10 before:mask-[linear-gradient(to_bottom,black_30%,transparent)] before:backdrop-blur-[4px]">
      <div className="mx-auto flex h-[var(--header-height)] w-full max-w-[1600px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link className="site-brand flex shrink-0 items-center gap-2 whitespace-nowrap" href="/">
          <GiDervishSwords style={{ color: '#c8a84b', fontSize: '1.8rem' }} />
          <span
            style={{
              fontSize: '1.2rem',
              fontWeight: 900,
              letterSpacing: '3px',
              fontStyle: 'italic',
              color: '#f0e6d2',
            }}
          >
            NEXUS <span style={{ color: '#c8a84b' }}>GUIDE</span>
          </span>
        </Link>
        <ul className="hidden h-full items-stretch gap-8 min-[992px]:flex">
          {renderLinks(false)}
        </ul>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Menu"
              className="site-menu-trigger text-[#c8a84b] min-[992px]:hidden"
            >
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SheetContent
            aria-describedby={undefined}
            className="gap-0 overflow-y-auto border-[#c8a84b4d] bg-[#010a13] p-6"
          >
            <SheetTitle className="pr-10 text-[#f0e6d2]">Nexus Guide</SheetTitle>
            <ul className="mb-6">{renderLinks(true)}</ul>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
