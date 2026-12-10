'use client'

import { useTranslation } from 'react-i18next'

export default function Error({ retry }) {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-[#010a13] text-[#f0e6d2]">
      <p role="alert">{t('catalog_unavailable')}</p>
      <button type="button" onClick={retry} className="underline focus-visible:outline">
        {t('catalog_retry')}
      </button>
    </div>
  )
}
