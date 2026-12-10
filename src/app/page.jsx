import { mainPages, siteName } from '@/lib/seo'

export { HomePage as default } from '../views/HomePage/HomePage'

export const metadata = {
  ...mainPages['/'],
  title: { absolute: `${mainPages['/'].title} | ${siteName}` },
}
