import { MapPin, Star, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SaveButton } from "./SaveButton";

interface DestinationCardProps {
  id?: number;
  image: string;
  title: string;
  location: string;
  price: string;
  rating: number;
  reviews: number;
  onClick?: () => void;
}

export function DestinationCard({
  id,
  image,
  title,
  location,
  price,
  rating,
  reviews,
  onClick,
}: DestinationCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
    >
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {id !== undefined && <SaveButton id={id} className="absolute top-4 left-4 z-10" />}
        {/* Price badge */}
        <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full shadow-lg transform group-hover:scale-110 transition-transform duration-300">
          <div className="text-center">
            <div className="text-blue-600 font-bold text-lg">{price}</div>
            <div className="text-xs text-gray-600 -mt-0.5">Starting price / person</div>
          </div>
        </div>
        
        {/* View details overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <span className="text-blue-600 font-medium">View Details</span>
            <ArrowRight className="w-4 h-4 text-blue-600" />
          </div>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="mb-2 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{title}</h3>
        <div className="flex items-center gap-2 text-gray-600 mb-3">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm truncate">{location}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{rating}</span>
          </div>
          <span className="text-gray-500 text-sm">({reviews.toLocaleString()} reviews)</span>
        </div>
      </div>
    </div>
  );
}