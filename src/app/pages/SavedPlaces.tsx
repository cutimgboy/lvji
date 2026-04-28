import React from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import mapImage from 'figma:asset/3f754f9ede9dbc8280b31cd8814125d84dcaf398.png'; // Reuse existing map image or similar

const CITIES = [
  { id: 'jinzhong', name: '晋中市', count: 4, image: 'https://images.unsplash.com/photo-1545431780-60782e2124ee?w=200&q=80', top: '55%', left: '45%' },
  { id: 'datong', name: '大同市', count: 5, image: 'https://images.unsplash.com/photo-1555627236-41f22d56a73c?w=200&q=80', top: '35%', left: '50%' },
  { id: 'xinzhou', name: '忻州市', count: 3, image: 'https://images.unsplash.com/photo-1571494052382-72c696e594a7?w=200&q=80', top: '48%', left: '48%' },
  { id: 'linfen', name: '临汾市', count: 3, image: 'https://images.unsplash.com/photo-1527684651001-731c474aaf5a?w=200&q=80', top: '65%', left: '42%' },
  { id: 'shenzhen', name: '深圳市', count: 3, image: 'https://picsum.photos/seed/shenzhen/500/300', top: '80%', left: '60%' }
];

export default function SavedPlaces() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen bg-[#f0f3ef] relative overflow-hidden font-sans">
      {/* Map Background */}
      <div className="absolute inset-0 z-0 h-[55vh]">
        <ImageWithFallback src={mapImage} alt="Map Background" className="w-full h-full object-cover opacity-80" />
        
        {/* Top Navigation */}
        <div className="absolute top-12 left-0 right-0 px-4 flex items-center justify-between z-20">
          <button 
            onClick={() => navigate('/profile')}
            className="w-10 h-10 flex items-center justify-center -ml-2 text-gray-900 active:scale-95 transition-transform"
          >
            <ChevronLeft size={28} strokeWidth={2.5} />
          </button>
          <h1 className="text-[18px] font-black text-gray-900">我的地点</h1>
          <div className="w-10 h-10"></div> {/* Spacer */}
        </div>

        {/* City Markers */}
        {CITIES.map(city => (
          <div 
            key={city.id}
            className="absolute flex items-center bg-white rounded-full p-1 pl-3 pr-1 shadow-[0_4px_12px_rgba(0,0,0,0.1)] cursor-pointer active:scale-95 transition-transform"
            style={{ top: city.top, left: city.left, transform: 'translate(-50%, -50%)' }}
            onClick={() => navigate(`/saved-places/${city.id}`)}
          >
            <span className="text-[13px] font-black text-gray-900 mr-2">{city.name}</span>
            <div className="bg-gray-900 text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center">
              {city.count}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Sheet Area */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[32px] h-[60vh] z-10 flex flex-col shadow-[0_-4px_24px_rgba(0,0,0,0.05)]">
        {/* Drag Handle */}
        <div className="w-full flex justify-center pt-3 pb-2 shrink-0">
          <div className="w-10 h-1 bg-gray-200 rounded-full"></div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-10 no-scrollbar">
          {/* Header Stats */}
          <div className="flex justify-between items-end mt-4 mb-8">
            <div>
              <div className="text-[15px] font-bold text-gray-500 mb-1">已收藏</div>
              <div className="text-[26px] font-black text-gray-900 leading-none">18个地点</div>
            </div>
          </div>

          {/* Country Section */}
          <div className="mb-6">
            <h2 className="text-[22px] font-black text-gray-900 mb-1">中国</h2>
            <div className="text-[13px] font-medium text-gray-500">5 座城市 · 18 个地点</div>
          </div>

          {/* City List */}
          <div className="flex flex-col gap-6">
            {CITIES.map(city => (
              <div 
                key={city.id}
                className="flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform"
                onClick={() => navigate(`/saved-places/${city.id}`)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-[64px] h-[64px] rounded-[20px] overflow-hidden bg-gray-100 shadow-sm shrink-0">
                    <ImageWithFallback src={city.image} alt={city.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-[18px] font-black text-gray-900 mb-1">{city.name}</h3>
                    <span className="text-[13px] font-medium text-gray-400">地点 · {city.count}</span>
                  </div>
                </div>
                <ChevronRight className="text-gray-300 w-5 h-5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}