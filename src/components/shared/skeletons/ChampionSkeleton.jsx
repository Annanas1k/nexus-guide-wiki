import { Skeleton } from '@/components/ui/skeleton'

export function ChampionSkeleton() {
  return (
    <div className="flex h-full flex-col bg-[var(--riot-gray)]">
      <Skeleton className="aspect-square w-full rounded-none bg-[#333]" />
      <div className="p-2">
        <Skeleton className="mx-auto h-[15px] w-[70%] bg-[#333]" />
      </div>
    </div>
  )
}
