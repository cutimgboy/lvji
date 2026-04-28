import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Share, PlusCircle, Bookmark, List, MapPin, X } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PlaceDetailSheet } from '../components/PlaceDetailSheet';
import { ShareSheet } from '../components/ShareSheet';
import { AnimatePresence, motion } from 'framer-motion';

const TABS = ['总览', 'Day1', 'Day2', 'Day3'];

const ITINERARY_SUMMARY = {
  departure: '2026.02.12',
  days: 8,
  cost: '¥12,800',
  people: '2人',
  method: '自驾',
  destination: '罗弗敦群岛'
};

const DAY_CONTENT = [
  {
    id: 'day1',
    day: 'Day1',
    title: '初见特罗姆瑟，踏上追光之旅',
    spots: [
      {
        id: 1,
        place: { name: '特罗姆瑟机场', type: '交通', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&q=80' },
        description: '经过漫长的飞行，终于抵达了北极圈内的特罗姆瑟。这里的空气清冷而纯净，每一口呼吸都让人精神一振。',
        images: [
          'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=800&q=80',
          'https://images.unsplash.com/photo-1478265409131-1f65c88f965c?w=800&q=80'
        ]
      },
      {
        id: 2,
        place: { name: '极光玻璃屋营地', type: '酒店', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=80' },
        description: '租车后，我们沿着海岸线行驶，两旁是被白雪覆盖的群山和峡湾。晚上，我们入住了极光玻璃屋，期待着夜晚的惊喜。',
        images: [
          'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80'
        ]
      }
    ]
  },
  {
    id: 'day2',
    day: 'Day2',
    title: '深入峡湾，感受极致纯净',
    spots: [
      {
        id: 3,
        place: { name: '雷讷小镇 (Reine)', type: '景点', image: 'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?w=500&q=80' },
        description: '清晨醒来，窗外是令人窒息的美景。吃过丰盛的北欧早餐，我们驱车前往罗弗敦群岛深处。沿途经过了许多美丽的小渔村，红色的木屋点缀在白雪和碧蓝的海水之间，仿佛置身于童话世界。',
        images: [
          'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?w=800&q=80',
          'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80'
        ]
      },
      {
        id: 4,
        place: { name: 'Anita的海鲜餐厅', type: '美食', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80' },
        description: '下午我们体验了狗拉雪橇，在雪地里尽情驰骋。傍晚来到这家著名的海鲜餐厅，品尝了当地特色的帝王蟹和三文鱼，鲜美无比。',
        images: [
          'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80'
        ]
      }
    ]
  }
];

export default function TravelogueDetail() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('总览');
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<any>(null);
  const [isDirOpen, setIsDirOpen] = useState(false);
  const [showShareSheet, setShowShareSheet] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Refs for scroll spy
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const handleBack = () => {
    // If there is history within the app, go back. Otherwise, go to home.
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    
    const scrollTop = scrollContainerRef.current.scrollTop;
    setIsHeaderVisible(scrollTop > 200);

    // Scroll spy logic
    let currentSection = '总览';
    for (const [id, ref] of Object.entries(sectionRefs.current)) {
      if (ref && scrollTop >= ref.offsetTop - 150) { // 150px offset for sticky header
        currentSection = id === 'overview' ? '总览' : DAY_CONTENT.find(d => d.id === id)?.day || '总览';
      }
    }
    if (activeTab !== currentSection) {
      setActiveTab(currentSection);
    }
  };

  const scrollToSection = (tab: string) => {
    setActiveTab(tab);
    const id = tab === '总览' ? 'overview' : DAY_CONTENT.find(d => d.day === tab)?.id;
    if (id && sectionRefs.current[id] && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: sectionRefs.current[id]!.offsetTop - 100, // Offset for sticky header
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Sticky Header - Fades in on scroll */}
      <div 
        className={`absolute top-0 left-0 w-full z-40 transition-opacity duration-300 ${isHeaderVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="bg-white/90 backdrop-blur-md pt-12 pb-3 px-4 flex items-center justify-between border-b border-gray-100">
          <button onClick={handleBack} className="p-2 -ml-2 text-gray-900 active:scale-95 transition-transform">
            <ChevronLeft size={24} strokeWidth={2.5} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full overflow-hidden">
               <ImageWithFallback src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" alt="Author" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-[14px] text-gray-900">Mr涛涛涛</span>
          </div>
          <div className="w-10"></div> {/* Spacer for centering */}
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div 
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto no-scrollbar pb-24"
      >
        {/* Cover Section */}
        <div className="relative h-[380px] w-full">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=800&q=80" 
            alt="Cover" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          
          {/* Top Back Button (Always visible initially) */}
          <button 
            onClick={handleBack} 
            className="absolute top-12 left-4 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white z-30"
          >
            <ChevronLeft size={24} strokeWidth={2.5} />
          </button>

          {/* Title and Author Info */}
          <div className="absolute bottom-6 left-5 right-5 z-10">
            <h1 className="text-[24px] font-black text-white leading-tight mb-4 drop-shadow-md">
              在北纬 69° 一隅，感受北极圈的浪漫——2026年春节挪威自驾之旅
            </h1>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-white/50 overflow-hidden shadow-lg">
                <ImageWithFallback src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" alt="Author" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-[15px] font-bold text-white drop-shadow-md">Mr涛涛涛</div>
                <div className="text-[11px] font-medium text-white/80">1.2w 浏览 · 342 收藏</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Tabs */}
        <div className="sticky top-[88px] z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div className="flex overflow-x-auto no-scrollbar px-4 py-3 gap-6">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => scrollToSection(tab)}
                className={`text-[15px] font-bold whitespace-nowrap transition-colors relative pb-1 ${
                  activeTab === tab ? 'text-gray-900' : 'text-gray-400'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-black rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="px-5 pt-6 pb-10">
          
          {/* Overview Section */}
          <div ref={el => { sectionRefs.current['overview'] = el; }} className="mb-10">
            <h2 className="text-[18px] font-black text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#00CDB4] rounded-full"></span> 行程总结
            </h2>
            
            {/* Itinerary Cards Summary */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-gray-50 p-3 rounded-[16px]">
                <div className="text-[11px] text-gray-500 font-bold mb-1">出发时间 / 天数</div>
                <div className="text-[14px] text-gray-900 font-black">{ITINERARY_SUMMARY.departure} <span className="text-[12px] font-medium ml-1">| {ITINERARY_SUMMARY.days}天</span></div>
              </div>
              <div className="bg-gray-50 p-3 rounded-[16px]">
                <div className="text-[11px] text-gray-500 font-bold mb-1">人均费用</div>
                <div className="text-[14px] text-gray-900 font-black">{ITINERARY_SUMMARY.cost}</div>
              </div>
              <div className="bg-gray-50 p-3 rounded-[16px]">
                <div className="text-[11px] text-gray-500 font-bold mb-1">出行人数</div>
                <div className="text-[14px] text-gray-900 font-black">{ITINERARY_SUMMARY.people}</div>
              </div>
              <div className="bg-gray-50 p-3 rounded-[16px]">
                <div className="text-[11px] text-gray-500 font-bold mb-1">出行方式</div>
                <div className="text-[14px] text-gray-900 font-black">{ITINERARY_SUMMARY.method}</div>
              </div>
              <div className="col-span-2 bg-[#F0FBFA] p-3 rounded-[16px] border border-[#00CDB4]/20 flex items-center justify-between">
                 <div>
                    <div className="text-[11px] text-[#00A894] font-bold mb-0.5">目的地</div>
                    <div className="text-[15px] text-gray-900 font-black">{ITINERARY_SUMMARY.destination}</div>
                 </div>
                 <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <MapPin size={16} className="text-[#00CDB4]" />
                 </div>
              </div>
            </div>
            
            <p className="text-[15px] text-gray-700 leading-relaxed text-justify mb-4">
              筹备了半年的挪威之旅终于成行。冬季的罗弗敦群岛，有着世界上最极致的冷酷与温柔。这篇游记记录了我们8天的自驾历程，希望能给即将前往的你一些参考。
            </p>
          </div>

          {/* Day Content */}
          {DAY_CONTENT.map(day => (
            <div key={day.id} ref={el => { sectionRefs.current[day.id] = el; }} className="mb-12">
              <h2 className="text-[22px] font-black text-gray-900 mb-5 flex items-baseline gap-2">
                <span className="text-[26px] text-[#00CDB4]">{day.day}</span>
                <span className="text-[16px]">{day.title}</span>
              </h2>
              
              {/* Spots Content */}
              <div className="space-y-8">
                {day.spots.map((spot) => (
                  <div key={spot.id} className="flex flex-col">
                    
                    {/* Spot Description */}
                    {spot.description && (
                      <p className="text-[15px] text-gray-700 leading-relaxed text-justify mb-4">
                        {spot.description}
                      </p>
                    )}

                    {/* Spot Images Horizontal Scroll */}
                    {spot.images && spot.images.length > 0 && (
                      <div className="flex overflow-x-auto gap-3 no-scrollbar -mx-5 px-5 pb-4">
                        {spot.images.map((img, idx) => (
                          <div key={idx} className="w-[280px] h-[200px] shrink-0 rounded-[20px] overflow-hidden shadow-sm">
                            <ImageWithFallback src={img} alt={`${spot.place?.name || 'spot'} img ${idx}`} className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Spot Card */}
                    {spot.place && (
                      <div 
                        className="flex gap-3 bg-gray-50/80 border border-gray-100 p-3 rounded-[16px] active:scale-[0.98] transition-transform mb-3 cursor-pointer"
                        onClick={() => setSelectedPlace({
                          id: spot.id.toString(),
                          title: spot.place!.name,
                          location: "挪威",
                          distance: "2.3km",
                          image: spot.place!.image,
                          images: spot.images || [],
                          desc: spot.description || "暂无描述",
                          quote: "这里有最美的风景",
                          tags: ["景点", "拍照", "自然"],
                          reviews: 128,
                          rating: 4.8
                        })}
                      >
                        <div className="w-[50px] h-[50px] rounded-xl overflow-hidden shrink-0">
                           <ImageWithFallback src={spot.place.image} alt={spot.place.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col justify-center flex-1">
                          <h4 className="font-bold text-[15px] text-gray-900 mb-1">{spot.place.name}</h4>
                          <span className="text-[10px] font-bold text-gray-500 bg-white border border-gray-100 px-2 py-0.5 rounded w-fit">
                            {spot.place.type}
                          </span>
                        </div>
                        <div className="flex items-center text-gray-400 pr-1">
                          <ChevronLeft className="rotate-180" size={18} />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl border-t border-gray-100 pb-8 pt-3 px-6 z-40">
        <div className="flex justify-between items-center max-w-sm mx-auto">
          <button 
            onClick={() => setIsDirOpen(true)}
            className="flex flex-col items-center gap-1.5 text-gray-500 active:scale-95 transition-transform"
          >
            <List size={22} strokeWidth={2.5} />
            <span className="text-[10px] font-bold">目录</span>
          </button>
          <button 
            onClick={() => setShowShareSheet(true)}
            className="flex flex-col items-center gap-1.5 text-gray-500 active:scale-95 transition-transform"
          >
            <Share size={22} strokeWidth={2.5} />
            <span className="text-[10px] font-bold">分享行程</span>
          </button>
          <button 
            onClick={() => navigate('/add-to-itinerary/1')}
            className="flex flex-col items-center gap-1.5 text-gray-500 active:scale-95 transition-transform"
          >
            <PlusCircle size={22} strokeWidth={2.5} />
            <span className="text-[10px] font-bold">添加到我的行程</span>
          </button>
          <button 
            onClick={() => navigate('/save-places/1')}
            className="flex flex-col items-center gap-1.5 text-gray-500 active:scale-95 transition-transform"
          >
            <Bookmark size={22} strokeWidth={2.5} />
            <span className="text-[10px] font-bold">收藏地点</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedPlace && (
          <PlaceDetailSheet 
            place={selectedPlace} 
            onClose={() => setSelectedPlace(null)} 
          />
        )}
      </AnimatePresence>

      <ShareSheet 
        isOpen={showShareSheet} 
        onClose={() => setShowShareSheet(false)} 
        itineraryTitle="在北纬 69° 一隅，感受北极圈的浪漫"
      />

      {/* Directory Drawer */}
      <AnimatePresence>
        {isDirOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDirOpen(false)}
              className="absolute inset-0 bg-black/40 z-50"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 bottom-0 w-3/4 max-w-[300px] bg-white z-50 flex flex-col shadow-2xl"
            >
              <div className="pt-12 pb-4 px-5 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-[18px] font-black text-gray-900">目录</h3>
                <button onClick={() => setIsDirOpen(false)} className="p-2 -mr-2 text-gray-500">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-6">
                <div className="mb-6">
                  <button 
                    onClick={() => {
                      scrollToSection('总览');
                      setIsDirOpen(false);
                    }}
                    className={`text-[16px] font-bold mb-3 block ${activeTab === '总览' ? 'text-[#00CDB4]' : 'text-gray-900'}`}
                  >
                    总览
                  </button>
                  <div className="pl-4 space-y-3 border-l-2 border-gray-100 ml-1">
                    <button 
                      onClick={() => {
                        scrollToSection('总览');
                        setIsDirOpen(false);
                      }}
                      className="text-[14px] text-gray-600 block text-left w-full hover:text-gray-900"
                    >
                      行程总结
                    </button>
                  </div>
                </div>
                
                {DAY_CONTENT.map(day => (
                  <div key={day.id} className="mb-6">
                    <button 
                      onClick={() => {
                        scrollToSection(day.day);
                        setIsDirOpen(false);
                      }}
                      className={`text-[16px] font-bold mb-3 block ${activeTab === day.day ? 'text-[#00CDB4]' : 'text-gray-900'}`}
                    >
                      {day.day}
                    </button>
                    <div className="pl-4 space-y-3 border-l-2 border-gray-100 ml-1">
                      {day.spots.map(spot => (
                        <button 
                          key={spot.id}
                          onClick={() => {
                            scrollToSection(day.day);
                            // It would be better to scroll to the exact spot, but scrolling to the day is a good fallback
                            setIsDirOpen(false);
                          }}
                          className="text-[14px] text-gray-600 block text-left w-full hover:text-gray-900 line-clamp-1"
                        >
                          {spot.place?.name || spot.description?.slice(0, 10)}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
