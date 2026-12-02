/** macOS Sonoma / Sequoia–style abstract wallpaper wash (light + dark) */
export function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#c9d7ea] dark:bg-black">
      {/* Light wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#b8d4f0] via-[#d4e4f7] to-[#e8dff5] dark:hidden" />
      <div className="absolute inset-0 bg-mesh-hero opacity-90 dark:hidden" />

      {/* Dark macOS wallpaper */}
      <div className="absolute inset-0 hidden bg-gradient-to-br from-[#0a1628] via-[#050508] to-[#1a0a24] dark:block" />
      <div
        className="absolute inset-0 hidden opacity-80 dark:block"
        style={{
          backgroundImage:
            'radial-gradient(at 18% 22%, rgba(10,132,255,0.35) 0px, transparent 45%), radial-gradient(at 82% 18%, rgba(191,90,242,0.28) 0px, transparent 42%), radial-gradient(at 72% 78%, rgba(0,199,190,0.22) 0px, transparent 48%), radial-gradient(at 22% 85%, rgba(255,159,10,0.12) 0px, transparent 40%)',
        }}
      />

      <div className="absolute -top-32 left-[-10%] h-[48rem] w-[48rem] rounded-full bg-[radial-gradient(circle,rgba(100,210,255,0.65),transparent_62%)] blur-3xl animate-float-slow dark:bg-[radial-gradient(circle,rgba(10,132,255,0.35),transparent_62%)]" />
      <div className="absolute top-[5%] right-[-15%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(191,90,242,0.35),transparent_65%)] blur-3xl animate-float dark:bg-[radial-gradient(circle,rgba(191,90,242,0.22),transparent_65%)]" />
      <div className="absolute bottom-[-15%] left-[25%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(0,199,190,0.4),transparent_65%)] blur-3xl animate-pulse-soft dark:bg-[radial-gradient(circle,rgba(0,199,190,0.18),transparent_65%)]" />
      <div className="absolute top-[40%] right-[20%] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(255,159,10,0.28),transparent_70%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(255,159,10,0.1),transparent_70%)]" />

      {/* Soft desktop sheen */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.04] dark:from-white/[0.04] dark:to-black/40" />
    </div>
  )
}
