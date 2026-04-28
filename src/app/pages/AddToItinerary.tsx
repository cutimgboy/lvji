import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Check } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const DAY_CONTENT = [
  {
    id: 'day1',
    day: 'Day1',
    title: '初见特罗姆瑟，踏上追光之旅',
    spots: [
      { id: 1, name: '特罗姆瑟机场', type: '交通', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&q=80' },
      { id: 2, name: '极光玻璃屋营地', type: '酒店', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=80' }
    ]
  },
  {
    id: 'day2',
    day: 'Day2',
    title: '深入峡湾，感受极致纯净',
    spots: [
      { id: 3, name: '雷讷小镇 (Reine)', type: '景点', image: 'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?w=500&q=80' },
      { id: 4, name: 'Anita的海鲜餐厅', type: '美食', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80' }
    ]
  }
];

export default function AddToItinerary() {
  const navigate = useNavigate();
  // Store selected spot IDs
  const [selectedSpots, setSelectedSpots] = useState<number[]>([1, 2, 3, 4]);

  const toggleSpot = (id: number) => {
    setSelectedSpots(prev => 
      prev.includes(id) ? prev.filter(spotId => spotId !== id) : [...prev, id]
    );
  };

  const toggleDay = (daySpots: typeof DAY_CONTENT[0]['spots']) => {
    const daySpotIds = daySpots.map(s => s.id);
    const allSelected = daySpotIds.every(id => selectedSpots.includes(id));
    if (allSelected) {
      setSelectedSpots(prev => prev.filter(id => !daySpotIds.includes(id)));
    } else {
      setSelectedSpots(prev => {
        const newSpots = [...prev];
        daySpotIds.forEach(id => {
          if (!newSpots.includes(id)) newSpots.push(id);
        });
        return newSpots;
      });
    }
  };

  const handleAdd = () => {
    // Navigate to a mock itinerary detail page and replace history
    // so that going back returns to the travelogue detail page
    localStorage.setItem('addedTravelogueItinerary', 'true');
    navigate('/shenzhen-itinerary', { replace: true, state: { fromAddToItinerary: true } });
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-3 flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-900">
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>
        <h1 className="text-[17px] font-bold text-gray-900">添加到我的行程</h1>
        <div className="w-10"></div>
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
                包含 8 天行程 · 24 个地点
              </div>
            </div>
          </div>
        </div>

        {/* Days and Spots */}
        <div className="px-4 space-y-4">
          {DAY_CONTENT.map(day => {
            const daySpotIds = day.spots.map(s => s.id);
            const allSelected = daySpotIds.every(id => selectedSpots.includes(id));
            const someSelected = daySpotIds.some(id => selectedSpots.includes(id));

            return (
              <div key={day.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[18px] font-black text-[#00CDB4]">{day.day}</span>
                    <span className="text-[14px] font-bold text-gray-900">{day.title}</span>
                  </div>
                  <button 
                    onClick={() => toggleDay(day.spots)}
                    className="flex items-center gap-1.5 p-1"
                  >
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                      allSelected ? 'bg-[#00CDB4] border-[#00CDB4]' : 
                      someSelected ? 'border-[#00CDB4] bg-[#00CDB4]/10' : 'border-gray-300'
                    }`}>
                      {(allSelected || someSelected) && <Check size={12} className={allSelected ? "text-white" : "text-[#00CDB4]"} strokeWidth={3} />}
                    </div>
                  </button>
                </div>

                <div className="space-y-3">
                  {day.spots.map(spot => {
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
                        
                        <div className="w-[46px] h-[46px] rounded-lg overflow-hidden shrink-0">
                          <ImageWithFallback src={spot.image} alt={spot.name} className="w-full h-full object-cover" />
                        </div>
                        
                        <div className="flex flex-col flex-1">
                          <span className="text-[15px] font-bold text-gray-900">{spot.name}</span>
                          <span className="text-[11px] text-gray-500 mt-0.5 bg-gray-100 px-1.5 py-0.5 rounded w-fit">
                            {spot.type}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 pb-8 pt-3 px-4">
        <button 
          onClick={handleAdd}
          disabled={selectedSpots.length === 0}
          className={`w-full h-[48px] rounded-full flex items-center justify-center text-[16px] font-bold transition-colors ${
            selectedSpots.length > 0 
              ? 'bg-gray-900 text-white active:scale-[0.98]' 
              : 'bg-gray-100 text-gray-400'
          }`}
        >
          添加到我的行程 {selectedSpots.length > 0 ? `(${selectedSpots.length})` : ''}
        </button>
      </div>
    </div>
  );
}
