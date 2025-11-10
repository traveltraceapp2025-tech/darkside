import { MapPin, Plane, Navigation } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface MapLocation {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  image: string;
  visits: number;
}

const mockLocations: MapLocation[] = [
  { id: '1', name: 'Santorini', country: 'Greece', lat: 36.39, lng: 25.46, image: 'https://images.unsplash.com/photo-1649491814378-ab681f425c7f', visits: 3 },
  { id: '2', name: 'Bali', country: 'Indonesia', lat: -8.34, lng: 115.09, image: 'https://images.unsplash.com/photo-1639222188528-3498adec4f40', visits: 5 },
  { id: '3', name: 'Kyoto', country: 'Japan', lat: 35.01, lng: 135.76, image: 'https://images.unsplash.com/photo-1684613998803-83fe7787db15', visits: 2 },
  { id: '4', name: 'Swiss Alps', country: 'Switzerland', lat: 46.52, lng: 7.99, image: 'https://images.unsplash.com/photo-1548932134-3d7d765bece2', visits: 4 },
  { id: '5', name: 'New York', country: 'USA', lat: 40.71, lng: -74.00, image: 'https://images.unsplash.com/photo-1688048481392-c425462ac4f1', visits: 6 },
];

export function MapView() {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl">Travel Map</h1>
          <Button variant="ghost" size="sm" className="gap-2">
            <Navigation className="h-4 w-4" />
            <span className="text-sm">Current</span>
          </Button>
        </div>
      </div>

      {/* Map Placeholder - In a real app, this would be an interactive map */}
      <div className="flex-1 relative bg-gradient-to-br from-blue-50 to-blue-100">
        {/* Mock Map Background */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 400 600">
            {/* World map simplified paths */}
            <path
              d="M100,150 Q120,140 140,145 T180,150 L200,140 L220,155 L240,150 M80,180 L100,175 L120,185 L140,180 M150,200 L180,190 L210,200"
              stroke="#3b82f6"
              strokeWidth="2"
              fill="none"
              opacity="0.3"
            />
          </svg>
        </div>

        {/* Location Markers */}
        <div className="absolute inset-0">
          {/* Connection lines */}
          <svg className="w-full h-full absolute inset-0">
            <path
              d="M120,250 Q180,200 240,280 T300,200 T350,300"
              stroke="#3b82f6"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
              opacity="0.4"
            />
          </svg>

          {/* Pins */}
          <div className="absolute top-[30%] left-[20%]">
            <MapPin className="h-8 w-8 text-blue-600 fill-blue-600 drop-shadow-lg animate-bounce" style={{ animationDuration: '2s' }} />
          </div>
          <div className="absolute top-[45%] left-[50%]">
            <MapPin className="h-8 w-8 text-blue-600 fill-blue-600 drop-shadow-lg" />
          </div>
          <div className="absolute top-[25%] left-[70%]">
            <MapPin className="h-8 w-8 text-blue-600 fill-blue-600 drop-shadow-lg" />
          </div>
          <div className="absolute top-[60%] left-[35%]">
            <MapPin className="h-8 w-8 text-blue-600 fill-blue-600 drop-shadow-lg" />
          </div>
          <div className="absolute top-[40%] left-[85%]">
            <MapPin className="h-8 w-8 text-blue-600 fill-blue-600 drop-shadow-lg" />
          </div>

          {/* Plane icon for travel route */}
          <div className="absolute top-[35%] left-[65%]">
            <Plane className="h-5 w-5 text-blue-500 fill-blue-500 rotate-45" />
          </div>
        </div>

        {/* Stats Overlay */}
        <div className="absolute top-4 left-4 right-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-500">Total Distance</div>
                <div className="text-xl text-blue-600">18,542 km</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center pt-3 border-t border-gray-200">
              <div>
                <div className="text-lg">47</div>
                <div className="text-xs text-gray-500">Countries</div>
              </div>
              <div>
                <div className="text-lg">234</div>
                <div className="text-xs text-gray-500">Cities</div>
              </div>
              <div>
                <div className="text-lg">1,247</div>
                <div className="text-xs text-gray-500">Photos</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Locations List */}
      <div className="bg-white border-t border-gray-200 pb-20">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm">Recent Locations</h3>
            <Badge variant="secondary" className="text-xs">{mockLocations.length} places</Badge>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {mockLocations.map((location) => (
              <div key={location.id} className="flex-shrink-0 w-32">
                <div className="relative aspect-square rounded-lg overflow-hidden mb-2">
                  <ImageWithFallback
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {location.visits}
                  </div>
                </div>
                <div className="text-xs truncate">{location.name}</div>
                <div className="text-xs text-gray-500 truncate">{location.country}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
