import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ChevronLeft, MoreHorizontal, Layers, Trash2, X } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { motion, AnimatePresence } from 'framer-motion';

// Mock photos data
const PHOTOS_DATA = Array.from({ length: 48 }, (_, i) => ({
  id: i + 1,
  url: `https://images.unsplash.com/photo-${1500000000000 + i * 10000}?w=300&q=80`,
  isVideo: i % 8 === 1,
  duration: i % 8 === 1 ? '0:28' : undefined
}));

export default function RegionPhotos() {
  const navigate = useNavigate();
  const { regionId } = useParams();
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);
  const [photos, setPhotos] = useState(PHOTOS_DATA);

  const handleDelete = (id: number) => {
    setPhotos(photos.filter(p => p.id !== id));
    setSelectedPhoto(null);
  };

  return (
    <div className="flex flex-col h-screen bg-white font-sans">
      {/* Header */}
      <div className="pt-12 px-4 pb-2 sticky top-0 bg-white/95 backdrop-blur-sm z-20">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-[42px] h-[42px] bg-white rounded-full flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.06)] text-gray-900 active:scale-95 transition-transform border border-gray-100"
          >
            <ChevronLeft size={26} strokeWidth={2.5} className="-ml-1" />
          </button>
          
          <div className="flex items-center gap-3">
            <button className="w-[42px] h-[42px] bg-white rounded-full flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.06)] text-gray-900 active:scale-95 transition-transform border border-gray-100">
              <MoreHorizontal size={24} />
            </button>
            <button className="h-[42px] px-5 bg-white rounded-full flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.06)] text-[16px] font-black text-gray-900 active:scale-95 transition-transform border border-gray-100">
              选择
            </button>
          </div>
        </div>

        <div className="flex flex-col mb-4">
          <h1 className="text-[38px] font-black text-gray-900 leading-tight tracking-tight">地点</h1>
          <div className="flex items-center gap-1.5 text-gray-600 mt-1">
            <Layers size={16} strokeWidth={2.5} />
            <span className="text-[16px] font-bold">{photos.length}个项目</span>
          </div>
        </div>
      </div>

      {/* Photos Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="grid grid-cols-4 gap-0.5 pb-10">
          {photos.map(photo => (
            <div 
              key={photo.id} 
              className="aspect-square relative cursor-pointer active:opacity-70 transition-opacity"
              onClick={() => setSelectedPhoto(photo)}
            >
              <ImageWithFallback src={photo.url} alt={`Photo ${photo.id}`} className="w-full h-full object-cover" />
              {photo.isVideo && (
                <div className="absolute bottom-1 right-1 text-white text-[11px] font-bold drop-shadow-md">
                  {photo.duration}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Full Screen Photo Preview */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col"
          >
            {/* Preview Header */}
            <div className="flex items-center justify-between pt-14 px-4 pb-4 bg-gradient-to-b from-black/60 to-transparent z-10">
              <button 
                onClick={() => setSelectedPhoto(null)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-white active:bg-white/20 transition-colors"
              >
                <X size={28} />
              </button>
              <span className="text-white text-[15px] font-bold">11月24日</span>
              <button className="w-10 h-10 rounded-full flex items-center justify-center text-white active:bg-white/20 transition-colors">
                <MoreHorizontal size={24} />
              </button>
            </div>

            {/* Main Image */}
            <div className="flex-1 flex items-center justify-center relative overflow-hidden">
              <motion.img 
                src={selectedPhoto.url} 
                alt="Preview" 
                className="w-full h-auto max-h-full object-contain"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              />
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between px-8 pb-12 pt-6 bg-gradient-to-t from-black/80 to-transparent z-10">
              <button className="flex flex-col items-center gap-1 text-white/90 active:scale-95 transition-transform">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </div>
                <span className="text-[10px] font-bold">分享</span>
              </button>
              
              <button 
                onClick={() => handleDelete(selectedPhoto.id)}
                className="flex flex-col items-center gap-1 text-red-500 active:scale-95 transition-transform"
              >
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                  <Trash2 size={20} strokeWidth={2.5} />
                </div>
                <span className="text-[10px] font-bold">删除</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}