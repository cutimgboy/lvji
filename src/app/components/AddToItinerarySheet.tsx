import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AddToItinerarySheetProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (itineraryId: number) => void;
}

export function AddToItinerarySheet({ isOpen, onClose, onAdd }: AddToItinerarySheetProps) {
  // Mock data for itineraries
  const itineraries = [
    {
      id: 1,
      title: '山西古建7日游',
      startDate: '05.01',
      endDate: '05.07',
      duration: '7天6晚',
      departureDay: '周五出发',
      placesCount: 22,
      memberCount: 2,
      status: '即将启程',
      images: [
        'https://picsum.photos/seed/u4/100/100',
        'https://picsum.photos/seed/u5/100/100'
      ]
    },
    {
      id: 2,
      title: '在北纬 69° 一隅，感受北极圈的浪漫',
      startDate: '06.10',
      endDate: '06.17',
      duration: '8天7晚',
      departureDay: '周日出发',
      placesCount: 24,
      memberCount: 1,
      status: '距出发 45天',
      images: [
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80'
      ]
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[60]"
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 w-full bg-white rounded-t-[24px] z-[65] pb-safe flex flex-col max-h-[80vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-center p-4 border-b border-gray-100 relative shrink-0">
              <h2 className="text-[16px] font-black text-gray-900">选择要添加的行程</h2>
              <button 
                onClick={onClose}
                className="absolute right-4 text-[14px] font-bold text-gray-500 active:scale-95"
              >
                取消
              </button>
            </div>

            {/* List */}
            <div className="p-4 overflow-y-auto no-scrollbar flex-1 bg-[#FCFCFD]">
              {itineraries.map((itinerary) => (
                <div 
                  key={itinerary.id}
                  onClick={() => onAdd(itinerary.id)}
                  className="flex min-h-[140px] h-auto w-full rounded-[16px] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] cursor-pointer active:scale-[0.98] transition-transform relative border border-gray-100/50 mb-3 bg-white"
                >
                  {/* Left Side */}
                  <div className="flex-1 bg-[#FDF9EE] p-4 flex flex-col justify-between gap-2">
                    <div>
                      <h3 className="text-[16px] font-black text-gray-900 mb-1 tracking-tight line-clamp-2 break-words">{itinerary.title}</h3>
                      <div className="text-[12px] text-gray-600 mb-0.5">{itinerary.startDate} 至 {itinerary.endDate}</div>
                      <div className="text-[12px] text-gray-500">{itinerary.placesCount}个地点</div>
                    </div>
                    
                    <div className="flex items-center gap-2 mt-auto">
                      <div className="flex -space-x-1.5">
                        {itinerary.images.map((img, i) => (
                          <div key={i} className="w-[20px] h-[20px] rounded-full bg-white border border-gray-200 flex items-center justify-center overflow-hidden z-20 relative">
                            <ImageWithFallback src={img} className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                      <span className="text-[11px] text-gray-600 font-medium ml-0.5">共{itinerary.memberCount}个成员</span>
                    </div>
                  </div>
                  
                  {/* Right Side */}
                  <div className="w-[90px] bg-[#F8F9FB] relative flex flex-col items-end p-3 shrink-0">
                    <div className="absolute top-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
                    <div className="absolute bottom-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
                    
                    {/* Top Status */}
                    <div className="flex flex-col w-full">
                      <div className="flex items-center justify-end text-orange-500 gap-1 mb-1.5">
                        <Clock size={10} className="text-orange-500" />
                        <span className="text-[11px] font-extrabold truncate">{itinerary.status}</span>
                      </div>
                      <div className="w-full border-t border-dashed border-orange-500/20 mb-2"></div>
                    </div>
                    
                    {/* Details */}
                    <div className="flex flex-col items-end gap-2 mt-auto w-full">
                      <div className="text-right">
                        <div className="text-[8px] text-gray-400 mb-0.5 font-medium">时长</div>
                        <div className="text-[12px] text-gray-800 font-black leading-none">{itinerary.duration}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[8px] text-gray-400 mb-0.5 font-medium">出发</div>
                        <div className="text-[12px] text-gray-800 font-black leading-none">{itinerary.departureDay}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
