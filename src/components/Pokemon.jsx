import { useState, useEffect } from 'react';

function Pokemon({ searchQuery }) {
  const [allPokemon, setAllPokemon] = useState([]);
  const [displayedPokemon, setDisplayedPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchedPokemon, setSearchedPokemon] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);

  // Fetch all Pokemon on component mount
  useEffect(() => {
    async function fetchAllPokemon() {
      setLoading(true);
      setError('');

      try {
        // Fetch list of first 151 Pokemon (original generation)
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
        
        if (!res.ok) {
          throw new Error('Failed to fetch Pokemon list');
        }

        const data = await res.json();
        
        // Fetch details for each Pokemon
        const pokemonDetails = await Promise.all(
          data.results.map(async (pokemon) => {
            const detailRes = await fetch(pokemon.url);
            return detailRes.json();
          })
        );

        setAllPokemon(pokemonDetails);
        setDisplayedPokemon(pokemonDetails);
      } catch (e) {
        setError(e.message || 'Failed to load Pokemon. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchAllPokemon();
  }, []);

  // Handle search functionality
  useEffect(() => {
    async function handleSearch() {
      if (searchQuery.length === 0) {
        setDisplayedPokemon(allPokemon);
        setSearchedPokemon(null);
        return;
      }

      setSearchLoading(true);

      try {
        // Try to fetch specific Pokemon by name or ID
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchQuery}`);
        
        if (res.status === 404) {
          // If not found, filter from local list
          const filtered = allPokemon.filter(pokemon =>
            pokemon.name.toLowerCase().includes(searchQuery) ||
            pokemon.id.toString().includes(searchQuery)
          );
          setDisplayedPokemon(filtered);
          setSearchedPokemon(null);
        } else if (!res.ok) {
          throw new Error('Failed to fetch Pokemon');
        } else {
          const data = await res.json();
          setSearchedPokemon(data);
          setDisplayedPokemon([]);
        }
      } catch (e) {
        // If search fails, filter from local list
        const filtered = allPokemon.filter(pokemon =>
          pokemon.name.toLowerCase().includes(searchQuery) ||
          pokemon.id.toString().includes(searchQuery)
        );
        setDisplayedPokemon(filtered);
        setSearchedPokemon(null);
      } finally {
        setSearchLoading(false);
      }
    }

    const timeoutId = setTimeout(() => {
      handleSearch();
    }, 300); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [searchQuery, allPokemon]);

  // Get Pokemon type color
  const getTypeColor = (type) => {
    const colors = {
      normal: 'bg-gray-400',
      fire: 'bg-orange-500',
      water: 'bg-blue-500',
      electric: 'bg-yellow-400',
      grass: 'bg-green-500',
      ice: 'bg-cyan-300',
      fighting: 'bg-red-600',
      poison: 'bg-purple-500',
      ground: 'bg-yellow-600',
      flying: 'bg-indigo-400',
      psychic: 'bg-pink-500',
      bug: 'bg-lime-500',
      rock: 'bg-yellow-700',
      ghost: 'bg-purple-700',
      dragon: 'bg-indigo-600',
      dark: 'bg-gray-700',
      steel: 'bg-gray-500',
      fairy: 'bg-pink-300',
    };
    return colors[type] || 'bg-gray-400';
  };

  // Pokemon Card Component
  const PokemonCard = ({ pokemon }) => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group">
      <div className="relative bg-linear-to-br from-gray-100 to-gray-200 p-6 flex items-center justify-center h-56">
        <div className="absolute top-4 right-4 text-2xl font-bold text-gray-300">
          #{String(pokemon.id).padStart(3, '0')}
        </div>
        <img
          src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default}
          alt={pokemon.name}
          className="w-40 h-40 object-contain transform transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <div className="p-5">
        <h3 className="text-2xl font-bold text-gray-800 capitalize mb-3">
          {pokemon.name}
        </h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {pokemon.types?.map((type, index) => (
            <span
              key={index}
              className={`${getTypeColor(type.type.name)} text-white px-3 py-1 rounded-full text-sm font-semibold capitalize shadow-md`}
            >
              {type.type.name}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 text-center border-t pt-4">
          <div>
            <p className="text-xs text-gray-500 uppercase font-medium">Height</p>
            <p className="text-lg font-bold text-gray-800">{pokemon.height / 10}m</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-medium">Weight</p>
            <p className="text-lg font-bold text-gray-800">{pokemon.weight / 10}kg</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-medium">Abilities</p>
            <p className="text-lg font-bold text-gray-800">{pokemon.abilities?.length || 0}</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Detailed Pokemon View (for search results)
  const DetailedPokemonView = ({ pokemon }) => (
    <div className="max-w-5xl mx-auto mb-8">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Image Section */}
          <div className="bg-linear-to-br from-indigo-100 via-purple-100 to-pink-100 p-12 flex items-center justify-center relative">
            <div className="absolute top-6 left-6 text-4xl font-bold text-gray-300">
              #{String(pokemon.id).padStart(3, '0')}
            </div>
            <img
              src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default}
              alt={pokemon.name}
              className="w-full max-w-md h-auto object-contain drop-shadow-2xl"
            />
          </div>

          {/* Details Section */}
          <div className="p-8 lg:p-12">
            <h2 className="text-5xl font-bold text-gray-900 mb-6 capitalize">
              {pokemon.name}
            </h2>
            
            <div className="flex flex-wrap gap-3 mb-8">
              {pokemon.types?.map((type, index) => (
                <span
                  key={index}
                  className={`${getTypeColor(type.type.name)} text-white px-5 py-2 rounded-full text-lg font-bold capitalize shadow-lg`}
                >
                  {type.type.name}
                </span>
              ))}
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4 p-5 bg-linear-to-r from-blue-50 to-blue-100 rounded-xl">
                <span className="text-3xl">📏</span>
                <div>
                  <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Height</p>
                  <p className="text-3xl font-bold text-gray-800">{pokemon.height / 10}m</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-linear-to-r from-green-50 to-green-100 rounded-xl">
                <span className="text-3xl">⚖️</span>
                <div>
                  <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Weight</p>
                  <p className="text-3xl font-bold text-gray-800">{pokemon.weight / 10}kg</p>
                </div>
              </div>

              <div className="p-5 bg-linear-to-r from-purple-50 to-purple-100 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">⭐</span>
                  <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Abilities</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {pokemon.abilities?.map((ability, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-purple-600 text-white text-base rounded-full capitalize font-semibold shadow-md"
                    >
                      {ability.ability.name.replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-linear-to-r from-orange-50 to-orange-100 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">💪</span>
                  <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Base Stats</p>
                </div>
                <div className="space-y-2">
                  {pokemon.stats?.slice(0, 3).map((stat, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="capitalize font-medium text-gray-700">
                          {stat.stat.name.replace('-', ' ')}
                        </span>
                        <span className="font-bold text-gray-800">{stat.base_stat}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-[500px]">
      {/* Initial Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-20 h-20 border-4 border-red-500 border-t-transparent rounded-full animate-spin mb-6"></div>
          <p className="text-2xl font-semibold text-gray-700">Loading Pokémon...</p>
          <p className="text-gray-500 mt-2">Catching them all!</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="max-w-md mx-auto mt-12">
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg shadow-lg">
            <div className="flex items-start">
              <span className="text-4xl mr-4">⚠️</span>
              <div>
                <h3 className="text-2xl font-bold text-red-800 mb-2">Oops!</h3>
                <p className="text-red-700 text-lg">{error}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Loading Indicator */}
      {searchLoading && searchQuery && (
        <div className="flex justify-center py-8">
          <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg">
            <div className="w-6 h-6 border-3 border-red-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-gray-700 font-medium">Searching...</span>
          </div>
        </div>
      )}

      {/* Searched Pokemon (Detailed View) */}
      {searchedPokemon && !searchLoading && (
        <DetailedPokemonView pokemon={searchedPokemon} />
      )}

      {/* No Results */}
      {!loading && !searchLoading && displayedPokemon.length === 0 && !searchedPokemon && searchQuery && (
        <div className="flex flex-col items-center justify-center py-20">
          <span className="text-7xl mb-4">😢</span>
          <h3 className="text-3xl font-bold text-gray-800 mb-2">No Pokémon Found</h3>
          <p className="text-lg text-gray-600">Try searching for a different name or ID</p>
        </div>
      )}

      {/* Pokemon Grid */}
      {!loading && displayedPokemon.length > 0 && (
        <>
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-800">
              {searchQuery ? `Search Results (${displayedPokemon.length})` : `All Pokémon (${displayedPokemon.length})`}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayedPokemon.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Pokemon;