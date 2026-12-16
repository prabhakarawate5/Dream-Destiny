import { destinations } from "../data/destinations";
import { Star, MapPin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface SearchResultsProps {
  query: string;
  onClose: () => void;
}

export function SearchResults({ query, onClose }: SearchResultsProps) {
  const filteredResults = destinations.filter(
    (dest) =>
      dest.title.toLowerCase().includes(query.toLowerCase()) ||
      dest.location.toLowerCase().includes(query.toLowerCase()) ||
      dest.type.toLowerCase().includes(query.toLowerCase())
  );

  if (!query) {
    return null;
  }

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-2xl max-h-96 overflow-y-auto z-50">
      {filteredResults.length > 0 ? (
        <div className="p-2">
          <p className="px-3 py-2 text-sm text-gray-500">
            Found {filteredResults.length} results
          </p>
          {filteredResults.map((result) => (
            <div
              key={result.id}
              className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
              onClick={onClose}
            >
              <ImageWithFallback
                src={result.image}
                alt={result.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h4 className="text-sm mb-1">{result.title}</h4>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <MapPin className="w-3 h-3" />
                  <span>{result.location}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-blue-600 mb-1">{result.price}</p>
                <div className="flex items-center gap-1 text-xs">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span>{result.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-8 text-center text-gray-500">
          <p>No results found for "{query}"</p>
          <p className="text-sm mt-2">Try searching for cities, experiences, or trip types</p>
        </div>
      )}
    </div>
  );
}
