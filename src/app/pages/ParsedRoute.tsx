import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { X, Check, Volume2 } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface LocationItem {
  id: string;
  name: string;
  original: string;
  type: string;
  address: string;
  image: string;
}

const LOCATIONS: LocationItem[] = [
  {
    id: '1',
    name: '王家庄',
    original: '王家庄园',
    type: '其他',
    address: '临汾市襄汾县襄汾县',
    image: 'https://images.unsplash.com/photo-1549880181-56a44cf4a9a5?w=100&q=80'
  },
  {
    id: '2',
    name: '运城盐湖',
    original: '盐湖',
    type: '景点',
    address: '运城市盐湖区盐湖区',
    image: 'https://images.unsplash.com/photo-1506452819137-0422416856b8?w=100&q=80'
  },
  {
    id: '3',
    name: '临汾市',
    original: '临汾',
    type: '其他',
    address: '临汾市尧都区尧都区',
    image: 'https://images.unsplash.com/photo-1579547348911-30d87cb78e47?w=100&q=80'
  },
  {
    id: '4',
    name: '山西黄河壶口瀑布风景名胜区',
    original: '壶口瀑布',
    type: '景点',
    address: '临汾市吉县壶口镇',
    image: 'https://images.unsplash.com/photo-1605658607142-6e2ee5537553?w=100&q=80'
  },
  {
    id: '5',
    name: '大同温德姆至尊豪廷大酒店',
    original: '大同温德姆',
    type: '住宿',
    address: '大同市平城区恒安街253号',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100&q=80'
  },
  {
    id: '6',
    name: '永乐宫',
    original: '永乐宫',
    type: '景点',
    address: '运城市芮城县永乐北路128号',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=100&q=80'
  }
];

export default function ParsedRoute() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Set<string>>(new Set(LOCATIONS.map(l => l.id)));

  const toggleSelectAll = () => {
    if (selected.size === LOCATIONS.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(LOCATIONS.map(l => l.id)));
    }
  };

  const toggleItem = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  return (
    <div className="flex flex-col h-full bg-[#f9fafc] font-sans absolute inset-0 z-50 overflow-hidden">
      {/* Header */}
      <div className="bg-[#f9fafc] pt-12 pb-2 px-4 sticky top-0 z-10 flex flex-col gap-4">
        <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center -ml-2 shrink-0">
          <X size={26} className="text-gray-900" strokeWidth={2.5} />
        </button>

        <div className="bg-white rounded-[24px] p-4 flex items-center gap-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
          <div className="w-[60px] h-[60px] rounded-xl overflow-hidden shrink-0 flex flex-wrap gap-[1px]">
            {/* Mock collage image */}
            <ImageWithFallback src="https://images.unsplash.com/photo-1563806963162-817887e5ccaa?w=200&q=80" className="w-full h-full object-cover" />
          </div>
          <span className="font-extrabold text-[16px] text-gray-900 line-clamp-2">
            山西7日古建深度游
          </span>
        </div>
        
        <div className="flex items-center gap-1.5 px-1">
          <div className="bg-[#38bdf8] text-white p-[3px] rounded flex items-center justify-center">
            <Volume2 size={12} strokeWidth={3} />
          </div>
          <span className="text-[13px] font-medium text-[#38bdf8]">
            地点和行程可能会有出入，请你仔细核对
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-32 no-scrollbar bg-white rounded-t-[32px] shadow-[0_-4px_24px_rgba(0,0,0,0.02)] pt-6">
        <div className="flex items-end justify-between mb-6">
          <div className="flex items-baseline gap-3">
            <h2 className="text-[26px] font-extrabold text-gray-900 leading-none tracking-tight">地点·24</h2>
            <span className="text-[20px] text-gray-400 font-medium">行程·7天</span>
          </div>
          <button onClick={toggleSelectAll} className="text-[15px] font-extrabold text-gray-900 tracking-wide pb-1">
            {selected.size === LOCATIONS.length ? '取消全选' : '全选'}
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {LOCATIONS.map(item => {
            const isSelected = selected.has(item.id);
            return (
              <div key={item.id} className="flex items-center gap-4" onClick={() => toggleItem(item.id)}>
                <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-gray-100">
                  <ImageWithFallback src={item.image} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-center gap-0.5">
                  <h3 className="font-extrabold text-[17px] text-gray-900">{item.name}</h3>
                  <p className="text-[13px] text-[#81a6c4] font-medium">原文：{item.original}</p>
                  <p className="text-[12px] text-gray-400 font-medium line-clamp-1 mt-0.5">
                    <span className="text-[#64748b]">{item.type}</span> | {item.address}
                  </p>
                </div>
                <button className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border-[2px] transition-colors ${
                  isSelected ? 'bg-black border-black text-white' : 'border-gray-300 text-transparent'
                }`}>
                  <Check size={16} strokeWidth={3} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Fixed Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 pb-8 bg-gradient-to-t from-white via-white to-transparent flex gap-3 pointer-events-none">
        <button className="flex-1 bg-white border border-gray-200 text-gray-900 font-extrabold rounded-full py-4 text-[16px] shadow-[0_4px_20px_rgba(0,0,0,0.06)] pointer-events-auto active:scale-[0.98] transition-transform">
          添加至行程
        </button>
        <button className="flex-1 bg-black text-white font-extrabold rounded-full py-4 text-[16px] shadow-[0_4px_20px_rgba(0,0,0,0.15)] pointer-events-auto active:scale-[0.98] transition-transform">
          收藏地点
        </button>
      </div>
    </div>
  );
}