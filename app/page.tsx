import HeroSection from './components/hero'

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-green-500/30">
      {/* Background Gradients for Aesthetic Depth */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-green-500/10 blur-[120px] rounded-full mix-blend-screen opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-[800px] h-[600px] bg-purple-900/10 blur-[130px] rounded-full mix-blend-screen opacity-30"></div>
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <HeroSection />
      </main>
    </div>
  );
}
