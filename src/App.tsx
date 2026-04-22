import { Counter } from './components/Counter';

function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-surface border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <h1 className="text-lg font-semibold text-text-primary">Sayaç Uygulaması</h1>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow flex items-center justify-center p-6">
        <div className="w-full max-w-lg">
          <Counter />
        </div>
      </main>

      {/* Mobile bottom navigation placeholder */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-3 bg-surface border-t border-border">
        <span className="text-text-secondary text-sm">Sayaç</span>
      </nav>
    </div>
  );
}

export default App;
