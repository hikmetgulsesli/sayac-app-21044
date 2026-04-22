import { Counter } from '../components/Counter';

export default function AnaSayfaSayac() {
  return (
    <div className="min-h-screen bg-[#f7f9fb] flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#f7f9fb]/90 backdrop-blur-xl border-b border-[#e0e3e5]">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <h1 className="text-xl font-semibold text-[#191c1e]">Sayaç Uygulaması</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-6 pt-24 pb-24">
        <div className="w-full max-w-md">
          <Counter />
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-[#f7f9fb]/90 backdrop-blur-xl border-t border-[#e0e3e5] flex justify-around items-center px-4 py-4">
        <button className="flex flex-col items-center gap-1 text-[#00288e]">
          <span className="text-xs font-medium uppercase tracking-wider">Sayaç</span>
        </button>
      </nav>
    </div>
  );
}
