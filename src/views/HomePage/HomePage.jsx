'use client'

import { HeroSection }      from '../../components/home/HeroSection'
import { MapSection }       from '../../components/home/MapSection'
import { LanesSection }     from '../../components/home/LanesSection'
import { AbilitiesSection } from '../../components/home/AbilitiesSection'

export const HomePage = () => (
  <div className="overflow-x-hidden bg-[#05070a]">
    <HeroSection />
    <MapSection />
    <LanesSection />
    <AbilitiesSection />
  </div>
)
