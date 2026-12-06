export function ChampionSectionTitle({ children }) {
  return (
    <h2 className="mb-6 flex items-center gap-4 text-center text-[1.5rem] font-extrabold tracking-[5px] text-[#c8a84b] uppercase italic before:h-px before:flex-1 before:bg-linear-to-r before:from-transparent before:via-[#c8a84b]/50 before:to-transparent after:h-px after:flex-1 after:bg-linear-to-r after:from-transparent after:via-[#c8a84b]/50 after:to-transparent sm:mb-8">
      {children}
    </h2>
  )
}
