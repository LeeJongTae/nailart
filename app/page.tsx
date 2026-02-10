import { Waves } from "@/components/main/Hero";

export default function Home() {
  return (
    <main className="w-full h-screen relative bg-black overflow-hidden flex flex-col items-center justify-center">
      <div className="absolute inset-0 z-0 opacity-50">
        <Waves
          backgroundColor="#000000"
          strokeColor="rgba(255,255,255,0.4)"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
        {/* Logo / Icon Area */}
        <div className="mb-8 p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 4V20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 10L15 20L20 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tighter">
          Nailart AI
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed font-light">
          Create click-worthy YouTube thumbnails in seconds.
          <br className="hidden md:block" />
          The AI-powered design tool for creators.
        </p>

        <div className="flex flex-col md:flex-row gap-6 items-center">
          <button className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 flex items-center gap-3">
            <span>Start Creating</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button className="group px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-medium text-lg transition-all duration-300 hover:bg-white/10 flex items-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-70 group-hover:opacity-100 transition-opacity">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              <path d="M10 8L16 12L10 16V8Z" fill="currentColor" />
            </svg>
            <span>Watch Demo</span>
          </button>
        </div>
      </div>
    </main>
  );
}