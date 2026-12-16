/**
 * DestinationGallery - Usage Examples
 * 
 * This file demonstrates how to use the DestinationGallery component
 * with different configurations and use cases.
 */

import { DestinationGallery } from './DestinationGallery';

/**
 * Example 1: Basic Usage (Read-Only)
 * Display gallery for a specific destination without editing capabilities
 */
export function BasicGalleryExample() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <DestinationGallery
        destinationId={1}
        destinationTitle="Taj Mahal Heritage Tour"
        editable={false}
      />
    </div>
  );
}

/**
 * Example 2: Editable Gallery
 * Allow users to upload and delete images
 */
export function EditableGalleryExample() {
  const handleImagesChange = (newImages: string[]) => {
    console.log('Gallery images updated:', newImages);
    // You can save to localStorage, send to backend, etc.
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <DestinationGallery
        destinationId={2}
        destinationTitle="Goa Beach Paradise"
        editable={true}
        onImagesChange={handleImagesChange}
      />
    </div>
  );
}

/**
 * Example 3: Multiple Galleries on One Page
 * Display galleries for different destinations
 */
export function MultipleGalleriesExample() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <div>
        <h2 className="mb-6">Taj Mahal Gallery</h2>
        <DestinationGallery
          destinationId={1}
          destinationTitle="Taj Mahal Heritage Tour"
        />
      </div>

      <div>
        <h2 className="mb-6">Goa Gallery</h2>
        <DestinationGallery
          destinationId={2}
          destinationTitle="Goa Beach Paradise"
        />
      </div>

      <div>
        <h2 className="mb-6">Kerala Gallery</h2>
        <DestinationGallery
          destinationId={3}
          destinationTitle="Kerala Backwaters"
        />
      </div>
    </div>
  );
}

/**
 * Example 4: Gallery with Custom Container
 * Use the gallery within a custom layout
 */
export function CustomContainerExample() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h1 className="mb-2">Destination Photos</h1>
            <p className="text-gray-600">
              Explore stunning images of this beautiful destination
            </p>
          </div>

          <DestinationGallery
            destinationId={5}
            destinationTitle="Ladakh Adventure"
          />

          <div className="mt-8 pt-8 border-t">
            <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Book This Trip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Example 5: Conditional Gallery Display
 * Only show gallery if images are available
 */
export function ConditionalGalleryExample() {
  const destinationId = 1;
  const hasImages = true; // You can check with hasDestinationImages(destinationId)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {hasImages ? (
        <DestinationGallery
          destinationId={destinationId}
          destinationTitle="Taj Mahal Heritage Tour"
        />
      ) : (
        <div className="bg-gray-100 p-8 rounded-lg text-center">
          <p className="text-gray-600">No images available for this destination yet.</p>
        </div>
      )}
    </div>
  );
}

/**
 * Example 6: Gallery in a Modal/Dialog
 */
export function ModalGalleryExample() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        View Gallery
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h3>Photo Gallery</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <DestinationGallery
                destinationId={1}
                destinationTitle="Taj Mahal Heritage Tour"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Note: Add 'import React from "react";' if using useState in Example 6
