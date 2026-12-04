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
            'relative block py-[25px] text-[0.8rem] font-bold tracking-[2px] uppercase transition-colors hover:text-[#f0e6d2]',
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
    <nav
      className="fixed inset-x-0 top-0 z-40 border-b"
      style={{ background: 'rgba(1, 10, 19, 0.95)', borderColor: '#c8a84b4d', backdropFilter: 'blur(10px)' }}
    >
      <div className="mx-auto flex min-h-[70px] w-full items-center justify-between px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
        <Link className="flex items-center gap-2 py-4" href="/">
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
        <div className="hidden flex-1 items-center min-[992px]:flex">
          <ul className="mx-auto flex gap-6">{renderLinks(false)}</ul>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Menu"
              className="text-[#c8a84b] min-[992px]:hidden"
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
