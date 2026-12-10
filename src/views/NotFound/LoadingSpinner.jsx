export function LoadingSpinner() {
  return (
    <div role="status" className="flex min-h-svh flex-col items-center justify-center gap-4 bg-[#010a13] text-[#c8a84b]">
      <span
        aria-hidden="true"
        className="size-12 rounded-full border-2 border-current/25 border-t-current motion-safe:animate-spin"
      />
      <span>Entering the Rift…</span>
    </div>
  )
}
