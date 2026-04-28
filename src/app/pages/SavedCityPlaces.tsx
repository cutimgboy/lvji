import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ChevronLeft, Navigation, MapPin } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { motion, AnimatePresence } from 'framer-motion';
import { PlaceDetailSheet } from '../components/PlaceDetailSheet';
import { toast } from 'sonner';
import mapImage from 'figma:asset/3f754f9ede9dbc8280b31cd8814125d84dcaf398.png'; // Reuse existing map image or similar

const PLACES_DATA = [
  {
    id: 1,
    title: '兰亭风景区-天章寺遗址',
    location: '中国 · 绍兴市',
    image: 'https://images.unsplash.com/photo-1545431780-60782e2124ee?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1545431780-60782e2124ee?w=200&q=80',
      'https://images.unsplash.com/photo-1555627236-41f22d56a73c?w=200&q=80',
      'https://images.unsplash.com/photo-1571494052382-72c696e594a7?w=200&q=80'
    ],
    desc: '兰亭，因王羲之的《兰亭序》而名垂千古，如今因“减法美学”又火出圈。不加粉饰，保留江南园林的秀美、魏晋风度与书法艺术的精髓，美在静默中...',
    quote: '《当景区做减法，意境便在留白处蔓延》',
    mapTop: '40%',
    mapLeft: '50%'
  },
  {
    id: 2,
    title: '鲁迅故里',
    location: '中国 · 绍兴市',
    image: 'https://images.unsplash.com/photo-1527684651001-731c474aaf5a?w=500&q=80',
    images: [
      'https://picsum.photos/seed/building1/500/300',
      'https://picsum.photos/seed/building1_2/500/300'
    ],
    desc: '从百草园到三味书屋，追寻鲁迅先生的足迹，感受浓郁的江南水乡文化与近现代文学气息...',
    quote: '《在乌篷船的摇橹声中读懂先生》',
    mapTop: '55%',
    mapLeft: '45%'
  },
  {
    id: 3,
    title: '沈园',
    location: '中国 · 绍兴市',
    image: 'https://images.unsplash.com/photo-1576485290814-1c72ea41b19d?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1576485290814-1c72ea41b19d?w=200&q=80',
      'https://images.unsplash.com/photo-1546412414-e1885259563a?w=200&q=80'
    ],
    desc: '红酥手，黄縢酒，满城春色宫墙柳。陆游与唐琬的凄美爱情故事，让这座江南园林充满了浪漫与哀愁...',
    quote: '《一曲钗头凤，千古沈园情》',
    mapTop: '65%',
    mapLeft: '60%'
  }
];

export default function SavedCityPlaces() {
  const navigate = useNavigate();
  const { cityId } = useParams();
  const [activePlaceIndex, setActivePlaceIndex] = useState(0);
  const [selectedPlace, setSelectedPlace] = useState<any>(null);
  const [savedPlaces, setSavedPlaces] = useState<Record<number, boolean>>(() => {
    const initialSaved: Record<number, boolean> = {};
    PLACES_DATA.forEach(place => {
      initialSaved[place.id] = true; // 默认所有地点为已收藏状态
    });
    return initialSaved;
  });

  const handleToggleSave = (e: React.MouseEvent, placeId: number) => {
    e.stopPropagation();
    setSavedPlaces(prev => {
      const isCurrentlySaved = prev[placeId];
      const newSavedState = !isCurrentlySaved;
      
      if (!newSavedState) {
        toast.success('已取消收藏', {
          duration: 2000,
          position: 'bottom-center',
          className: '!bg-gray-900 !text-white !border-none !rounded-full !px-6 !py-3 !font-medium',
        });
      }
      
      return {
        ...prev,
        [placeId]: newSavedState
      };
    });
  };

  const activePlace = PLACES_DATA[activePlaceIndex];

  return (
    <div className="flex flex-col h-screen bg-[#f0f3ef] relative overflow-hidden font-sans">
      {/* Map Background */}
      <motion.div 
        className="absolute inset-0 z-0 transition-transform duration-500"
        animate={{
          x: `calc(50% - ${activePlace.mapLeft})`,
          y: `calc(50% - ${activePlace.mapTop})`,
          scale: 1.2
        }}
        style={{
          transformOrigin: `${activePlace.mapLeft} ${activePlace.mapTop}`
        }}
      >
        <ImageWithFallback src={mapImage} alt="Map Background" className="w-full h-full object-cover opacity-80" />
        
        {/* Map Marker for active place */}
        <motion.div 
          className="absolute flex flex-col items-center justify-center -translate-x-1/2 -translate-y-full"
          style={{ top: activePlace.mapTop, left: activePlace.mapLeft }}
          layoutId="mapMarker"
        >
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-1 border-2 border-green-400">
             <span className="text-2xl">🌳</span>
          </div>
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-sm">
            <span className="text-[12px] font-black text-gray-900 tracking-tight text-center block whitespace-pre-wrap leading-tight">
              {activePlace.title.replace('-', '\n')}
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Top Navigation */}
      <div className="absolute top-12 left-0 right-0 px-4 flex items-center justify-between z-20 pointer-events-auto">
        <button 
          onClick={() => navigate('/saved-places')}
          className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm text-gray-900 active:scale-95 transition-transform"
        >
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>
        <div className="w-10 h-10"></div> {/* Spacer */}
      </div>

      {/* Bottom Area */}
      <AnimatePresence>
        {!selectedPlace && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-0 left-0 right-0 z-10 flex flex-col pb-8"
          >
            {/* Switch Area Button */}
            <div className="flex justify-end px-5 mb-4 pointer-events-auto">
              <button 
                onClick={() => navigate('/saved-places')}
                className="bg-white/90 backdrop-blur-md rounded-full px-4 py-2.5 flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform"
              >
                <MapPin size={14} className="text-gray-900" strokeWidth={2.5} />
                <span className="text-[13px] font-black text-gray-900">切换区域</span>
              </button>
            </div>

            {/* Carousel */}
            <div 
              className="w-full overflow-x-auto snap-x snap-mandatory flex gap-4 px-5 pb-4 no-scrollbar pointer-events-auto"
              onScroll={(e) => {
                const container = e.currentTarget;
                const scrollLeft = container.scrollLeft;
                const itemWidth = container.offsetWidth * 0.85 + 16; // approximate item width + gap
                const newIndex = Math.round(scrollLeft / itemWidth);
                if (newIndex >= 0 && newIndex < PLACES_DATA.length) {
                  setActivePlaceIndex(newIndex);
                }
              }}
            >
              {PLACES_DATA.map((place, index) => (
                <div 
                  key={place.id}
                  className="snap-center shrink-0 w-[85vw] max-w-[320px] bg-white rounded-[32px] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.06)] relative flex flex-col active:scale-[0.98] transition-transform"
                  onClick={() => setSelectedPlace(place)}
                >
                  {/* Card Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-[54px] h-[54px] rounded-[16px] overflow-hidden shrink-0 bg-gray-100">
                      <ImageWithFallback src={place.image} alt={place.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col flex-1 pr-4">
                      <h3 className="text-[18px] font-black text-gray-900 leading-tight mb-0.5 line-clamp-1">{place.title}</h3>
                      <span className="text-[11px] font-medium text-gray-500">{place.location}</span>
                    </div>
                    <div className="absolute right-5 top-8 text-gray-300">
                       <ChevronLeft size={20} className="rotate-180" />
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[13px] text-gray-600 leading-relaxed font-medium mb-4 line-clamp-3">
                    {place.desc}
                  </p>

                  {/* Image Thumbnails */}
                  <div className="flex gap-2 mb-6">
                    {place.images.map((img, i) => (
                      <div 
                        key={i} 
                        className="w-[70px] h-[70px] rounded-[12px] overflow-hidden shrink-0 border border-gray-100/50"
                        style={{ transform: `rotate(${i === 0 ? -2 : i === 1 ? 4 : -3}deg)` }}
                      >
                        <ImageWithFallback src={img} alt="thumb" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-[11px] text-gray-400 font-medium italic flex-1 line-clamp-1 pr-2">
                      {place.quote}
                    </span>
                    <button 
                      onClick={(e) => handleToggleSave(e, place.id)}
                      className={`shrink-0 border-2 rounded-full px-5 py-2 active:scale-95 transition-transform ${
                        savedPlaces[place.id] 
                          ? 'border-gray-900 bg-white text-gray-900' 
                          : 'border-gray-200 bg-gray-50 text-gray-400'
                      }`}
                    >
                      <span className="text-[13px] font-black">
                        {savedPlaces[place.id] ? '已收藏' : '收藏'}
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Detail Sheet */}
      <AnimatePresence>
        {selectedPlace && (
          <PlaceDetailSheet 
            place={selectedPlace} 
            onClose={() => setSelectedPlace(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}