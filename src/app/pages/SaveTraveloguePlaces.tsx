import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Check } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';

const PLACES = [
  { id: 1, name: '特罗姆瑟机场', type: '交通', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&q=80', distance: '2.3km' },
  { id: 2, name: '极光玻璃屋营地', type: '酒店', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=80', distance: '15km' },
  { id: 3, name: '雷讷小镇 (Reine)', type: '景点', image: 'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?w=500&q=80', distance: '45km' },
  { id: 4, name: 'Anita的海鲜餐厅', type: '美食', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80', distance: '12km' }
];

export default function SaveTraveloguePlaces() {
  const navigate = useNavigate();
  // Default to selecting all places
  const [selectedSpots, setSelectedSpots] = useState<number[]>(PLACES.map(p => p.id));

  const toggleSpot = (id: number) => {
    setSelectedSpots(prev => 
      prev.includes(id) ? prev.filter(spotId => spotId !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    // In a real app, save to backend
    // Then show toast and go back
    toast.custom((t) => (
      <div className="bg-black/70 backdrop-blur-md text-white text-[15px] px-6 py-2.5 rounded-full font-medium flex items-center justify-center w-fit mx-auto mb-16 shadow-sm">
        收藏成功
      </div>
    ), {
      position: 'bottom-center',
      duration: 2000,
    });
    navigate(-1);
  };

  const isAllSelected = selectedSpots.length === PLACES.length;

  const toggleAll = () => {
    if (isAllSelected) {
      setSelectedSpots([]);
    } else {
      setSelectedSpots(PLACES.map(p => p.id));
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-3 flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-900">
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>
        <h1 className="text-[17px] font-bold text-gray-900">收藏地点</h1>
        <button 
          onClick={toggleAll} 
          className="text-[14px] text-gray-900 font-bold"
        >
          {isAllSelected ? '取消全选' : '全选'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Travelogue Card */}
        <div className="p-4">
          <div className="bg-white rounded-2xl p-3 flex gap-3 shadow-sm border border-gray-100">
            <div className="w-20 h-24 rounded-xl overflow-hidden shrink-0">
              <ImageWithFallback src="https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=500&q=80" alt="Cover" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col py-1">
              <h2 className="text-[15px] font-bold text-gray-900 leading-snug line-clamp-2 mb-2">
                在北纬 69° 一隅，感受北极圈的浪漫——2026年春节挪威自驾之旅
              </h2>
              <div className="text-[12px] text-gray-500 mt-auto">
                关联 24 个地点
              </div>
            </div>
          </div>
        </div>

        {/* Places List */}
        <div className="px-4 pb-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4">
            {PLACES.map(spot => {
              const isSelected = selectedSpots.includes(spot.id);
              return (
                <div 
                  key={spot.id} 
                  onClick={() => toggleSpot(spot.id)}
                  className="flex items-center gap-3 p-2 -mx-2 rounded-xl active:bg-gray-50 transition-colors"
                >
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                    isSelected ? 'bg-[#00CDB4] border-[#00CDB4]' : 'border-gray-300'
                  }`}>
                    {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
                  </div>
                  
                  <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0">
                    <ImageWithFallback src={spot.image} alt={spot.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex flex-col flex-1 justify-center">
                    <span className="text-[15px] font-bold text-gray-900 mb-1">{spot.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                        {spot.type}
                      </span>
                      <span className="text-[11px] text-gray-400">
                        {spot.distance}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 pb-8 pt-3 px-4">
        <button 
          onClick={handleSave}
          disabled={selectedSpots.length === 0}
          className={`w-full h-[48px] rounded-full flex items-center justify-center text-[16px] font-bold transition-colors ${
            selectedSpots.length > 0 
              ? 'bg-[#00CDB4] text-white active:scale-[0.98]' 
              : 'bg-gray-100 text-gray-400'
          }`}
        >
          添加到我的收藏 {selectedSpots.length > 0 ? `(${selectedSpots.length})` : ''}
        </button>
      </div>
    </div>
  );
}