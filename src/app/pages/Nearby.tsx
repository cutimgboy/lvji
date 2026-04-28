import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, ChevronDown, CloudRain, Crosshair, MapPin, Star } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import mapImage from 'figma:asset/3f754f9ede9dbc8280b31cd8814125d84dcaf398.png';
import { motion } from 'framer-motion';

import { PlaceDetailSheet } from '../components/PlaceDetailSheet';

const CATEGORIES = [
  { id: 'hotel', label: '酒店', emoji: '🏨' },
  { id: 'food', label: '美食', emoji: '🍗' },
  { id: 'view', label: '景点', emoji: '🌲' },
  { id: 'shopping', label: '商场', emoji: '🛍️' },
  { id: 'mall', label: '商场散步学', emoji: '🏬' },
  { id: 'museum', label: '博物馆', emoji: '🏛️' },
];

const PINS = [
  {
    id: 1,
    top: '30%',
    left: '50%',
    type: 'icon',
    icon: '🛍️',
    bgColor: 'bg-pink-50',
    subtitle: 'sameold古着\n(理想公馆店)',
  },
  {
    id: 2,
    top: '60%',
    left: '15%',
    type: 'icon',
    icon: '🍗',
    bgColor: 'bg-white',
    subtitle: '汕头松记小馆\n深业水松大...',
  },
  {
    id: 3,
    top: '40%',
    left: '20%',
    type: 'icon',
    icon: '🌲',
    bgColor: 'bg-white',
    subtitle: '景蜜公园',
  },
  {
    id: 4,
    top: '55%',
    left: '55%',
    type: 'icon',
    icon: '🍗',
    bgColor: 'bg-white',
  },
  {
    id: 5,
    top: '45%',
    left: '65%',
    type: 'icon',
    icon: '🏬',
    bgColor: 'bg-pink-50',
    subtitle: '深业上城外街',
  },
  {
    id: 6,
    top: '53%',
    left: '85%',
    type: 'icon',
    icon: '🏬',
    bgColor: 'bg-pink-50',
    subtitle: '远望数码商城',
  },
  {
    id: 7,
    top: '75%',
    left: '55%',
    type: 'icon',
    icon: '🍗',
    bgColor: 'bg-white',
    subtitle: '太豪七·13年炭\n火烧鸡·粤小厨',
  },
  {
    id: 8,
    top: '72%',
    left: '30%',
    type: 'icon',
    icon: '🌲',
    bgColor: 'bg-white',
    subtitle: '福田红树林自\n然保护区',
  },
];

const NEARBY_PLACES = [
  {
    id: 1,
    title: '深业上城',
    category: '商场',
    distance: '8.0公里',
    score: 4.8,
    reviews: 12890,
    image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=500&q=80',
      'https://picsum.photos/seed/hotel2/500/300',
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=500&q=80'
    ],
    tags: ['潮牌', '摄影打卡'],
    avatars: [
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=100&q=80'
    ],
    price: '人均 ¥150',
    status: '营业中 10:00-22:00'
  },
  {
    id: 2,
    title: '莲花山公园',
    category: '景点',
    distance: '1.2公里',
    score: 4.9,
    reviews: 25642,
    image: 'https://picsum.photos/seed/park3/500/300',
    images: [
      'https://picsum.photos/seed/park3/500/300',
      'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=500&q=80',
      'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=500&q=80'
    ],
    tags: ['城市绿肺', '地标广场', '风筝'],
    avatars: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80'
    ],
    price: '免费开放',
    status: '全天开放'
  },
  {
    id: 3,
    title: '关山月美术馆',
    category: '博物馆',
    distance: '2.5公里',
    score: 4.7,
    reviews: 3892,
    image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=500&q=80',
      'https://picsum.photos/seed/museum2/500/300',
      'https://images.unsplash.com/photo-1581007871115-f14bc016e0a4?w=500&q=80'
    ],
    tags: ['国家重点美术馆', '当代艺术'],
    avatars: [
      'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&q=80',
      'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&q=80'
    ],
    price: '免费(需预约)',
    status: '周一闭馆'
  },
  {
    id: 4,
    title: '平安金融中心',
    category: '景点',
    distance: '3.1公里',
    score: 4.9,
    reviews: 8420,
    image: 'https://picsum.photos/seed/building1/500/300',
    images: [
      'https://picsum.photos/seed/building1/500/300',
      'https://picsum.photos/seed/building1_2/500/300',
      'https://picsum.photos/seed/building1_3/500/300'
    ],
    tags: ['深圳最高楼', '116层云际观光'],
    avatars: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=100&q=80'
    ],
    price: '门票 ¥200起',
    status: '营业中 10:00-20:00'
  },
  {
    id: 5,
    title: '深圳博物馆',
    category: '博物馆',
    distance: '3.5公里',
    score: 4.8,
    reviews: 11890,
    image: 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=500&q=80',
    images: [
      'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=500&q=80',
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=500&q=80',
      'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=500&q=80'
    ],
    tags: ['改革开放史', '国家一级博物馆'],
    avatars: [
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80'
    ],
    price: '免费(需预约)',
    status: '营业中 10:00-18:00'
  }
];

export default function Nearby() {
  const [sheetState, setSheetState] = useState<'hidden' | 'collapsed' | 'expanded'>('collapsed');
  const [selectedPlace, setSelectedPlace] = useState<{ id: number; title: string; image: string } | null>(null);
  const navigate = useNavigate();

  const selectedPin = selectedPlace ? PINS.find(p => p.id === selectedPlace.id) : null;
  const mapScale = selectedPin ? 1.4 : 1;
  const mapTx = selectedPin ? 50 - parseFloat(selectedPin.left) : 0;
  const mapTy = selectedPin ? 22 - parseFloat(selectedPin.top) : 0;

  return (
    <div className="relative w-full h-full bg-[#f0f3ef] overflow-hidden">
      {/* Map Background & Pins Wrapper */}
      <motion.div 
        className="absolute inset-0 z-0"
        onClick={() => setSelectedPlace(null)}
        animate={{
          x: `${mapTx}%`,
          y: `${mapTy}%`,
          scale: mapScale,
        }}
        style={{
          transformOrigin: selectedPin ? `${selectedPin.left} ${selectedPin.top}` : 'center center'
        }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
      >
        {/* Map Background */}
        <div className="absolute inset-0 select-none pointer-events-none">
          <ImageWithFallback src={mapImage} alt="Map Route" className="w-full h-full object-cover opacity-90" />
        </div>

        {/* Map Pins Container */}
        <div className="absolute inset-0">
          
          {/* Current Location Dot */}
          <div className="absolute top-[58%] left-[53%] -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full animate-pulse flex items-center justify-center">
              <div className="w-4 h-4 bg-blue-500 border-2 border-white rounded-full shadow-sm"></div>
            </div>
          </div>

          {PINS.map(pin => (
            <div 
              key={`pin-${pin.id}`} 
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPlace({
                  id: pin.id,
                  title: pin.subtitle?.replace('\n', '') || '',
                  image: 'https://picsum.photos/seed/place4/500/300',
                });
              }}
              className="absolute flex flex-col items-center group cursor-pointer"
              style={{ top: pin.top, left: pin.left, transform: 'translate(-50%, -100%)' }}
            >
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 ${pin.bgColor} rounded-full shadow-md flex items-center justify-center text-sm relative transition-transform ${selectedPin?.id === pin.id ? 'scale-125 ring-4 ring-orange-400 ring-offset-2' : 'active:scale-95'}`}>
                  {pin.icon}
                  {/* Small pointer dot */}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-sm"></div>
                </div>
                {pin.subtitle && (
                  <p className={`mt-1 text-[10px] font-bold bg-white/80 backdrop-blur px-1.5 py-0.5 rounded shadow-sm whitespace-pre-line text-center ${selectedPin?.id === pin.id ? 'text-orange-600' : 'text-gray-700'}`}>
                    {pin.subtitle}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Header Overlays */}
      <div className="absolute top-0 left-0 w-full z-20 pointer-events-auto">
        <div className="bg-gradient-to-b from-white/90 via-white/50 to-transparent pt-12 pb-8 px-4">
          <div className="flex items-start justify-between mb-4">
            <div>
              <button className="flex items-center gap-1 text-2xl font-bold text-gray-900 mb-1">
                深圳市 <ChevronDown size={20} strokeWidth={3} />
              </button>
              <div className="flex items-center gap-1 text-sm text-gray-500 font-medium bg-white/50 rounded-full px-2 py-0.5 w-fit">
                小雨 21° - 26° <CloudRain size={14} className="text-blue-400" />
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/search')} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-800 hover:bg-gray-50 active:scale-95 transition-transform">
                <Search size={20} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          <div className="flex overflow-x-auto gap-2 no-scrollbar pb-2">
            {CATEGORIES.map(cat => (
              <button key={`cat-${cat.id}`} className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full text-sm font-bold text-gray-800 shadow-[0_2px_8px_rgba(0,0,0,0.04)] whitespace-nowrap active:scale-95 transition-transform">
                <span className="text-base">{cat.emoji}</span> {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>



      {/* Locate Me Button */}
      <motion.button 
        animate={{ opacity: (sheetState === 'expanded' || selectedPlace) ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className="absolute right-4 z-20 w-12 h-12 bg-white rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.08)] flex items-center justify-center text-gray-800 active:scale-95 transition-transform pointer-events-auto"
        style={{ bottom: '160px', pointerEvents: (sheetState === 'expanded' || selectedPlace) ? 'none' : 'auto' }}
      >
        <Crosshair size={22} strokeWidth={2} />
      </motion.button>

      {/* Bottom Sheet for Nearby Attractions */}
      <motion.div
        className="absolute left-0 right-0 bottom-0 w-full bg-white/95 backdrop-blur-xl rounded-t-[32px] shadow-[0_-8px_32px_rgba(0,0,0,0.08)] z-30 flex flex-col border-t border-white"
        initial="collapsed"
        animate={selectedPlace ? 'hidden' : sheetState}
        variants={{
          hidden: { y: "100%" },
          collapsed: { y: "calc(100% - 140px)" }, // Peek state, showing top 140px
          expanded: { y: "0%" } // Fully expanded up to its height constraint
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.1}
        onDragEnd={(e, info) => {
          if (info.offset.y < -50 || info.velocity.y < -500) {
            setSheetState('expanded');
          } else if (info.offset.y > 50 || info.velocity.y > 500) {
            setSheetState('collapsed');
          }
        }}
        style={{ height: 'calc(100% - 150px)' }} // Expand to just below the header categories
      >
        {/* Drag Handle & Header */}
        <div className="w-full pt-4 pb-3 flex flex-col items-center shrink-0 cursor-grab active:cursor-grabbing">
          <div className="w-10 h-1.5 bg-gray-300/80 rounded-full mb-4" />
          <div className="w-full px-5 flex justify-between items-end mb-1">
            <h2 className="text-[20px] font-black text-gray-900 tracking-tight">探索周边</h2>
            <span className="text-[12px] font-bold text-gray-500">附近 12 个地点</span>
          </div>
        </div>

        {/* Scrollable List Content */}
        <div 
          className="flex-1 overflow-y-auto px-4 pb-24 no-scrollbar space-y-3.5" 
          onPointerDownCapture={(e) => e.stopPropagation()}
        >
          {NEARBY_PLACES.map(place => (
            <div 
              key={`place-${place.id}`} 
              onClick={() => setSelectedPlace(place)}
              className="flex justify-between bg-white p-4 rounded-[24px] shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100/50 cursor-pointer active:scale-[0.98] transition-transform overflow-hidden"
            >
              {/* Left Content */}
              <div className="flex flex-col flex-1 pr-2 justify-center">
                <h3 className="font-black text-[17px] text-gray-900 leading-tight mb-2.5 line-clamp-1">{place.title}</h3>
                
                {/* Tags */}
                <div className="flex items-center gap-1.5 flex-wrap mb-3">
                  <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md text-[11px] font-bold">{place.category}</span>
                  {place.tags.map((t, idx) => (
                    <span key={`${place.id}-${t}-${idx}`} className="bg-gray-50 text-gray-500 border border-gray-100 px-2 py-0.5 rounded-md text-[11px] font-bold">{t}</span>
                  ))}
                </div>
                
                {/* Distance */}
                <div className="text-[13px] text-gray-600 font-bold mb-3">
                  距离你 {place.distance}
                </div>
                
                {/* Avatars */}
                <div className="flex items-center -space-x-2">
                  {place.avatars?.map((avatar: string, i: number) => (
                    <div key={`avatar-${place.id}-${i}`} className="w-6 h-6 rounded-full border-2 border-white overflow-hidden bg-gray-100">
                      <ImageWithFallback src={avatar} className="w-full h-full object-cover" alt="user avatar" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Images (Tilted Style) */}
              <div className="w-[160px] min-h-[125px] shrink-0 relative flex items-center justify-center">
                {place.images && place.images.length >= 3 ? (
                  <>
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[80px] h-[105px] rotate-[-12deg] rounded-xl overflow-hidden shadow-sm border-[3px] border-white z-0">
                      <ImageWithFallback src={place.images[2]} className="w-full h-full object-cover" alt="gallery 3" />
                    </div>
                    <div className="absolute left-8 top-1/2 -translate-y-1/2 w-[90px] h-[115px] rotate-[0deg] rounded-[14px] overflow-hidden shadow-md border-[3px] border-white z-10">
                      <ImageWithFallback src={place.images[1]} className="w-full h-full object-cover" alt="gallery 2" />
                    </div>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[100px] h-[125px] rotate-[8deg] rounded-[16px] overflow-hidden shadow-lg border-[3px] border-white z-20">
                      <ImageWithFallback src={place.images[0]} className="w-full h-full object-cover" alt="gallery 1" />
                    </div>
                  </>
                ) : (
                  <div className="w-[110px] h-[110px] rounded-[16px] overflow-hidden shrink-0 relative">
                     <ImageWithFallback src={place.image} className="w-full h-full object-cover" alt={place.title} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Place Detail Sheet */}
      <PlaceDetailSheet 
        place={selectedPlace} 
        onClose={() => setSelectedPlace(null)} 
      />
    </div>
  );
}