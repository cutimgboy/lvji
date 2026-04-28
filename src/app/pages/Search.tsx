import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search as SearchIcon, ArrowLeft, History, X, MapPin, Building2, Plane, Ticket, FileText, CalendarDays } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const TABS = [
  { id: 'all', label: '综合' },
  { id: 'travelogues', label: '游记' },
  { id: 'hotels', label: '酒店' },
  { id: 'flights', label: '机票' },
  { id: 'tickets', label: '门票' },
  { id: 'locations', label: '地点' },
  { id: 'itineraries', label: '我的行程' }
];

const HOT_SEARCHES = ['三亚', '大理', '曼谷', '迪士尼', '滑雪', '新疆'];

const MOCK_RESULTS = {
  travelogues: [
    { id: 1, title: '在北纬 69° 一隅，感受北极圈的浪漫', author: 'Mr涛涛涛', type: '游记', image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=200&q=80' }
  ],
  hotels: [
    { id: 2, title: '半藏门特例酒店 Hotel Monterey', location: '日本/东京', type: '酒店', price: '¥1330', image: 'https://images.unsplash.com/photo-1572177215152-32f247303126?w=200&q=80' }
  ],
  flights: [
    { id: 3, title: '深圳 → 满洲里', desc: '俄式风情小逃旅', type: '机票', price: '¥1020', image: 'https://images.unsplash.com/photo-1703062258454-018b7a3bba96?w=200&q=80' }
  ],
  tickets: [
    { id: 4, title: '世界之窗 | (全天票)', tags: ['主题乐园', '微缩景观'], type: '门票', price: '¥210', image: 'https://images.unsplash.com/photo-1576485290814-1c72ea41b19d?w=200&q=80' }
  ],
  locations: [
    { id: 5, title: '莲花山公园', category: '景点', type: '地点', distance: '1.2公里', image: 'https://picsum.photos/seed/park3/200/300' }
  ],
  itineraries: [
    { id: 6, title: '深圳3日游', days: 3, type: '我的行程', date: '2026-04-10', image: 'https://images.unsplash.com/photo-1546412414-e1885259563a?w=200&q=80' }
  ]
};

export default function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [history, setHistory] = useState(['挪威极光', '深圳周末去哪儿', '故宫门票']);

  const handleSearch = (text: string) => {
    if (!text.trim()) return;
    setQuery(text);
    setIsSearching(true);
    if (!history.includes(text)) {
      setHistory([text, ...history].slice(0, 8));
    }
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case '游记': return <FileText size={14} className="text-blue-500" />;
      case '酒店': return <Building2 size={14} className="text-orange-500" />;
      case '机票': return <Plane size={14} className="text-sky-500" />;
      case '门票': return <Ticket size={14} className="text-rose-500" />;
      case '地点': return <MapPin size={14} className="text-teal-500" />;
      case '我的行程': return <CalendarDays size={14} className="text-indigo-500" />;
      default: return <SearchIcon size={14} className="text-gray-500" />;
    }
  };

  const renderResults = () => {
    let results: any[] = [];
    if (activeTab === 'all') {
      Object.values(MOCK_RESULTS).forEach(arr => results.push(...arr));
    } else {
      results = MOCK_RESULTS[activeTab as keyof typeof MOCK_RESULTS] || [];
    }

    if (results.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <SearchIcon size={48} className="mb-4 text-gray-200" />
          <p>暂无相关搜索结果</p>
        </div>
      );
    }

    return (
      <div className="px-4 py-4 space-y-3 pb-10">
        {results.map((item) => (
          <div key={item.id} className="flex gap-3 bg-white p-3 rounded-2xl shadow-sm border border-gray-100 active:scale-95 transition-transform">
            <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-gray-100">
              <ImageWithFallback src={item.image} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="bg-gray-50 p-1 rounded-md">
                  {getIconForType(item.type)}
                </span>
                <span className="text-[10px] font-bold text-gray-500">{item.type}</span>
              </div>
              <h3 className="text-[15px] font-black text-gray-900 leading-tight mb-1.5 line-clamp-1">{item.title}</h3>
              {item.price && <div className="text-red-500 font-bold text-sm">{item.price} <span className="text-[10px] text-gray-400 font-normal">起</span></div>}
              {item.author && <div className="text-[12px] text-gray-500">作者: {item.author}</div>}
              {item.location && <div className="text-[12px] text-gray-500">{item.location}</div>}
              {item.date && <div className="text-[12px] text-gray-500">{item.date} 出发</div>}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col">
      {/* Search Header */}
      <div className="bg-white pt-12 pb-3 px-4 shadow-sm z-20 sticky top-0">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-transform">
            <ArrowLeft size={24} className="text-gray-800" />
          </button>
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <SearchIcon size={18} strokeWidth={2.5} />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
              placeholder="搜索游记/酒店/机票/门票/地点/我的行程"
              className="w-full bg-gray-100 rounded-full py-2.5 pl-10 pr-10 text-[14px] font-bold text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
            {query && (
              <button 
                onClick={() => { setQuery(''); setIsSearching(false); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 bg-gray-300 rounded-full text-white hover:bg-gray-400"
              >
                <X size={12} strokeWidth={3} />
              </button>
            )}
          </div>
          <button 
            onClick={() => handleSearch(query)}
            className="text-[15px] font-black text-blue-500 active:scale-95 transition-transform whitespace-nowrap"
          >
            搜索
          </button>
        </div>

        {/* Tabs - Only show when searching */}
        {isSearching && (
          <div className="flex overflow-x-auto no-scrollbar gap-5 mt-4 border-b border-gray-100">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-2.5 text-[14px] whitespace-nowrap relative transition-colors ${activeTab === tab.id ? 'font-black text-blue-500' : 'font-bold text-gray-500'}`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-blue-500 rounded-t-full"></div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {!isSearching ? (
          <div className="px-4 py-5">
            {/* Search History */}
            {history.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-[15px] font-black text-gray-900">搜索历史</h3>
                  <button onClick={() => setHistory([])} className="p-1 text-gray-400 hover:text-gray-600">
                    <History size={16} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {history.map(item => (
                    <button 
                      key={item} 
                      onClick={() => handleSearch(item)}
                      className="bg-white border border-gray-100 text-gray-600 text-[12px] font-bold px-3 py-1.5 rounded-full shadow-sm active:scale-95 transition-transform"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Hot Searches */}
            <div>
              <h3 className="text-[15px] font-black text-gray-900 mb-3">热门搜索</h3>
              <div className="flex flex-wrap gap-2">
                {HOT_SEARCHES.map((item, i) => (
                  <button 
                    key={item}
                    onClick={() => handleSearch(item)}
                    className="bg-white border border-gray-100 text-gray-600 text-[12px] font-bold px-3 py-1.5 rounded-full shadow-sm active:scale-95 transition-transform flex items-center gap-1"
                  >
                    {i < 3 && <span className="text-red-500 font-black">{i + 1}</span>}
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          renderResults()
        )}
      </div>
    </div>
  );
}
