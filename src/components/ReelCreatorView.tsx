import { useState, useEffect } from 'react';
import { ChevronLeft, Play, Pause, Music, Type, Sparkles, Download, Share2, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Input } from './ui/input';

interface ReelCreatorViewProps {
  photos: string[];
  onBack: () => void;
}

const musicTracks = [
  { id: '1', name: 'Summer Vibes', artist: 'Chill Beats', duration: '2:30' },
  { id: '2', name: 'Adventure Time', artist: 'Epic Music', duration: '2:15' },
  { id: '3', name: 'Dreamy Moments', artist: 'Lo-Fi Collective', duration: '2:45' },
  { id: '4', name: 'Tropical Paradise', artist: 'Sunset Sounds', duration: '2:20' },
];

const filters = [
  { id: 'none', name: 'Original', style: {} },
  { id: 'vintage', name: 'Vintage', style: { filter: 'sepia(0.5) contrast(1.2)' } },
  { id: 'vivid', name: 'Vivid', style: { filter: 'saturate(1.5) contrast(1.1)' } },
  { id: 'dramatic', name: 'Dramatic', style: { filter: 'contrast(1.3) brightness(0.9)' } },
  { id: 'cool', name: 'Cool', style: { filter: 'hue-rotate(180deg) saturate(1.2)' } },
  { id: 'warm', name: 'Warm', style: { filter: 'sepia(0.3) saturate(1.3)' } },
];

const transitions = [
  { id: 'fade', name: 'Fade' },
  { id: 'slide', name: 'Slide' },
  { id: 'zoom', name: 'Zoom' },
  { id: 'blur', name: 'Blur' },
];

export function ReelCreatorView({ photos, onBack }: ReelCreatorViewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [selectedMusic, setSelectedMusic] = useState(musicTracks[0]);
  const [selectedFilter, setSelectedFilter] = useState(filters[0]);
  const [selectedTransition, setSelectedTransition] = useState(transitions[0]);
  const [photoDuration, setPhotoDuration] = useState([3]);
  const [reelTitle, setReelTitle] = useState('My Travel Adventure');
  const [showMusicSelector, setShowMusicSelector] = useState(false);

  // Auto-play preview
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentPhotoIndex((prev) => {
          if (prev === photos.length - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, photoDuration[0] * 1000);

      return () => clearInterval(interval);
    }
  }, [isPlaying, photos.length, photoDuration]);

  const totalDuration = photos.length * photoDuration[0];

  return (
    <div className="h-full bg-black flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-b from-black/80 to-transparent absolute top-0 left-0 right-0 z-20 px-4 py-3">
        <div className="flex items-center justify-between text-white">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-white/20 -ml-2"
            onClick={onBack}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg">Create Reel</h1>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
            <Download className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 relative bg-black flex items-center justify-center">
        {/* Main Photo Display */}
        <div className="relative w-full h-full max-h-[70vh] flex items-center justify-center">
          <div className="relative aspect-[9/16] h-full max-w-md">
            <ImageWithFallback
              src={photos[currentPhotoIndex]}
              alt={`Photo ${currentPhotoIndex + 1}`}
              className="w-full h-full object-cover rounded-lg"
              style={selectedFilter.style}
            />
            
            {/* Title Overlay */}
            <div className="absolute bottom-6 left-4 right-4">
              <div className="bg-gradient-to-t from-black/80 to-transparent p-4 rounded-lg">
                <h2 className="text-white text-xl mb-1">{reelTitle}</h2>
                <div className="flex items-center gap-2">
                  <Music className="h-4 w-4 text-white" />
                  <span className="text-white text-sm">{selectedMusic.name} - {selectedMusic.artist}</span>
                </div>
              </div>
            </div>

            {/* Progress Indicator */}
            <div className="absolute top-4 left-4 right-4 flex gap-1">
              {photos.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1 flex-1 rounded-full ${
                    idx < currentPhotoIndex 
                      ? 'bg-white' 
                      : idx === currentPhotoIndex 
                      ? 'bg-white/70' 
                      : 'bg-white/30'
                  }`}
                />
              ))}
            </div>

            {/* Photo Counter */}
            <div className="absolute top-6 right-4">
              <Badge className="bg-black/60 text-white border-0">
                {currentPhotoIndex + 1} / {photos.length}
              </Badge>
            </div>
          </div>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="absolute inset-0 flex items-center justify-center"
        >
          {!isPlaying && (
            <div className="h-16 w-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
              <Play className="h-8 w-8 text-white ml-1" fill="white" />
            </div>
          )}
        </button>
      </div>

      {/* Controls */}
      <div className="bg-gray-900 text-white overflow-y-auto max-h-[40vh]">
        {/* Quick Stats */}
        <div className="px-4 py-3 border-b border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-sm">{photos.length}</div>
              <div className="text-xs text-gray-400">Photos</div>
            </div>
            <div className="text-center">
              <div className="text-sm">{totalDuration}s</div>
              <div className="text-xs text-gray-400">Duration</div>
            </div>
            <div className="text-center">
              <div className="text-sm">{selectedTransition.name}</div>
              <div className="text-xs text-gray-400">Transition</div>
            </div>
          </div>
          <Button 
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            onClick={() => {
              // In a real app, this would export the reel
              alert('Reel created! Ready to share on Instagram');
            }}
          >
            <Share2 className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>

        {/* Title Editor */}
        <div className="px-4 py-3 border-b border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            <Type className="h-4 w-4" />
            <span className="text-sm">Reel Title</span>
          </div>
          <Input
            value={reelTitle}
            onChange={(e) => setReelTitle(e.target.value)}
            placeholder="Enter reel title..."
            className="bg-gray-800 border-gray-700 text-white"
          />
        </div>

        {/* Photo Duration */}
        <div className="px-4 py-3 border-b border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm">Photo Duration</span>
            <span className="text-sm text-gray-400">{photoDuration[0]}s each</span>
          </div>
          <Slider
            value={photoDuration}
            onValueChange={setPhotoDuration}
            min={1}
            max={5}
            step={0.5}
            className="w-full"
          />
        </div>

        {/* Music Selection */}
        <div className="px-4 py-3 border-b border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Music className="h-4 w-4" />
              <span className="text-sm">Music</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMusicSelector(!showMusicSelector)}
              className="text-blue-400 hover:text-blue-300"
            >
              {showMusicSelector ? 'Hide' : 'Change'}
            </Button>
          </div>
          
          {!showMusicSelector ? (
            <div className="bg-gray-800 rounded-lg p-3 flex items-center gap-3">
              <div className="h-10 w-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Music className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="text-sm">{selectedMusic.name}</div>
                <div className="text-xs text-gray-400">{selectedMusic.artist} • {selectedMusic.duration}</div>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {musicTracks.map((track) => (
                <button
                  key={track.id}
                  onClick={() => {
                    setSelectedMusic(track);
                    setShowMusicSelector(false);
                  }}
                  className={`w-full bg-gray-800 rounded-lg p-3 flex items-center gap-3 hover:bg-gray-700 transition-colors ${
                    selectedMusic.id === track.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  <div className="h-10 w-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Music className="h-5 w-5" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm">{track.name}</div>
                    <div className="text-xs text-gray-400">{track.artist} • {track.duration}</div>
                  </div>
                  {selectedMusic.id === track.id && (
                    <div className="h-2 w-2 bg-blue-500 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="px-4 py-3 border-b border-gray-700">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm">Filters</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter)}
                className="flex-shrink-0"
              >
                <div className={`w-16 h-16 rounded-lg overflow-hidden ${
                  selectedFilter.id === filter.id ? 'ring-2 ring-blue-500' : ''
                }`}>
                  <ImageWithFallback
                    src={photos[0]}
                    alt={filter.name}
                    className="w-full h-full object-cover"
                    style={filter.style}
                  />
                </div>
                <div className="text-xs text-center mt-1">{filter.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Transitions */}
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm">Transitions</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {transitions.map((transition) => (
              <button
                key={transition.id}
                onClick={() => setSelectedTransition(transition)}
                className={`py-2 px-3 rounded-lg text-sm transition-colors ${
                  selectedTransition.id === transition.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {transition.name}
              </button>
            ))}
          </div>
        </div>

        {/* Photo Timeline */}
        <div className="px-4 py-4 border-t border-gray-700">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm">Photo Sequence</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {photos.map((photo, idx) => (
              <div
                key={idx}
                className={`relative flex-shrink-0 ${
                  idx === currentPhotoIndex ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setCurrentPhotoIndex(idx)}
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden cursor-pointer">
                  <ImageWithFallback
                    src={photo}
                    alt={`Photo ${idx + 1}`}
                    className="w-full h-full object-cover"
                    style={selectedFilter.style}
                  />
                </div>
                <div className="absolute top-1 right-1 bg-black/60 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
