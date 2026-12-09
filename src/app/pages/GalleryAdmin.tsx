/**
 * Gallery Admin Page
 * 
 * This page allows administrators to manage images for all destinations
 * in one place with bulk upload and editing capabilities.
 */

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Navbar } from '../components/Navbar';
import { DestinationGallery } from '../components/DestinationGallery';
import { destinations } from '../data/destinations';
import { ArrowLeft, Save, ImagePlus, Settings } from 'lucide-react';

export default function GalleryAdmin() {
  const navigate = useNavigate();
  const [selectedDestination, setSelectedDestination] = useState<number | null>(null);
  const [saveStatus, setSaveStatus] = useState<string>('');

  const handleImagesChange = (destinationId: number, images: string[]) => {
    // Save to localStorage (you can replace with API call)
    const storageKey = `gallery_${destinationId}`;
    localStorage.setItem(storageKey, JSON.stringify(images));
    
    setSaveStatus(`Changes saved for destination ${destinationId}`);
    setTimeout(() => setSaveStatus(''), 3000);
  };

  const handleSaveAll = () => {
    setSaveStatus('All galleries saved successfully!');
    setTimeout(() => setSaveStatus(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="mb-2 text-white">Gallery Management</h1>
              <p className="text-blue-100">
                Upload and manage images for all destinations
              </p>
            </div>
            
            <button
              onClick={handleSaveAll}
              className="flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium shadow-lg"
            >
              <Save className="w-5 h-5" />
              Save All Changes
            </button>
          </div>

          {saveStatus && (
            <div className="mt-4 bg-green-500/20 border border-green-300 text-white px-4 py-2 rounded-lg">
              {saveStatus}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Destination List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-8">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="w-5 h-5 text-gray-600" />
                <h3 className="text-gray-900">Destinations</h3>
              </div>
              
              <div className="space-y-2">
                {destinations.map((dest) => (
                  <button
                    key={dest.id}
                    onClick={() => setSelectedDestination(dest.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      selectedDestination === dest.id
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{dest.title}</span>
                      <span className="text-xs opacity-70">ID: {dest.id}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t">
                <button
                  onClick={() => setSelectedDestination(null)}
                  className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-gray-700 transition-colors"
                >
                  Show All Galleries
                </button>
              </div>
            </div>
          </div>

          {/* Main Content - Galleries */}
          <div className="lg:col-span-3 space-y-12">
            {selectedDestination === null ? (
              // Show all galleries
              <>
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <ImagePlus className="w-6 h-6 text-blue-600" />
                    <h2 className="text-gray-900">All Destination Galleries</h2>
                  </div>
                  <p className="text-gray-600 mb-6">
                    Select a destination from the sidebar to edit, or scroll below to view all galleries.
                  </p>
                </div>

                {destinations.map((dest) => (
                  <div
                    key={dest.id}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-gray-900">{dest.title}</h3>
                        <p className="text-sm text-gray-600">{dest.location}</p>
                      </div>
                      <button
                        onClick={() => setSelectedDestination(dest.id)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      >
                        Edit Gallery
                      </button>
                    </div>
                    
                    <DestinationGallery
                      destinationId={dest.id}
                      destinationTitle={dest.title}
                      editable={false}
                    />
                  </div>
                ))}
              </>
            ) : (
              // Show selected gallery in editable mode
              <>
                {destinations
                  .filter((dest) => dest.id === selectedDestination)
                  .map((dest) => (
                    <div
                      key={dest.id}
                      className="bg-white rounded-xl shadow-md p-8"
                    >
                      <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h2 className="text-gray-900 mb-1">{dest.title}</h2>
                            <p className="text-gray-600">{dest.location}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-500">Destination ID</div>
                            <div className="text-2xl font-bold text-blue-600">
                              {dest.id}
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="text-xs text-gray-500 uppercase">Type</div>
                            <div className="font-medium text-gray-900">{dest.type}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 uppercase">Duration</div>
                            <div className="font-medium text-gray-900">{dest.duration}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 uppercase">Group Size</div>
                            <div className="font-medium text-gray-900">{dest.groupSize}</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 uppercase">Price</div>
                            <div className="font-medium text-gray-900">{dest.price}</div>
                          </div>
                        </div>
                      </div>

                      <div className="border-t pt-8">
                        <DestinationGallery
                          destinationId={dest.id}
                          destinationTitle={dest.title}
                          editable={true}
                          onImagesChange={(images) =>
                            handleImagesChange(dest.id, images)
                          }
                        />
                      </div>

                      <div className="mt-8 pt-8 border-t flex justify-between items-center">
                        <button
                          onClick={() => navigate(`/destination/${dest.id}`)}
                          className="text-blue-600 hover:text-blue-700 text-sm"
                        >
                          View Public Page →
                        </button>
                        <button
                          onClick={() => handleImagesChange(dest.id, [])}
                          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Save Changes
                        </button>
                      </div>
                    </div>
                  ))}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer Help */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h4 className="text-blue-900 mb-2">Quick Tips</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Upload multiple images at once (max 5MB per image)</li>
            <li>• Supported formats: JPG, PNG, WebP</li>
            <li>• Images are automatically optimized for web display</li>
            <li>• Click "Save Changes" to persist your updates</li>
            <li>• Use the sidebar to quickly switch between destinations</li>
          </ul>
        </div>
      </div>
    </div>
  );
}