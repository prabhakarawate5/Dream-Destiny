import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PhotoGalleryProps {
  photos: string[];
  title: string;
}

export function PhotoGallery({ photos, title }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const openFullscreen = (index: number) => {
    setSelectedIndex(index);
    setCurrentIndex(index);
  };

  const closeFullscreen = () => {
    setSelectedIndex(null);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'Escape') closeFullscreen();
  };

  // Show first 8 photos in grid, or all if showAll is true
  const displayPhotos = showAll ? photos : photos.slice(0, 8);

  return (
    <>
      {/* Gallery Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-gray-900">Photo Gallery ({photos.length} photos)</h3>
          {photos.length > 8 && !showAll && (
            <button
              onClick={() => setShowAll(true)}
              className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-2"
            >
              <Maximize2 className="w-4 h-4" />
              Show All Photos
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {displayPhotos.map((photo, index) => (
            <div
              key={index}
              className="relative aspect-square cursor-pointer overflow-hidden rounded-lg group"
              onClick={() => openFullscreen(index)}
            >
              <ImageWithFallback
                src={photo}
                alt={`${title} - Photo ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                  <Maximize2 className="w-5 h-5" />
                  View
                </span>
              </div>
              {/* Photo number badge */}
              <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                {index + 1} / {photos.length}
              </div>
            </div>
          ))}
        </div>
        
        {showAll && photos.length > 8 && (
          <button
            onClick={() => setShowAll(false)}
            className="w-full py-2 text-blue-600 hover:text-blue-700 text-sm"
          >
            Show Less
          </button>
        )}
      </div>

      {/* Fullscreen Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          {/* Close Button */}
          <button
            onClick={closeFullscreen}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
            aria-label="Close"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>

          {/* Image */}
          <div className="max-w-7xl max-h-[90vh] px-16">
            <ImageWithFallback
              src={photos[currentIndex]}
              alt={`${title} - Photo ${currentIndex + 1}`}
              className="max-w-full max-h-[90vh] object-contain"
            />
          </div>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
            aria-label="Next photo"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/10 px-4 py-2 rounded-full">
            <span className="text-white text-sm">
              {currentIndex + 1} / {photos.length}
            </span>
          </div>

          {/* Thumbnails */}
          <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex gap-2 max-w-4xl overflow-x-auto px-4 scrollbar-hide">
            {photos.map((photo, index) => (
              <div
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-16 h-16 flex-shrink-0 cursor-pointer rounded overflow-hidden border-2 transition-all hover:scale-110 ${ 
                  index === currentIndex ? 'border-white scale-110' : 'border-transparent'
                }`}
              >
                <ImageWithFallback
                  src={photo}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}