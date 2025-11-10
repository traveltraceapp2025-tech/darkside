import { useState } from 'react';
import { Home, Map, PlusCircle, Globe, User } from 'lucide-react';
import { FeedView } from './components/FeedView';
import { MapView } from './components/MapView';
import { AddEntryView } from './components/AddEntryView';
import { ProfileView } from './components/ProfileView';
import { LiveTrackingView } from './components/LiveTrackingView';
import { TripDetailView } from './components/TripDetailView';
import { ReelCreatorView } from './components/ReelCreatorView';

type TabType = 'feed' | 'map' | 'add' | 'explore' | 'profile';
type ViewMode = 'main' | 'liveTracking' | 'tripDetail' | 'reelCreator';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('feed');
  const [viewMode, setViewMode] = useState<ViewMode>('main');
  const [selectedTrip, setSelectedTrip] = useState<string>('');
  const [reelPhotos, setReelPhotos] = useState<string[]>([]);

  const handleViewTrip = (tripName: string) => {
    setSelectedTrip(tripName);
    setViewMode('tripDetail');
  };

  const handleCreateReel = (photos: string[]) => {
    setReelPhotos(photos);
    setViewMode('reelCreator');
  };

  const handleBackToMain = () => {
    setViewMode('main');
    setSelectedTrip('');
    setReelPhotos([]);
  };

  const renderContent = () => {
    // Handle special view modes
    if (viewMode === 'liveTracking') {
      return <LiveTrackingView onBack={() => setViewMode('main')} />;
    }

    if (viewMode === 'tripDetail') {
      return (
        <TripDetailView 
          tripName={selectedTrip}
          onBack={handleBackToMain}
          onCreateReel={handleCreateReel}
        />
      );
    }

    if (viewMode === 'reelCreator') {
      return (
        <ReelCreatorView 
          photos={reelPhotos}
          onBack={() => setViewMode('tripDetail')}
        />
      );
    }

    // Main tab views
    switch (activeTab) {
      case 'feed':
        return <FeedView />;
      case 'map':
        return <MapView />;
      case 'add':
        return <AddEntryView onStartLiveTracking={() => setViewMode('liveTracking')} />;
      case 'explore':
        return <ExploreView />;
      case 'profile':
        return <ProfileView onViewTrip={handleViewTrip} />;
      default:
        return <FeedView />;
    }
  };

  return (
    <div className="h-screen max-w-md mx-auto bg-white relative flex flex-col">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>

      {/* iOS-style Bottom Tab Navigation */}
      {viewMode === 'main' && (
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-inset-bottom">
          <div className="grid grid-cols-5 h-16">
          <TabButton
            icon={Home}
            label="Feed"
            active={activeTab === 'feed'}
            onClick={() => setActiveTab('feed')}
          />
          <TabButton
            icon={Map}
            label="Map"
            active={activeTab === 'map'}
            onClick={() => setActiveTab('map')}
          />
          <TabButton
            icon={PlusCircle}
            label="Add"
            active={activeTab === 'add'}
            onClick={() => setActiveTab('add')}
            highlight
          />
          <TabButton
            icon={Globe}
            label="Explore"
            active={activeTab === 'explore'}
            onClick={() => setActiveTab('explore')}
          />
          <TabButton
            icon={User}
            label="Profile"
            active={activeTab === 'profile'}
            onClick={() => setActiveTab('profile')}
          />
        </div>
      </div>
      )}
    </div>
  );
}

interface TabButtonProps {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
  highlight?: boolean;
}

function TabButton({ icon: Icon, label, active, onClick, highlight }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1 transition-colors ${
        active ? 'text-blue-600' : 'text-gray-400'
      }`}
    >
      <Icon
        className={`h-6 w-6 ${highlight && active ? 'text-blue-600' : ''}`}
        fill={active && !highlight ? 'currentColor' : 'none'}
      />
      <span className="text-xs">{label}</span>
    </button>
  );
}

// Explore View Component
function ExploreView() {
  const destinations = [
    { id: '1', name: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1649491814378-ab681f425c7f', travelers: '2.4k' },
    { id: '2', name: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1684613998803-83fe7787db15', travelers: '3.1k' },
    { id: '3', name: 'Bali', country: 'Indonesia', image: 'https://images.unsplash.com/photo-1639222188528-3498adec4f40', travelers: '1.8k' },
    { id: '4', name: 'New York', country: 'USA', image: 'https://images.unsplash.com/photo-1688048481392-c425462ac4f1', travelers: '5.2k' },
    { id: '5', name: 'Swiss Alps', country: 'Switzerland', image: 'https://images.unsplash.com/photo-1548932134-3d7d765bece2', travelers: '967' },
    { id: '6', name: 'Iceland', country: 'Iceland', image: 'https://images.unsplash.com/photo-1603475429038-44361bcde123', travelers: '1.2k' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-gray-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3">
        <h1 className="text-xl mb-3">Explore</h1>
        <input
          type="search"
          placeholder="Search destinations..."
          className="w-full px-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Trending Section */}
      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm">Trending Destinations</h2>
          <span className="text-xs text-blue-600">See all</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {destinations.map((destination) => (
            <div key={destination.id} className="bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="relative aspect-[4/3]">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 text-white">
                  <div className="text-sm">{destination.name}</div>
                  <div className="text-xs opacity-90">{destination.country}</div>
                </div>
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs">
                  {destination.travelers}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Routes */}
      <div className="px-4 py-4 bg-white mt-3">
        <h2 className="text-sm mb-3">Popular Routes</h2>
        <div className="space-y-3">
          {[
            { from: 'Paris', to: 'Rome', distance: '1,105 km', travelers: '892' },
            { from: 'Tokyo', to: 'Kyoto', distance: '476 km', travelers: '1.2k' },
            { from: 'Barcelona', to: 'Madrid', distance: '621 km', travelers: '756' },
          ].map((route, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="text-sm mb-1">
                  {route.from} → {route.to}
                </div>
                <div className="text-xs text-gray-500">{route.distance}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">{route.travelers}</div>
                <div className="text-xs text-gray-400">travelers</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
