function Header({ searchQuery, setSearchQuery }) {
  const handleSearch = (e) => {
    setSearchQuery(e.target.value.toLowerCase().trim());
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  return (
    <header className="bg-gradient-to-r from-red-500 via-red-600 to-pink-600 shadow-2xl sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center py-4 gap-4">
          {/* Logo Section */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
              <span className="text-3xl">⚡</span>
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Pokédex
              </h1>
              <p className="text-xs sm:text-sm text-red-100">
                Gotta Catch 'Em All!
              </p>
            </div>
          </div>

          {/* Search Section */}
          <div className="w-full sm:w-auto sm:flex-1 sm:max-w-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Search Pokémon by name or ID..."
                value={searchQuery}
                onChange={handleSearch}
                className="w-full bg-white/95 text-gray-800 text-base sm:text-lg 
                         border-2 border-transparent rounded-full px-5 py-3 
                         pr-20 placeholder-gray-500 focus:outline-none focus:ring-4 
                         focus:ring-white/50 focus:border-white transition-all
                         shadow-lg hover:shadow-xl"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                    aria-label="Clear search"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                <span className="text-gray-400 text-xl pr-2">🔍</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;