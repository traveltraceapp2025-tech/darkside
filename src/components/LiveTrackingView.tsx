import { useState, useEffect } from 'react';
import { MapPin, Pause, Play, Camera, X, Save, Navigation, Clock, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

interface Pin {
  id: string;
  location: string;
  timestamp: string;
  photos: string[];
  note: string;
}

interface LiveTrackingViewProps {
  onBack: () => void;
}

export function LiveTrackingView({ onBack }: LiveTrackingViewProps) {
  const [isTracking, setIsTracking] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [distance, setDistance] = useState(0);
  const [pins, setPins] = useState<Pin[]>([]);
  const [showPinDialog, setShowPinDialog] = useState(false);
  const [currentPin, setCurrentPin] = useState<Partial<Pin>>({
    location: '',
    note: '',
    photos: []
  });

  // Simulate tracking timer
  useEffect(() => {
    if (isTracking && !isPaused) {
      const interval = setInterval(() => {
        setDuration(prev => prev + 1);
        // Simulate distance increase (random between 0.01-0.05 km per second)
        setDistance(prev => prev + (Math.random() * 0.04 + 0.01));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isTracking, isPaused]);

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTogglePause = () => {
    setIsPaused(!isPaused);
  };

  const handleDropPin = () => {
    setCurrentPin({
      location: 'Current Location',
      note: '',
      photos: []
    });
    setShowPinDialog(true);
  };

  const handleAddPhotoToPin = () => {
    // Mock photo URL
    const mockPhotos = [
      'https://images.unsplash.com/photo-1548932134-3d7d765bece2',
      'https://images.unsplash.com/photo-1639222188528-3498adec4f40',
      'https://images.unsplash.com/photo-1688048481392-c425462ac4f1',
    ];
    const randomPhoto = mockPhotos[Math.floor(Math.random() * mockPhotos.length)];
    setCurrentPin(prev => ({
      ...prev,
      photos: [...(prev.photos || []), randomPhoto]
    }));
  };

  const handleSavePin = () => {
    const newPin: Pin = {
      id: Date.now().toString(),
      location: currentPin.location || 'Current Location',
      timestamp: new Date().toLocaleTimeString(),
      photos: currentPin.photos || [],
      note: currentPin.note || ''
    };
    setPins([...pins, newPin]);
    setShowPinDialog(false);
    setCurrentPin({ location: '', note: '', photos: [] });
  };

  const handleEndTrip = () => {
    // In a real app, this would save the trip
    alert('Trip saved successfully!');
    onBack();
  };

  return (
    <div className="h-full bg-white flex flex-col pb-20">
      {/* Header */}
      <div className={`${isPaused ? 'bg-orange-600' : 'bg-green-600'} text-white px-4 py-3 transition-colors`}>
        <div className="flex items-center justify-between mb-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-white/20"
            onClick={onBack}
          >
            <X className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${isPaused ? 'bg-orange-300' : 'bg-green-300 animate-pulse'}`} />
            <span className="text-sm">{isPaused ? 'Paused' : 'Tracking Active'}</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-white/20"
            onClick={handleEndTrip}
          >
            <Save className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Trip Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
            <Clock className="h-4 w-4 mx-auto mb-1" />
            <div className="text-lg">{formatDuration(duration)}</div>
            <div className="text-xs opacity-80">Duration</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
            <TrendingUp className="h-4 w-4 mx-auto mb-1" />
            <div className="text-lg">{distance.toFixed(2)} km</div>
            <div className="text-xs opacity-80">Distance</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
            <MapPin className="h-4 w-4 mx-auto mb-1" />
            <div className="text-lg">{pins.length}</div>
            <div className="text-xs opacity-80">Pins</div>
          </div>
        </div>
      </div>

      {/* Map View */}
      <div className="flex-1 relative bg-gradient-to-br from-blue-50 to-green-50">
        {/* Mock Map with Route */}
        <div className="absolute inset-0">
          {/* Route Path */}
          <svg className="w-full h-full absolute inset-0">
            <path
              d="M50,400 Q150,350 200,300 T300,200 T350,150"
              stroke={isPaused ? '#f97316' : '#10b981'}
              strokeWidth="4"
              fill="none"
              strokeDasharray={isPaused ? '10,5' : '0'}
            />
            {/* Animated tracking dot */}
            {!isPaused && (
              <circle cx="350" cy="150" r="6" fill="#10b981">
                <animate
                  attributeName="r"
                  values="6;10;6"
                  dur="1.5s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="1;0.5;1"
                  dur="1.5s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
          </svg>

          {/* Pins on Map */}
          {pins.map((pin, index) => (
            <div
              key={pin.id}
              className="absolute"
              style={{
                top: `${30 + index * 15}%`,
                left: `${20 + index * 10}%`
              }}
            >
              <MapPin className="h-6 w-6 text-blue-600 fill-blue-600 drop-shadow-lg" />
              {pin.photos.length > 0 && (
                <div className="absolute -top-1 -right-1 bg-blue-600 text-white rounded-full h-4 w-4 flex items-center justify-center text-xs">
                  {pin.photos.length}
                </div>
              )}
            </div>
          ))}

          {/* Current Location Marker */}
          <div className="absolute" style={{ top: '20%', right: '15%' }}>
            <div className={`relative ${isPaused ? '' : 'animate-pulse'}`}>
              <Navigation className={`h-8 w-8 ${isPaused ? 'text-orange-600' : 'text-green-600'} fill-current drop-shadow-lg`} />
              <div className={`absolute inset-0 ${isPaused ? 'bg-orange-600' : 'bg-green-600'} rounded-full opacity-20 animate-ping`} />
            </div>
          </div>
        </div>

        {/* Current Location Info */}
        <div className="absolute top-4 left-4 right-4">
          <Card className="bg-white/95 backdrop-blur-sm p-3 shadow-lg">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-blue-600" />
              <span>San Francisco, CA</span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </Card>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="p-4 bg-white border-t border-gray-200 space-y-3">
        {/* Pause/Resume Button */}
        <Button
          onClick={handleTogglePause}
          className={`w-full py-6 ${
            isPaused 
              ? 'bg-green-600 hover:bg-green-700' 
              : 'bg-orange-600 hover:bg-orange-700'
          } text-white`}
        >
          {isPaused ? (
            <>
              <Play className="h-5 w-5 mr-2" />
              Resume Tracking
            </>
          ) : (
            <>
              <Pause className="h-5 w-5 mr-2" />
              Pause Tracking
            </>
          )}
        </Button>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="py-6"
            onClick={handleDropPin}
          >
            <MapPin className="h-5 w-5 mr-2" />
            Drop Pin
          </Button>
          <Button
            variant="outline"
            className="py-6"
            onClick={() => {
              setCurrentPin({ location: '', note: '', photos: [] });
              handleAddPhotoToPin();
              setShowPinDialog(true);
            }}
          >
            <Camera className="h-5 w-5 mr-2" />
            Quick Photo
          </Button>
        </div>
      </div>

      {/* Pins List */}
      {pins.length > 0 && (
        <div className="absolute bottom-32 left-0 right-0 max-h-48 overflow-y-auto bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-2 bg-gray-50 border-b border-gray-200">
            <span className="text-xs text-gray-600">Trip Pins ({pins.length})</span>
          </div>
          <div className="divide-y">
            {pins.map((pin) => (
              <div key={pin.id} className="p-3 flex items-center gap-3 hover:bg-gray-50">
                <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm truncate">{pin.location}</div>
                  <div className="text-xs text-gray-500">{pin.timestamp}</div>
                  {pin.note && <div className="text-xs text-gray-600 truncate mt-1">{pin.note}</div>}
                </div>
                {pin.photos.length > 0 && (
                  <div className="flex -space-x-2">
                    {pin.photos.slice(0, 3).map((photo, idx) => (
                      <div key={idx} className="h-8 w-8 rounded-full overflow-hidden border-2 border-white">
                        <ImageWithFallback
                          src={photo}
                          alt="Pin photo"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                    {pin.photos.length > 3 && (
                      <div className="h-8 w-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs">
                        +{pin.photos.length - 3}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pin Dialog */}
      <Dialog open={showPinDialog} onOpenChange={setShowPinDialog}>
        <DialogContent className="max-w-[90%] rounded-lg">
          <DialogHeader>
            <DialogTitle>Add Pin Details</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {/* Location */}
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Location</label>
              <Input
                value={currentPin.location}
                onChange={(e) => setCurrentPin({ ...currentPin, location: e.target.value })}
                placeholder="Enter location name"
              />
            </div>

            {/* Photos */}
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Photos</label>
              <div className="grid grid-cols-4 gap-2">
                {currentPin.photos?.map((photo, idx) => (
                  <div key={idx} className="relative aspect-square rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src={photo}
                      alt={`Photo ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => {
                        setCurrentPin({
                          ...currentPin,
                          photos: currentPin.photos?.filter((_, i) => i !== idx)
                        });
                      }}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={handleAddPhotoToPin}
                  className="aspect-square rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center hover:bg-gray-100"
                >
                  <Camera className="h-5 w-5 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Note */}
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Note</label>
              <Textarea
                value={currentPin.note}
                onChange={(e) => setCurrentPin({ ...currentPin, note: e.target.value })}
                placeholder="Add a note about this location..."
                className="min-h-[80px]"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowPinDialog(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                onClick={handleSavePin}
              >
                Save Pin
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
