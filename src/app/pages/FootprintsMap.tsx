import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Map as MapIcon, Navigation } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import mapImage from 'figma:asset/3f754f9ede9dbc8280b31cd8814125d84dcaf398.png'; // Reusing map image

const FOOTPRINT_REGIONS = [
  { id: '1', name: '北京', count: 61, image: 'https://images.unsplash.com/photo-1545431780-60782e2124ee?w=200&q=80', top: '25%', left: '45%' },
  { id: '2', name: '西安', count: 237, image: 'https://images.unsplash.com/photo-1555627236-41f22d56a73c?w=200&q=80', top: '38%', left: '28%' },
  { id: '3', name: '成都', count: 305, image: 'https://images.unsplash.com/photo-1571494052382-72c696e594a7?w=200&q=80', top: '55%', left: '15%' },
  { id: '4', name: '武汉', count: 135, image: 'https://images.unsplash.com/photo-1527684651001-731c474aaf5a?w=200&q=80', top: '65%', left: '45%' },
  { id: '5', name: '重庆', count: 316, image: 'https://picsum.photos/seed/chongqing/500/300', top: '68%', left: '25%' },
  { id: '6', name: '上海', count: 562, image: 'https://images.unsplash.com/photo-1546412414-e1885259563a?w=200&q=80', top: '52%', left: '85%' },
  { id: '7', name: '广州', count: 729, image: 'https://images.unsplash.com/photo-1576485290814-1c72ea41b19d?w=200&q=80', top: '80%', left: '60%' },
  { id: '8', name: '香港', count: 5021, image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=200&q=80', top: '88%', left: '35%' },
];

export default function FootprintsMap() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen bg-[#A8D8F8] relative overflow-hidden font-sans">
      {/* Map Interactive Area */}
      <motion.div 
        className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing w-[150vw] h-[150vh] -ml-[25vw] -mt-[25vh]"
        drag
        dragConstraints={{ top: -300, left: -200, right: 200, bottom: 300 }}
        initial={{ scale: 1 }}
        whileTap={{ scale: 1.02 }}
      >
        <ImageWithFallback src={mapImage} alt="China Map" className="w-full h-full object-cover" />
        
        {/* Footprint Markers */}
        {FOOTPRINT_REGIONS.map(region => (
          <motion.div 
            key={region.id}
            className="absolute flex flex-col items-center justify-center -translate-x-1/2 -translate-y-full cursor-pointer"
            style={{ top: region.top, left: region.left }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/footprints/${region.id}`)}
          >
            <div className="relative w-[72px] h-[72px] bg-white rounded-[16px] p-[3px] shadow-[0_8px_16px_rgba(0,0,0,0.15)] z-10">
              <div className="w-full h-full rounded-[12px] overflow-hidden relative">
                <ImageWithFallback src={region.image} alt={region.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-1 left-2 text-white text-[13px] font-black drop-shadow-md">
                  {region.count.toLocaleString()}
                </div>
              </div>
            </div>
            {/* Pointer triangle */}
            <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-t-[10px] border-l-transparent border-r-transparent border-t-white -mt-[2px] z-0 drop-shadow-md"></div>
          </motion.div>
        ))}
      </motion.div>

      {/* Top Navigation */}
      <div className="absolute top-12 left-4 z-20">
        <button 
          onClick={() => navigate(-1)}
          className="w-[42px] h-[42px] bg-[#F5F2E9]/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-md text-gray-900 active:scale-95 transition-transform border border-white/50"
        >
          <ChevronLeft size={26} strokeWidth={2.5} className="-ml-1" />
        </button>
      </div>

      {/* Right Controls - Locating to current location */}
      <div className="absolute bottom-10 right-4 z-20 flex flex-col gap-2 bg-[#F0F8EC]/90 backdrop-blur-md rounded-full p-1.5 shadow-md border border-white/50">
        <button className="w-10 h-10 rounded-full flex items-center justify-center bg-transparent active:bg-white/50 transition-colors">
          <Navigation size={20} className="text-blue-500 fill-blue-500" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}