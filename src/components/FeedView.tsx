import { MapPin, Heart, MessageCircle, Share2, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Avatar } from './ui/avatar';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface TripEntry {
  id: string;
  location: string;
  country: string;
  date: string;
  image: string;
  description: string;
  likes: number;
  comments: number;
  distance: string;
}

const mockEntries: TripEntry[] = [
  {
    id: '1',
    location: 'Santorini',
    country: 'Greece',
    date: 'Nov 8, 2025',
    image: 'https://images.unsplash.com/photo-1649491814378-ab681f425c7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldXJvcGVhbiUyMHN0cmVldCUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjI3NTQ3NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Finally made it to this beautiful island! The sunset views are absolutely breathtaking. Spent the day exploring the charming white-washed buildings.',
    likes: 42,
    comments: 8,
    distance: '2,450 km'
  },
  {
    id: '2',
    location: 'Bali',
    country: 'Indonesia',
    date: 'Nov 5, 2025',
    image: 'https://images.unsplash.com/photo-1639222188528-3498adec4f40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHRyb3BpY2FsJTIwdmFjYXRpb258ZW58MXx8fHwxNzYyNzU0Nzc0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Beach day in paradise 🌴 The water is crystal clear and the weather is perfect. Can\'t believe how beautiful this place is!',
    likes: 67,
    comments: 12,
    distance: '5,823 km'
  },
  {
    id: '3',
    location: 'Kyoto',
    country: 'Japan',
    date: 'Nov 1, 2025',
    image: 'https://images.unsplash.com/photo-1684613998803-83fe7787db15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhJTIwdGVtcGxlJTIwdHJhdmVsfGVufDF8fHx8MTc2Mjc1NDc3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Visited the ancient temples today. The architecture and history here is incredible. Feeling very peaceful and inspired.',
    likes: 89,
    comments: 15,
    distance: '8,945 km'
  },
  {
    id: '4',
    location: 'Swiss Alps',
    country: 'Switzerland',
    date: 'Oct 28, 2025',
    image: 'https://images.unsplash.com/photo-1548932134-3d7d765bece2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmUlMjBtb3VudGFpbnxlbnwxfHx8fDE3NjI3MTI3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Hiking through the most spectacular mountain scenery. The air is so fresh and the views are unreal!',
    likes: 124,
    comments: 23,
    distance: '1,234 km'
  }
];

export function FeedView() {
  return (
    <div className="h-full overflow-y-auto bg-gray-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl">My Journey</h1>
          <Avatar className="h-8 w-8 bg-blue-500 text-white flex items-center justify-center">
            <span>JD</span>
          </Avatar>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="flex justify-around">
          <div className="text-center">
            <div className="text-2xl text-blue-600">47</div>
            <div className="text-xs text-gray-500">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-2xl text-blue-600">234</div>
            <div className="text-xs text-gray-500">Places</div>
          </div>
          <div className="text-center">
            <div className="text-2xl text-blue-600">18.5k</div>
            <div className="text-xs text-gray-500">km Traveled</div>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-3 pt-3">
        {mockEntries.map((entry) => (
          <Card key={entry.id} className="bg-white rounded-none border-x-0 shadow-sm">
            {/* Location Header */}
            <div className="px-4 py-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-600" />
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <span>{entry.location}</span>
                    <span className="text-sm text-gray-500">{entry.country}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <Calendar className="h-3 w-3" />
                  <span className="text-xs">{entry.date}</span>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative aspect-[4/3]">
              <ImageWithFallback
                src={entry.image}
                alt={entry.location}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs">
                {entry.distance}
              </div>
            </div>

            {/* Content */}
            <div className="px-4 py-3">
              <p className="text-gray-700 text-sm leading-relaxed">{entry.description}</p>
            </div>

            {/* Actions */}
            <div className="px-4 pb-3 flex items-center gap-4">
              <Button variant="ghost" size="sm" className="gap-2 text-gray-600 hover:text-blue-600">
                <Heart className="h-4 w-4" />
                <span className="text-sm">{entry.likes}</span>
              </Button>
              <Button variant="ghost" size="sm" className="gap-2 text-gray-600 hover:text-blue-600">
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm">{entry.comments}</span>
              </Button>
              <Button variant="ghost" size="sm" className="gap-2 text-gray-600 hover:text-blue-600 ml-auto">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
