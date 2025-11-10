import { useState } from 'react';
import { Camera, MapPin, Plus, X, Image as ImageIcon, Navigation } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';

interface AddEntryViewProps {
  onStartLiveTracking: () => void;
}

export function AddEntryView({ onStartLiveTracking }: AddEntryViewProps) {
  const [selectedImages, setSelectedImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1603475429038-44361bcde123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
  ]);
  const [location, setLocation] = useState('Current Location');
  const [description, setDescription] = useState('');

  const handleAddImage = () => {
    // In a real app, this would open the camera or gallery
    const mockImages = [
      'https://images.unsplash.com/photo-1688048481392-c425462ac4f1',
      'https://images.unsplash.com/photo-1548932134-3d7d765bece2',
      'https://images.unsplash.com/photo-1639222188528-3498adec4f40',
    ];
    const randomImage = mockImages[Math.floor(Math.random() * mockImages.length)];
    setSelectedImages([...selectedImages, randomImage]);
  };

  const handleRemoveImage = (index: number) => {
    setSelectedImages(selectedImages.filter((_, i) => i !== index));
  };

  return (
    <div className="h-full bg-white flex flex-col pb-20">
      {/* Header */}
      <div className="bg-blue-600 text-white px-4 py-3">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" className="text-white hover:bg-blue-700">
            Cancel
          </Button>
          <h1 className="text-lg">New Entry</h1>
          <Button variant="ghost" size="sm" className="text-white hover:bg-blue-700">
            Save
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Date & Time */}
        <div className="bg-blue-50 px-4 py-3 border-b border-blue-100">
          <div className="text-center text-blue-900">
            <div className="text-sm">Monday, November 10, 2025</div>
            <div className="text-xs text-blue-700">2:30 PM</div>
          </div>
        </div>

        {/* Location */}
        <div className="px-4 py-4 border-b border-gray-200">
          <label className="text-sm text-gray-600 mb-2 block">Location</label>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPin className="h-5 w-5 text-blue-600" />
            </div>
            <Input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Add location"
              className="flex-1"
            />
          </div>
          <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>Auto-detected via GPS</span>
          </div>
        </div>

        {/* Photos */}
        <div className="px-4 py-4 border-b border-gray-200">
          <label className="text-sm text-gray-600 mb-3 block">Photos</label>
          <div className="grid grid-cols-3 gap-3">
            {selectedImages.map((image, index) => (
              <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                <ImageWithFallback
                  src={image}
                  alt={`Selected ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            
            {/* Add Photo Button */}
            <button
              onClick={handleAddImage}
              className="aspect-square rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center gap-1 hover:bg-gray-100 transition-colors"
            >
              <Plus className="h-6 w-6 text-gray-400" />
              <span className="text-xs text-gray-500">Add</span>
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="px-4 py-4 border-b border-gray-200">
          <label className="text-sm text-gray-600 mb-2 block">Description</label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What's happening? Share your experience..."
            className="min-h-[120px] resize-none"
          />
          <div className="mt-2 text-xs text-gray-400 text-right">
            {description.length} characters
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-4 py-4">
          <label className="text-sm text-gray-600 mb-3 block">Quick Add</label>
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Camera className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm">Take Photo</div>
                <div className="text-xs text-gray-500">Camera</div>
              </div>
            </Card>
            
            <Card className="p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors">
              <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
                <ImageIcon className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-sm">Gallery</div>
                <div className="text-xs text-gray-500">Import</div>
              </div>
            </Card>
          </div>
        </div>

        {/* Live Tracking Option */}
        <div className="px-4 py-4 border-t border-gray-200">
          <Card 
            className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4 cursor-pointer hover:from-green-600 hover:to-blue-600 transition-all shadow-lg"
            onClick={onStartLiveTracking}
          >
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                <Navigation className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <div className="text-lg mb-1">Start Live Tracking</div>
                <div className="text-sm text-white/90">
                  Track your journey in real-time with GPS
                </div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-sm">
              <span>📍 Auto-capture locations</span>
              <span>📸 Add photos on-the-go</span>
            </div>
          </Card>
        </div>

        {/* Tips */}
        <div className="px-4 py-4 mb-4">
          <Card className="bg-blue-50 border-blue-100 p-4">
            <div className="text-sm text-blue-900 mb-1">💡 Tips for great entries</div>
            <div className="text-xs text-blue-700 space-y-1">
              <p>• Add multiple photos to capture the moment</p>
              <p>• Include location details for accurate tracking</p>
              <p>• Share your feelings and experiences</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="absolute bottom-20 left-0 right-0 p-4 bg-white border-t border-gray-200">
        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6">
          Publish Entry
        </Button>
      </div>
    </div>
  );
}
