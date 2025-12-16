
export function AppHeader() {
  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-black tracking-tight">
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                The Sovereignty Scorecard
              </span>
            </h1>
            <p className="text-sm text-gray-600 mt-1">Jung-Based Assessment for Your Liberation Journey</p>
          </div>
        </div>
      </div>
    </header>
  );
}
