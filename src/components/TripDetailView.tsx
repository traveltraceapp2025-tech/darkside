import { useState } from 'react';
import { ChevronLeft, MapPin, Calendar, Image as ImageIcon, Video, Share2, Download } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface DayEntry {
  day: number;
  date: string;
  location: string;
  entries: Entry[];
}

interface Entry {
  id: string;
  time: string;
  location: string;
  photos: string[];
  note: string;
}

interface TripDetailViewProps {
  tripName: string;
  onBack: () => void;
  onCreateReel: (photos: string[]) => void;
}

const mockTripData: DayEntry[] = [
  {
    day: 1,
    date: 'Nov 8, 2025',
    location: 'Santorini, Greece',
    entries: [
      {
        id: '1',
        time: '09:30 AM',
        location: 'Oia Village',
        photos: [
          'https://images.unsplash.com/photo-1649491814378-ab681f425c7f',
          'https://images.unsplash.com/photo-1430414734948-17ebbe665afa'
        ],
        note: 'Started the day exploring the beautiful blue domes and white buildings. The morning light was perfect!'
      },
      {
        id: '2',
        time: '01:15 PM',
        location: 'Local Taverna',
        photos: ['https://images.unsplash.com/photo-1710732652617-264d6f860546'],
        note: 'Had the most amazing Greek lunch. Fresh seafood and local wine!'
      },
      {
        id: '3',
        time: '06:45 PM',
        location: 'Sunset Point',
        photos: [
          'https://images.unsplash.com/photo-1430414734948-17ebbe665afa',
          'https://images.unsplash.com/photo-1649491814378-ab681f425c7f'
        ],
        note: 'Watched the famous Santorini sunset. Absolutely breathtaking!'
      }
    ]
  },
  {
    day: 2,
    date: 'Nov 9, 2025',
    location: 'Santorini, Greece',
    entries: [
      {
        id: '4',
        time: '08:00 AM',
        location: 'Red Beach',
        photos: [
          'https://images.unsplash.com/photo-1639222188528-3498adec4f40',
          'https://images.unsplash.com/photo-1637511077877-3c6a00eb32ba'
        ],
        note: 'Morning swim at the unique red sand beach. Crystal clear water!'
      },
      {
        id: '5',
        time: '11:30 AM',
        location: 'Ancient Thira',
        photos: ['https://images.unsplash.com/photo-1548932134-3d7d765bece2'],
        note: 'Explored ancient ruins with stunning views of the caldera.'
      },
      {
        id: '6',
        time: '07:00 PM',
        location: 'Fira Town',
        photos: [
          'https://images.unsplash.com/photo-1649491814378-ab681f425c7f',
          'https://images.unsplash.com/photo-1710732652617-264d6f860546'
        ],
        note: 'Evening stroll through the capital. Shopping and dinner!'
      }
    ]
  },
  {
    day: 3,
    date: 'Nov 10, 2025',
    location: 'Santorini, Greece',
    entries: [
      {
        id: '7',
        time: '10:00 AM',
        location: 'Wine Tasting',
        photos: ['https://images.unsplash.com/photo-1710732652617-264d6f860546'],
        note: 'Visited local winery. Tried amazing Assyrtiko wine!'
      },
      {
        id: '8',
        time: '03:00 PM',
        location: 'Boat Tour',
        photos: [
          'https://images.unsplash.com/photo-1639222188528-3498adec4f40',
          'https://images.unsplash.com/photo-1637511077877-3c6a00eb32ba',
          'https://images.unsplash.com/photo-1430414734948-17ebbe665afa'
        ],
        note: 'Sailing around the caldera. Hot springs and volcanic islands!'
      }
    ]
  }
];

export function TripDetailView({ tripName, onBack, onCreateReel }: TripDetailViewProps) {
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);

  // Get all photos from the trip
  const allPhotos = mockTripData.flatMap(day => 
    day.entries.flatMap(entry => entry.photos)
  );

  const totalPhotos = allPhotos.length;
  const totalDays = mockTripData.length;
  const totalEntries = mockTripData.reduce((acc, day) => acc + day.entries.length, 0);

  const togglePhotoSelection = (photo: string) => {
    setSelectedPhotos(prev => 
      prev.includes(photo) 
        ? prev.filter(p => p !== photo)
        : [...prev, photo]
    );
  };

  const handleCreateReel = () => {
    if (selectedPhotos.length > 0) {
      onCreateReel(selectedPhotos);
    }
  };

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-b from-blue-600 to-blue-500 text-white px-4 py-3">
        <div className="flex items-center gap-3 mb-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-white/20 -ml-2"
            onClick={onBack}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl">{tripName}</h1>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
            <Share2 className="h-5 w-5" />
          </Button>
        </div>

        {/* Trip Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
            <div className="text-2xl">{totalDays}</div>
            <div className="text-xs opacity-80">Days</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
            <div className="text-2xl">{totalEntries}</div>
            <div className="text-xs opacity-80">Entries</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 text-center">
            <div className="text-2xl">{totalPhotos}</div>
            <div className="text-xs opacity-80">Photos</div>
          </div>
        </div>
      </div>

      {/* Create Reel Button */}
      {selectedPhotos.length > 0 && (
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 flex items-center justify-between">
          <div>
            <div className="text-sm">{selectedPhotos.length} photos selected</div>
            <div className="text-xs opacity-90">Tap photos to select/deselect</div>
          </div>
          <Button 
            className="bg-white text-purple-600 hover:bg-gray-100"
            onClick={handleCreateReel}
          >
            <Video className="h-4 w-4 mr-2" />
            Create Reel
          </Button>
        </div>
      )}

      {/* Tabs */}
      <Tabs defaultValue="timeline" className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-gray-200">
          <TabsList className="w-full justify-start px-4">
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
            <TabsTrigger value="map">Map</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="timeline" className="flex-1 overflow-y-auto pb-4 mt-0">
          <div className="space-y-4 pt-4">
            {mockTripData.map((day) => (
              <div key={day.day}>
                {/* Day Header */}
                <div className="sticky top-0 z-10 bg-white border-y border-gray-200 px-4 py-3 mb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="default" className="bg-blue-600">Day {day.day}</Badge>
                        <span className="text-sm">{day.date}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {day.location}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">{day.entries.length} entries</div>
                      <div className="text-xs text-gray-500">
                        {day.entries.reduce((acc, e) => acc + e.photos.length, 0)} photos
                      </div>
                    </div>
                  </div>
                </div>

                {/* Day Entries */}
                <div className="px-4 space-y-3">
                  {day.entries.map((entry) => (
                    <Card key={entry.id} className="p-4">
                      {/* Entry Header */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Calendar className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm">{entry.time}</div>
                          <div className="text-xs text-gray-500">{entry.location}</div>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {entry.photos.length} photos
                        </Badge>
                      </div>

                      {/* Photos Grid */}
                      <div className="grid grid-cols-3 gap-2 mb-3">
                        {entry.photos.map((photo, idx) => (
                          <div 
                            key={idx} 
                            className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer ${
                              selectedPhotos.includes(photo) ? 'ring-4 ring-blue-500' : ''
                            }`}
                            onClick={() => togglePhotoSelection(photo)}
                          >
                            <ImageWithFallback
                              src={photo}
                              alt={`${entry.location} photo ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                            {selectedPhotos.includes(photo) && (
                              <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
                                <div className="h-6 w-6 bg-blue-600 rounded-full text-white flex items-center justify-center text-xs">
                                  {selectedPhotos.indexOf(photo) + 1}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Note */}
                      {entry.note && (
                        <p className="text-sm text-gray-700">{entry.note}</p>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="gallery" className="flex-1 overflow-y-auto pb-4 mt-0">
          <div className="p-4">
            <div className="mb-4">
              <h3 className="text-sm mb-2">All Photos ({totalPhotos})</h3>
              <p className="text-xs text-gray-500">Tap photos to select for reel creation</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {allPhotos.map((photo, idx) => (
                <div 
                  key={idx} 
                  className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer ${
                    selectedPhotos.includes(photo) ? 'ring-4 ring-blue-500' : ''
                  }`}
                  onClick={() => togglePhotoSelection(photo)}
                >
                  <ImageWithFallback
                    src={photo}
                    alt={`Photo ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {selectedPhotos.includes(photo) && (
                    <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
                      <div className="h-8 w-8 bg-blue-600 rounded-full text-white flex items-center justify-center">
                        {selectedPhotos.indexOf(photo) + 1}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="map" className="flex-1 overflow-hidden mt-0">
          <div className="h-full bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <MapPin className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Interactive map view</p>
              <p className="text-xs">Showing all locations from this trip</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
