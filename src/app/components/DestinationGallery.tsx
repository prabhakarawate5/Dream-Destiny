import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Upload, Trash2, Image as ImageIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { loadGalleryImages } from '../data/destinationImages';
import { listImages } from '../store/dataService';

interface DestinationGalleryProps {
  destinationId: number;
  destinationTitle: string;
  editable?: boolean;
  onImagesChange?: (images: string[]) => void;
}

/**
 * DestinationGallery - Reusable gallery component with local image support
 * 
 * Features:
 * - Displays local destination images
 * - Responsive grid layout
 * - Lazy loading
 * - Hover zoom effects
 * - Fullscreen lightbox
 * - Keyboard navigation
 * - Empty state handling
 * - Image upload (optional)
 * - Delete functionality (optional)
 */
export function DestinationGallery({ 
  destinationId, 
  destinationTitle,
  editable = false,
  onImagesChange 
}: DestinationGalleryProps) {
  const [images, setImages] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Owner-uploaded photos first, then verified photos, topped up to 10+ with photos that actually load
  useEffect(() => {
    setIsLoading(true);
    let cancel = () => {};
    let alive = true;
    const t = setTimeout(() => setIsLoading(false), 6000);
    listImages(destinationId)
      .catch(() => [])
      .then((own) => {
        if (!alive) return;
        let first = true;
        cancel = loadGalleryImages(destinationId, (imgs) => {
          setImages(imgs);
          if (first) { first = false; setIsLoading(false); }
        }, 12, own.map((i) => i.url));
      });
    return () => { alive = false; cancel(); clearTimeout(t); };
  }, [destinationId]);

  // Handle file upload (for editable mode)
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || !editable) return;

    const newImages: string[] = [];
    let filesProcessed = 0;

    Array.from(files).forEach((file) => {
      // Validate file type
      if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
        alert(`Invalid file type: ${file.name}. Only JPG, PNG, and WebP are allowed.`);
        return;
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        alert(`File too large: ${file.name}. Maximum size is 5MB.`);
        return;
      }

      // Create object URL for preview
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          newImages.push(e.target.result as string);
          filesProcessed++;

          // When all files are processed
          if (filesProcessed === files.length) {
            const updatedImages = [...images, ...newImages];
            setImages(updatedImages);
            onImagesChange?.(updatedImages);
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Handle image deletion
  const handleDeleteImage = (index: number) => {
    if (!editable) return;

    const confirmed = window.confirm('Are you sure you want to delete this image?');
    if (!confirmed) return;

    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
    onImagesChange?.(updatedImages);

    // Close lightbox if currently viewing deleted image
    if (selectedIndex === index) {
      setSelectedIndex(null);
    }
  };

  // Lightbox controls
  const openFullscreen = (index: number) => {
    setSelectedIndex(index);
    setCurrentIndex(index);
  };

  const closeFullscreen = () => {
    setSelectedIndex(null);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'Escape') closeFullscreen();
  };

  // Display photos (show first 8, or all if showAll is true)
  const displayImages = showAll ? images : images.slice(0, 8);

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-gray-900">Photo Gallery</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square bg-gray-200 animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  // Empty state
  if (images.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-gray-900">Photo Gallery</h3>
          {editable && (
            <label className="cursor-pointer bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Upload Photos
              <input
                type="file"
                multiple
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          )}
        </div>
        
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
          <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h4 className="text-gray-900 mb-2">No images available</h4>
          <p className="text-gray-600 text-sm mb-4">
            {editable 
              ? 'Upload your own photos to create a beautiful gallery for this destination.'
              : 'Images for this destination will be added soon.'}
          </p>
          {editable && (
            <label className="inline-block cursor-pointer bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all">
              <input
                type="file"
                multiple
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleFileUpload}
                className="hidden"
              />
              Choose Files
            </label>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Gallery Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <h3 className="text-gray-900">
              Photo Gallery ({images.length} {images.length === 1 ? 'photo' : 'photos'})
            </h3>
            {images.length > 8 && !showAll && (
              <button
                onClick={() => setShowAll(true)}
                className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-2 transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                Show All Photos
              </button>
            )}
          </div>
          
          {editable && (
            <label className="cursor-pointer bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all flex items-center gap-2 shadow-md hover:shadow-lg">
              <Upload className="w-4 h-4" />
              Add Photos
              <input
                type="file"
                multiple
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          )}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {displayImages.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square cursor-pointer overflow-hidden rounded-xl group shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <ImageWithFallback
                src={image}
                alt={`${destinationTitle} - Photo ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/20 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={() => openFullscreen(index)}
                    className="bg-white/90 hover:bg-white text-gray-900 px-4 py-2 rounded-lg flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-all"
                    aria-label="View fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                    View
                  </button>
                </div>
                
                {/* Photo Counter Badge */}
                <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
                  {index + 1} / {images.length}
                </div>

                {/* Delete Button (editable mode) */}
                {editable && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteImage(index);
                    }}
                    className="absolute bottom-2 right-2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors"
                    aria-label="Delete image"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Show Less Button */}
        {showAll && images.length > 8 && (
          <button
            onClick={() => setShowAll(false)}
            className="w-full py-3 text-blue-600 hover:text-blue-700 text-sm font-medium hover:bg-blue-50 rounded-lg transition-colors"
          >
            Show Less
          </button>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/97 z-50 flex items-center justify-center"
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          {/* Close Button */}
          <button
            onClick={closeFullscreen}
            className="absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-colors z-10"
            aria-label="Close fullscreen"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-colors z-10"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>

          {/* Main Image */}
          <div className="max-w-7xl max-h-[90vh] px-16">
            <ImageWithFallback
              src={images[currentIndex]}
              alt={`${destinationTitle} - Photo ${currentIndex + 1}`}
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
          </div>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-colors z-10"
            aria-label="Next photo"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full">
            <span className="text-white text-sm font-medium">
              {currentIndex + 1} / {images.length}
            </span>
          </div>

          {/* Thumbnail Navigation */}
          <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex gap-2 max-w-4xl overflow-x-auto px-4 py-2 scrollbar-hide">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all hover:scale-110 ${
                  index === currentIndex 
                    ? 'border-white scale-110 shadow-lg' 
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
                aria-label={`Go to photo ${index + 1}`}
              >
                <ImageWithFallback
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
