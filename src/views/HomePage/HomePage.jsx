'use client'

import { HeroSection }      from '@/components/shared/home/HeroSection'
import { MapSection }       from '@/components/shared/home/MapSection'
import { LanesSection }     from '@/components/shared/home/LanesSection'
import { AbilitiesSection } from '@/components/shared/home/AbilitiesSection'

export const HomePage = () => (
  <div className="overflow-x-hidden bg-[#05070a]">
    <HeroSection />
    <MapSection />
    <LanesSection />
    <AbilitiesSection />
  </div>
)
