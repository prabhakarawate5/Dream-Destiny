import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2, X } from 'lucide-react';
import { useNavigate } from 'react-router';
import { destinations, Destination } from '../data/destinations';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  variant?: 'hero' | 'inline';
}

export function SearchBar({ onSearch, placeholder = "Search destinations, cities, or experiences...", variant = 'hero' }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Destination[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Real-time search
  useEffect(() => {
    if (query.trim().length === 0) {
      setResults([]);
      setShowResults(false);
      return;
    }

    setIsSearching(true);
    
    // Simulate real-time search with slight delay
    const searchTimeout = setTimeout(() => {
      const searchQuery = query.toLowerCase();
      const filtered = destinations.filter((dest) => {
        return (
          dest.title.toLowerCase().includes(searchQuery) ||
          dest.location.toLowerCase().includes(searchQuery) ||
          dest.type.toLowerCase().includes(searchQuery)
        );
      });
      
      setResults(filtered);
      setShowResults(true);
      setIsSearching(false);
      
      if (onSearch) {
        onSearch(query);
      }
    }, 300);

    return () => clearTimeout(searchTimeout);
  }, [query, onSearch]);

  const handleResultClick = (destination: Destination) => {
    setQuery('');
    setShowResults(false);
    navigate(`/destination/${destination.id}`);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setShowResults(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      handleResultClick(results[0]);
    }
  };

  return (
    <div ref={searchRef} className="relative w-full">
      <form onSubmit={handleSearch}>
        <div className={`relative flex items-center ${
          variant === 'hero' 
            ? 'bg-white rounded-lg shadow-lg' 
            : 'bg-gray-50 rounded-lg border border-gray-200'
        }`}>
          <Search className={`absolute left-4 ${
            variant === 'hero' ? 'w-5 h-5 text-gray-400' : 'w-4 h-4 text-gray-400'
          }`} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className={`w-full bg-transparent outline-none ${
              variant === 'hero' 
                ? 'pl-12 pr-12 py-4 text-gray-900 text-lg' 
                : 'pl-10 pr-10 py-3 text-gray-700'
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-4 p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
          {isSearching && (
            <Loader2 className="absolute right-4 w-5 h-5 text-blue-600 animate-spin" />
          )}
        </div>
      </form>

      {/* Search Results Dropdown */}
      {showResults && query.trim().length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-lg shadow-2xl border border-gray-200 max-h-96 overflow-y-auto">
          {results.length > 0 ? (
            <div className="py-2">
              <div className="px-4 py-2 text-sm text-gray-500 border-b">
                {results.length} result{results.length !== 1 ? 's' : ''} found
              </div>
              {results.map((destination) => (
                <div
                  key={destination.id}
                  onClick={() => handleResultClick(destination)}
                  className="flex items-center gap-4 px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <img
                    src={destination.image}
                    alt={destination.title}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-gray-900 font-medium truncate">{destination.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{destination.location}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-blue-600 font-medium text-sm">{destination.price}</span>
                      <span className="text-xs text-gray-500">{destination.duration}</span>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                        {destination.type}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-4 py-8 text-center">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No destinations found for "{query}"</p>
              <p className="text-sm text-gray-400 mt-1">Try searching for a city, type, or activity</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}