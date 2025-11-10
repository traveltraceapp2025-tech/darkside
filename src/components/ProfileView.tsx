import { Settings, Share2, Award, TrendingUp, Globe, Camera, ChevronRight, Calendar, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Avatar } from './ui/avatar';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

const achievements = [
  { id: '1', name: 'First Journey', icon: '🎯', unlocked: true },
  { id: '2', name: 'Globe Trotter', icon: '🌍', unlocked: true },
  { id: '3', name: '10 Countries', icon: '✈️', unlocked: true },
  { id: '4', name: 'Photo Pro', icon: '📸', unlocked: true },
  { id: '5', name: 'Mountain Climber', icon: '⛰️', unlocked: false },
  { id: '6', name: 'Beach Lover', icon: '🏖️', unlocked: true },
];

const recentTrips = [
  { id: '1', name: 'European Adventure', image: 'https://images.unsplash.com/photo-1649491814378-ab681f425c7f', entries: 34, days: 21, photos: 156 },
  { id: '2', name: 'Asian Discovery', image: 'https://images.unsplash.com/photo-1684613998803-83fe7787db15', entries: 28, days: 14, photos: 98 },
  { id: '3', name: 'Beach Paradise', image: 'https://images.unsplash.com/photo-1639222188528-3498adec4f40', entries: 18, days: 10, photos: 67 },
];

interface ProfileViewProps {
  onViewTrip: (tripName: string) => void;
}

export function ProfileView({ onViewTrip }: ProfileViewProps) {
  return (
    <div className="h-full overflow-y-auto bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-blue-600 to-blue-500 text-white px-4 pt-3 pb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl">Profile</h1>
          <Button variant="ghost" size="sm" className="text-white hover:bg-blue-700">
            <Settings className="h-5 w-5" />
          </Button>
        </div>

        {/* Profile Info */}
        <div className="flex items-center gap-4 mb-4">
          <div className="relative">
            <Avatar className="h-20 w-20 bg-white text-blue-600 flex items-center justify-center text-2xl">
              <span>JD</span>
            </Avatar>
            <div className="absolute bottom-0 right-0 h-6 w-6 bg-blue-600 rounded-full border-2 border-white flex items-center justify-center">
              <Camera className="h-3 w-3 text-white" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-xl mb-1">Jane Doe</h2>
            <p className="text-blue-100 text-sm mb-2">@janedoe</p>
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <span className="text-sm">Travel Enthusiast</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="text-2xl mb-1">47</div>
            <div className="text-xs text-blue-100">Countries</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="text-2xl mb-1">234</div>
            <div className="text-xs text-blue-100">Entries</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="text-2xl mb-1">1.2k</div>
            <div className="text-xs text-blue-100">Followers</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button className="bg-white text-blue-600 hover:bg-blue-50">
            <Share2 className="h-4 w-4 mr-2" />
            Share Profile
          </Button>
          <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3 mt-3">
        {/* Level Progress */}
        <Card className="mx-4 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-12 w-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm">Level 12 Explorer</span>
                <span className="text-xs text-gray-500">1,840 / 2,000 XP</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>
          </div>
          <p className="text-xs text-gray-600">
            Visit 3 more countries to reach Level 13!
          </p>
        </Card>

        {/* Achievements */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm">Achievements</h3>
            <Button variant="ghost" size="sm" className="text-blue-600 text-xs">
              View All
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`aspect-square rounded-lg flex items-center justify-center text-2xl ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-blue-500 to-purple-500 shadow-md'
                    : 'bg-gray-200 opacity-50'
                }`}
              >
                {achievement.icon}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Trips */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm">Recent Trips</h3>
            <Button variant="ghost" size="sm" className="text-blue-600 text-xs">
              View All
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          <div className="space-y-3">
            {recentTrips.map((trip) => (
              <Card 
                key={trip.id} 
                className="p-3 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => onViewTrip(trip.name)}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={trip.image}
                      alt={trip.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm mb-1">{trip.name}</h4>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{trip.days} days</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{trip.entries} entries</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
                <div className="flex items-center justify-between bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Camera className="h-3 w-3" />
                    <span>{trip.photos} photos</span>
                  </div>
                  <Badge variant="secondary" className="text-xs bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
                    Create Reel ✨
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Year in Review */}
        <Card className="mx-4 p-4 bg-gradient-to-br from-purple-500 to-pink-500 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-sm opacity-90 mb-1">2025 Year in Review</div>
              <div className="text-2xl">Amazing Journey!</div>
            </div>
            <Award className="h-12 w-12 opacity-80" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-xl">23</div>
              <div className="text-xs opacity-80">New Countries</div>
            </div>
            <div>
              <div className="text-xl">156</div>
              <div className="text-xs opacity-80">New Entries</div>
            </div>
            <div>
              <div className="text-xl">892</div>
              <div className="text-xs opacity-80">Photos</div>
            </div>
          </div>
        </Card>

        {/* Settings Menu */}
        <div className="px-4 pb-4">
          <Card className="divide-y">
            {[
              { label: 'Privacy Settings', icon: Settings },
              { label: 'Notifications', icon: Settings },
              { label: 'Share & Export', icon: Share2 },
            ].map((item, index) => (
              <button
                key={index}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 text-gray-400" />
                  <span className="text-sm">{item.label}</span>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </button>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
