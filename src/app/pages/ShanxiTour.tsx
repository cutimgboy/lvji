import React from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, MapPin, Calendar, Users, Star, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const HIGHLIGHTS = [
  { title: "大同云冈石窟", desc: "北魏佛教艺术巅峰", icon: "🗿" },
  { title: "忻州五台山", desc: "中国四大佛教名山", icon: "⛰️" },
  { title: "太原晋祠", desc: "中国最早的皇家园林", icon: "⛩️" },
  { title: "平遥古城", desc: "明清风貌保存最完整的古城", icon: "🏮" },
];

const ITINERARY = [
  {
    day: "Day 1",
    date: "5月1日",
    title: "抵达大同，寻梦北魏",
    spots: ["大同南站接站", "华严寺", "云冈石窟"],
    hotel: "大同贵宾楼大酒店",
    image: "https://images.unsplash.com/photo-1714274244089-0636d9a79c6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
  },
  {
    day: "Day 2",
    date: "5月2日",
    title: "悬空绝壁，千年木塔",
    spots: ["悬空寺", "应县木塔", "前往忻州"],
    hotel: "五台山栖贤阁",
    image: "https://images.unsplash.com/photo-1542031737-775796a5b6ce?w=800&q=80"
  },
  {
    day: "Day 3",
    date: "5月3日",
    title: "五台朝台，清凉胜境",
    spots: ["菩萨顶", "显通寺", "塔院寺"],
    hotel: "五台山栖贤阁",
    image: "https://images.unsplash.com/photo-1555502693-e45f95627dd2?w=800&q=80"
  },
  {
    day: "Day 4",
    date: "5月4日",
    title: "晋祠三绝，唐风宋韵",
    spots: ["太原晋祠", "山西博物院", "双塔寺"],
    hotel: "太原并州饭店",
    image: "https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&q=80"
  }
];

export default function ShanxiTour() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen bg-[#F8FAFC] font-sans overflow-hidden">
      {/* Fixed Header */}
      <div className="absolute top-0 left-0 right-0 z-50 p-4 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform border border-white/30"
        >
          <ChevronLeft strokeWidth={3} className="w-6 h-6 -ml-0.5" />
        </button>
        <button className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold active:scale-95 transition-transform border border-white/30">
          行程客服
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-32 no-scrollbar">
        {/* Hero Section */}
        <div className="h-[45vh] relative shrink-0">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1714274244089-0636d9a79c6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
            alt="Shanxi Tour" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/40 to-transparent" />
          
          <div className="absolute bottom-6 left-5 right-5">
            <span className="bg-orange-500 text-white text-[10px] font-black px-2.5 py-1 rounded-sm tracking-widest uppercase mb-3 inline-block shadow-[0_2px_8px_rgba(249,115,22,0.4)]">
              CULTURAL TOUR
            </span>
            <h1 className="text-[28px] font-black text-gray-900 leading-tight tracking-tight shadow-white drop-shadow-md">
              山西7日古建深度游
            </h1>
            <p className="text-sm font-bold text-gray-700 mt-2 flex items-center gap-1.5 drop-shadow-md">
              <MapPin className="w-4 h-4 text-orange-500" strokeWidth={3} />
              大同 · 忻州 · 太原 · 平遥
            </p>
          </div>
        </div>

        {/* Info Cards */}
        <div className="px-5 grid grid-cols-2 gap-3 mt-4 shrink-0">
          <div className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
              <Calendar className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-[10px] text-gray-500 font-bold uppercase">Date</p>
              <p className="text-[13px] font-black text-gray-900 leading-tight mt-0.5">5月1日出发</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
              <Users className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-[10px] text-gray-500 font-bold uppercase">Group</p>
              <p className="text-[13px] font-black text-gray-900 leading-tight mt-0.5">精品小团 6人</p>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-8 px-5 shrink-0">
          <h2 className="text-[18px] font-black text-gray-900 mb-4 flex items-center gap-2">
            行程亮点
            <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Highlights</span>
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {HIGHLIGHTS.map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-4 shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-gray-50">
                <span className="text-2xl mb-2 block">{item.icon}</span>
                <h3 className="text-[14px] font-bold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-[11px] text-gray-500 leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Itinerary Timeline */}
        <div className="mt-8 px-5 shrink-0">
          <h2 className="text-[18px] font-black text-gray-900 mb-5 flex items-center gap-2">
            详细行程
            <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Itinerary</span>
          </h2>
          
          <div className="space-y-6 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-100 before:rounded-full">
            {ITINERARY.map((day, idx) => (
              <div key={idx} className="relative pl-12">
                <div className="absolute left-0 top-0 w-10 h-10 bg-white rounded-full border-[3px] border-[#F8FAFC] shadow-sm flex items-center justify-center font-black text-[12px] text-gray-900 z-10">
                  {idx + 1}
                </div>
                
                <div className="bg-white rounded-3xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-50 overflow-hidden relative">
                  <div className="flex justify-between items-start mb-3 relative z-10">
                    <div>
                      <span className="text-[11px] font-black text-orange-500 bg-orange-50 px-2 py-1 rounded-md inline-block mb-1.5">{day.date}</span>
                      <h3 className="text-[16px] font-extrabold text-gray-900 leading-snug pr-4">{day.title}</h3>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                    {day.spots.map((spot, sIdx) => (
                      <span key={sIdx} className="text-[11px] font-bold text-gray-600 bg-[#F8FAFC] px-2.5 py-1 rounded-full border border-gray-100 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gray-400" strokeWidth={3} /> {spot}
                      </span>
                    ))}
                  </div>

                  <div className="w-full h-32 rounded-xl overflow-hidden relative z-10">
                    <ImageWithFallback src={day.image} alt={day.title} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            ))}
            
            <div className="relative pl-12 opacity-50">
               <div className="absolute left-0 top-0 w-10 h-10 bg-white rounded-full border-[3px] border-[#F8FAFC] flex items-center justify-center font-black text-[12px] text-gray-400 z-10">
                 ...
               </div>
               <div className="h-10 flex items-center">
                 <span className="text-sm font-bold text-gray-500">查看完整7日行程</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 p-4 pb-8 flex justify-between items-center z-50">
        <div>
          <p className="text-[10px] text-gray-500 font-bold mb-0.5">总价</p>
          <div className="font-black text-gray-900 flex items-baseline">
            <span className="text-sm mr-0.5">¥</span>
            <span className="text-2xl leading-none">3580.00</span>
          </div>
        </div>
        <button className="bg-gray-900 text-white font-bold text-[15px] px-8 py-3.5 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.15)] active:scale-95 transition-transform flex items-center gap-2">
          查看电子合同 <ChevronRight className="w-4 h-4" strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}