import React, { useState, useEffect } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router';
import { ChevronLeft, ChevronUp, MapPin, Cloud, ClipboardList, CheckSquare, Edit2, Car, Camera, ShieldCheck, Share, Settings, Ticket } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ItineraryActionControls } from '../components/ItineraryActionControls';
import { ShareSheet } from '../components/ShareSheet';
import { InviteSheet } from '../components/InviteSheet';
import { PlaceEditSheet } from '../components/PlaceEditSheet';
// @ts-ignore
import mapImage from 'figma:asset/3f754f9ede9dbc8280b31cd8814125d84dcaf398.png';

export default function ShenzhenItineraryDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('04.07 周一');
  const [tabs, setTabs] = useState(['总览', '04.07 周一', '04.08 周二', '04.09 周三', '04.10 周四']);
  const [showShareSheet, setShowShareSheet] = useState(false);
  const [showInviteSheet, setShowInviteSheet] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const dragControls = useDragControls();
  const [placeEdits, setPlaceEdits] = useState<Record<string, { content: string; images: string[] }>>({});
  const [editSheetState, setEditSheetState] = useState<{
    isOpen: boolean;
    placeId: string;
    placeName: string;
    content: string;
    images: string[];
  }>({
    isOpen: false,
    placeId: '',
    placeName: '',
    content: '',
    images: []
  });

  const handleEditClick = (placeId: string, placeName: string, defaultContent: string, defaultImages: string[] = []) => {
    const edits = placeEdits[placeId] || { content: defaultContent, images: defaultImages };
    setEditSheetState({
      isOpen: true,
      placeId,
      placeName,
      content: edits.content,
      images: edits.images
    });
  };

  const handleSaveEdits = (content: string, images: string[]) => {
    setPlaceEdits(prev => ({
      ...prev,
      [editSheetState.placeId]: { content, images }
    }));
  };

  const addNewDay = () => {
    const lastDayStr = tabs[tabs.length - 1];
    if (lastDayStr === '总览') return;

    const parts = lastDayStr.split(' ');
    if (parts.length !== 2) return;

    const [datePart, dayPart] = parts;
    const [month, day] = datePart.split('.').map(Number);

    const currentYear = new Date().getFullYear();
    const dateObj = new Date(currentYear, month - 1, day);
    dateObj.setDate(dateObj.getDate() + 1);

    const newMonth = String(dateObj.getMonth() + 1).padStart(2, '0');
    const newDay = String(dateObj.getDate()).padStart(2, '0');
    
    const daysOfWeek = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const newDayOfWeek = daysOfWeek[dateObj.getDay()];

    const newTab = `${newMonth}.${newDay} ${newDayOfWeek}`;
    setTabs([...tabs, newTab]);
    setActiveTab(newTab);
  };

  // Store the initial source in localStorage to persist it across sub-page navigations (like Settings)
  useEffect(() => {
    if (location.state?.fromItineraryList) {
      localStorage.setItem('shenzhenItinerarySource', 'itineraryList');
    } else if (location.state?.fromAddToItinerary) {
      localStorage.setItem('shenzhenItinerarySource', 'travelogueDetail');
    }
  }, [location.state]);

  const handleBack = () => {
    const source = localStorage.getItem('shenzhenItinerarySource');
    
    if (source === 'itineraryList') {
      localStorage.removeItem('shenzhenItinerarySource'); // Clean up
      navigate('/itinerary');
    } else if (source === 'travelogueDetail') {
      localStorage.removeItem('shenzhenItinerarySource'); // Clean up
      // Since we might have navigated to settings and back, navigate(-1) might not work.
      // We should ideally navigate to the specific travelogue, but for prototype, we'll go back safely
      navigate(-1);
    } else if (window.history.length > 2 || (window.history.state && window.history.state.idx > 0)) {
      navigate(-1);
    } else {
      navigate('/itinerary');
    }
  };

  return (
    <div className="relative w-full h-full bg-[#f0f3ef] overflow-hidden font-sans">
      {/* Map Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <ImageWithFallback src={mapImage} alt="Map Background" className="w-full h-[50%] object-cover opacity-90" />
      </div>

      {/* Top Bar over map */}
      <div className="absolute top-0 left-0 w-full px-4 pt-12 pb-4 z-[100] flex justify-between items-center pointer-events-none">
        <button 
          onClick={handleBack}
          className="w-10 h-10 bg-white/90 backdrop-blur flex items-center justify-center rounded-full active:scale-95 transition-all shadow-sm cursor-pointer pointer-events-auto"
        >
          <ChevronLeft className="w-6 h-6 text-gray-900 pr-0.5" strokeWidth={2.5} />
        </button>
        <div className="flex gap-3 pointer-events-auto">
          <button 
            onClick={() => setShowShareSheet(true)}
            className="w-10 h-10 bg-white/90 backdrop-blur flex items-center justify-center rounded-full shadow-sm active:scale-95 transition-all cursor-pointer"
          >
            <Share className="w-5 h-5 text-gray-900" strokeWidth={2.5} />
          </button>
          <button 
            onClick={() => navigate('/itinerary-settings')}
            className="w-10 h-10 bg-white/90 backdrop-blur flex items-center justify-center rounded-full shadow-sm active:scale-95 transition-all cursor-pointer"
          >
            <Settings className="w-5 h-5 text-gray-900" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Sheet Container */}
      <motion.div
        className="absolute bottom-0 left-0 w-full bg-white rounded-t-[32px] flex flex-col overflow-hidden shadow-[0_-8px_32px_rgba(0,0,0,0.12)] z-40 pointer-events-auto"
        animate={{ height: isExpanded ? 'calc(100vh - 104px)' : '62vh' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        drag="y"
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.1}
        onDragEnd={(e, info) => {
          if (info.offset.y < -50 || info.velocity.y < -500) {
            setIsExpanded(true);
          } else if (info.offset.y > 50 || info.velocity.y > 500) {
            setIsExpanded(false);
          }
        }}
      >
        {/* Sticky Header Info & Tabs */}
        <div className="w-full pt-4 pb-2 flex flex-col shrink-0 relative bg-white z-10 sticky top-0">
          
          {/* Draggable Area */}
          <div 
            className="px-5 touch-none"
            onPointerDown={(e) => dragControls.start(e)}
            style={{ touchAction: "none" }}
          >
            <div className="w-full flex justify-center mb-5">
              <div className="w-10 h-[4px] bg-gray-200 rounded-full"></div>
            </div>
            
            <h1 className="text-[22px] font-black text-gray-900 tracking-tight m-0 leading-none mb-3">深圳市经典必玩4天行程</h1>
            <div className="flex justify-between items-center">
              <span className="text-[14px] font-bold text-gray-500 flex items-center gap-1">
                04.07至04.10 4天3晚
                <ChevronLeft className="w-3.5 h-3.5 rotate-180 text-gray-400" strokeWidth={3} />
              </span>
              <div 
                className="flex items-center -space-x-2" 
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => setShowInviteSheet(true)}
              >
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" alt="user" className="w-full h-full object-cover" />
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-gray-500 shadow-sm cursor-pointer z-10">
                  <span className="text-sm font-bold leading-none">+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs (Horizontally Scrollable) */}
          <div className="px-5 border-b border-gray-100 pt-2 pb-0 mt-3">
            <div className="flex gap-5 overflow-x-auto no-scrollbar pb-1 items-center">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-[15px] font-bold relative shrink-0 transition-colors ${
                    activeTab === tab ? 'text-gray-900' : 'text-gray-400'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[3px] bg-[#33A1FF] rounded-t-full" />
                  )}
                </button>
              ))}
              <button
                onClick={addNewDay}
                className="pb-2 text-[15px] font-bold relative shrink-0 transition-colors text-[#33A1FF]"
              >
                + 添加
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-24 bg-white">
        {activeTab === '总览' && (
          <div className="space-y-6 pt-4">
            {/* Weather */}
            <div>
              <div className="flex items-center gap-1.5 mb-3 text-gray-500">
                <Cloud className="w-5 h-5" strokeWidth={2.5} />
                <span className="text-[14px] font-bold">当地的天气</span>
              </div>
              <div className="bg-[#F5F6F8] rounded-2xl p-4 shadow-sm border border-gray-50">
                <div className="flex justify-between items-center mb-4 px-1">
                  <span className="text-[16px] font-black text-gray-900 tracking-tight">深圳市</span>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex flex-col gap-3">
                    {[
                      { date: '04.07', day: '周一·今日', icon: '☀️', desc: '晴朗', temp: '22° - 29°' },
                      { date: '04.08', day: '周二', icon: '⛅', desc: '多云', temp: '23° - 30°' },
                      { date: '04.09', day: '周三', icon: '⛅', desc: '大部多云', temp: '24° - 31°' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className={`w-[100px] text-[13px] font-bold tracking-wide ${idx === 0 ? 'text-gray-900' : 'text-gray-500'}`}>
                          {item.date} {item.day}
                        </div>
                        <div className="w-8 flex justify-center text-lg">{item.icon}</div>
                        <div className="flex-1 flex justify-between items-center text-[13px] text-gray-600 font-bold pl-3">
                          <span>{item.desc}</span>
                          <span>{item.temp}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Memo */}
            <div>
              <div className="flex items-center gap-1.5 mb-3 text-gray-500">
                <ClipboardList className="w-5 h-5" strokeWidth={2.5} />
                <span className="text-[14px] font-bold">行程备忘</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#FFF0C2] rounded-2xl p-4 flex flex-col min-h-[140px] shadow-sm border border-orange-50/50">
                   <span className="text-[15px] font-black text-gray-900 mb-2">便签</span>
                   <p className="text-[13px] font-bold text-gray-800 leading-relaxed">
                     这是一趟为期4天的深圳经典精华之旅，串联了世界之窗、平安金融中心...
                   </p>
                </div>
                <div className="bg-[#EAF3FF] rounded-2xl p-4 flex flex-col min-h-[140px] shadow-sm border border-blue-50/50">
                   <span className="text-[15px] font-black text-gray-900 mb-3">行李清单·2</span>
                   <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-[1.5px] border-dashed border-gray-400"></div>
                      <span className="text-[13px] font-bold text-gray-600">私人清单</span>
                   </div>
                </div>
              </div>
            </div>

            {/* Insurance */}
            <div>
              <div className="flex items-center gap-1.5 mb-3 text-gray-500">
                <ShieldCheck className="w-5 h-5" strokeWidth={2.5} />
                <span className="text-[14px] font-bold">旅游保险推荐</span>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-[60px] z-0 opacity-60"></div>
                
                <div className="relative z-10 flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-[16px] font-black text-gray-900 flex items-center gap-1.5">
                      境内旅行险·尊享版
                      <span className="bg-blue-100 text-[#33A1FF] text-[10px] px-1.5 py-0.5 rounded font-bold">热销</span>
                    </h4>
                    <p className="text-[12px] font-medium text-gray-500 mt-1">由 中国平安 提供承保服务</p>
                  </div>
                </div>

                <div className="relative z-10 bg-[#F8F9FB] rounded-xl p-3 mb-4 space-y-2.5">
                  <div className="flex justify-between items-center text-[13px]">
                    <span className="text-gray-600 font-bold flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#33A1FF]"></div>
                      意外身故及伤残
                    </span>
                    <span className="text-gray-900 font-black">50万</span>
                  </div>
                  <div className="flex justify-between items-center text-[13px]">
                    <span className="text-gray-600 font-bold flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#33A1FF]"></div>
                      意外医疗补偿
                    </span>
                    <span className="text-gray-900 font-black">5万</span>
                  </div>
                  <div className="flex justify-between items-center text-[13px]">
                    <span className="text-gray-600 font-bold flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#33A1FF]"></div>
                      突发急性病身故
                    </span>
                    <span className="text-gray-900 font-black">10万</span>
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between mt-2">
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-[12px] font-bold text-red-500">¥</span>
                    <span className="text-[22px] font-black text-red-500 leading-none">45</span>
                    <span className="text-[12px] font-bold text-gray-400 ml-1">/人起</span>
                  </div>
                  <button className="bg-[#33A1FF] text-white px-5 py-2 rounded-full text-[13px] font-bold shadow-sm active:scale-95 transition-transform">
                    立即投保
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === '04.07 周一' && (
          <div className="pt-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[18px] font-black text-gray-900 tracking-tight">04.07 周一 抵达深圳，感受特区魅力</h2>
              <ChevronUp className="w-5 h-5 text-gray-400" strokeWidth={2.5} />
            </div>

            {/* Places List */}
            <div className="space-y-0 relative">
              {/* Place 1 */}
              <div className="flex gap-4">
                <div className="w-[60px] h-[60px] rounded-xl overflow-hidden shrink-0 mt-1 border border-gray-100">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1576485290814-1c72ea41b19d?w=200&q=80" alt="place" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 pb-4 border-b border-transparent">
                  <span className="text-[10px] font-black text-[#52C41A] mb-1 block">景点</span>
                  <h3 className="text-[16px] font-black text-gray-900 mb-2">1.世界之窗</h3>
                  <div className="bg-[#F8F9FB] rounded-xl p-3 relative">
                     <p className="text-[13px] text-gray-600 leading-relaxed font-medium pr-6 whitespace-pre-wrap">
                       {placeEdits['sz-place-1']?.content || '中国著名的微缩景区，一天之内即可“周游世界”。建议游玩4-5小时，晚上可观看精彩的灯光秀。'}
                     </p>
                     <Edit2 
                       className="w-4 h-4 text-gray-400 absolute right-3 top-3 cursor-pointer hover:text-gray-600" 
                       onClick={() => handleEditClick(
                         'sz-place-1', 
                         '世界之窗', 
                         '中国著名的微缩景区，一天之内即可“周游世界”。建议游玩4-5小时，晚上可观看精彩的灯光秀。', 
                         ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&q=80']
                       )}
                     />
                     <div className="flex flex-wrap gap-2 mt-3">
                       {(placeEdits['sz-place-1']?.images || ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&q=80']).map((img, idx) => (
                         <div key={idx} className="w-12 h-12 rounded-lg overflow-hidden border border-gray-200">
                           <ImageWithFallback src={img} alt={`sub-${idx}`} className="w-full h-full object-cover" />
                         </div>
                       ))}
                     </div>
                  </div>
                </div>
              </div>
              <div className="pl-[76px] pb-4 flex items-center text-[12px] font-bold text-gray-400">
                <Car className="w-4 h-4 mr-1.5 opacity-70" /> 12.0公里·25分钟 <ChevronLeft className="w-3 h-3 rotate-180 ml-1 opacity-70" />
              </div>

              {/* Place 2 */}
              <div className="flex gap-4">
                <div className="w-[60px] h-[60px] rounded-xl overflow-hidden shrink-0 mt-1 border border-gray-100">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1543306915-d419b4fcafc0?w=200&q=80" alt="place" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 pb-4 border-b border-transparent">
                  <span className="text-[10px] font-black text-[#52C41A] mb-1 block">景点</span>
                  <h3 className="text-[16px] font-black text-gray-900 mb-2">2.平安金融中心云际观光层</h3>
                  <div className="bg-[#F8F9FB] rounded-xl p-3 relative">
                     <p className="text-[13px] text-gray-600 leading-relaxed font-medium pr-6 whitespace-pre-wrap">
                       {placeEdits['sz-place-2']?.content || '深圳第一高楼，592米高空俯瞰深圳全景，天气好时可远眺香港。建议游玩1-2小时，傍晚看日落最佳。'}
                     </p>
                     <Edit2 
                       className="w-4 h-4 text-gray-400 absolute right-3 top-3 cursor-pointer hover:text-gray-600" 
                       onClick={() => handleEditClick(
                         'sz-place-2', 
                         '平安金融中心云际观光层', 
                         '深圳第一高楼，592米高空俯瞰深圳全景，天气好时可远眺香港。建议游玩1-2小时，傍晚看日落最佳。'
                       )}
                     />
                     {(placeEdits['sz-place-2']?.images?.length ?? 0) > 0 && (
                       <div className="flex flex-wrap gap-2 mt-3">
                         {placeEdits['sz-place-2']!.images.map((img, idx) => (
                           <div key={idx} className="w-12 h-12 rounded-lg overflow-hidden border border-gray-200">
                             <ImageWithFallback src={img} alt={`sub-${idx}`} className="w-full h-full object-cover" />
                           </div>
                         ))}
                       </div>
                     )}
                  </div>
                </div>
              </div>
              <div className="pl-[76px] pb-4 flex items-center text-[12px] font-bold text-gray-400">
                <Car className="w-4 h-4 mr-1.5 opacity-70" /> 3.5公里·10分钟 <ChevronLeft className="w-3 h-3 rotate-180 ml-1 opacity-70" />
              </div>

              {/* Place 3 */}
              <div className="flex gap-4">
                <div className="w-[60px] h-[60px] rounded-xl overflow-hidden shrink-0 mt-1 border border-gray-100">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&q=80" alt="place" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 pb-4">
                  <span className="text-[10px] font-black text-[#FA8C16] mb-1 block">吃喝</span>
                  <h3 className="text-[16px] font-black text-gray-900 mb-2">3.蘩楼(福田星河COCO Park店)</h3>
                  <div className="bg-[#F8F9FB] rounded-xl p-3 relative">
                     <p className="text-[13px] text-gray-600 leading-relaxed font-medium pr-6 whitespace-pre-wrap">
                       {placeEdits['sz-place-3']?.content || '晚餐品尝正宗广式早茶点心，推荐虾饺皇、红米肠，全天候供应，体验地道老广味道。人均约90元。'}
                     </p>
                     <Edit2 
                       className="w-4 h-4 text-gray-400 absolute right-3 top-3 cursor-pointer hover:text-gray-600" 
                       onClick={() => handleEditClick(
                         'sz-place-3', 
                         '蘩楼(福田星河COCO Park店)', 
                         '晚餐品尝正宗广式早茶点心，推荐虾饺皇、红米肠，全天候供应，体验地道老广味道。人均约90元。'
                       )}
                     />
                     {(placeEdits['sz-place-3']?.images?.length ?? 0) > 0 && (
                       <div className="flex flex-wrap gap-2 mt-3">
                         {placeEdits['sz-place-3']!.images.map((img, idx) => (
                           <div key={idx} className="w-12 h-12 rounded-lg overflow-hidden border border-gray-200">
                             <ImageWithFallback src={img} alt={`sub-${idx}`} className="w-full h-full object-cover" />
                           </div>
                         ))}
                       </div>
                     )}
                  </div>
                </div>
              </div>
            </div>

            {/* Play Tickets */}
            <div className="mt-8">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1.5 text-gray-700">
                  <Ticket className="w-5 h-5 text-gray-900" strokeWidth={2.5} />
                  <span className="text-[15px] font-black text-gray-900 tracking-tight">游玩门票</span>
                </div>
              </div>
              <div className="space-y-3">
                {/* Ticket 1: 世界之窗 */}
                <div className="bg-[#FAFBFD] rounded-2xl p-3 flex gap-3 border border-gray-50/80">
                  <div className="w-[100px] h-[100px] bg-gray-300 rounded-xl overflow-hidden shrink-0 shadow-sm relative">
                     <ImageWithFallback src="https://images.unsplash.com/photo-1576485290814-1c72ea41b19d?w=200&q=80" alt="ticket" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div>
                      <h4 className="text-[15px] font-black text-gray-900 leading-tight mb-1">世界之窗 | (全天票)</h4>
                      <div className="flex gap-1 mb-1.5 flex-wrap">
                        <span className="bg-blue-50 text-[#33A1FF] text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-100/60">主题乐园</span>
                        <span className="bg-blue-50 text-[#33A1FF] text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-100/60">微缩景观</span>
                        <span className="bg-blue-50 text-[#33A1FF] text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-100/60">打卡地标</span>
                      </div>
                      <p className="text-[11px] text-gray-500 font-bold mb-1">04月07日可定 有条件退，无需换票</p>
                    </div>
                    <div className="flex justify-between items-end">
                      <div className="flex items-baseline gap-1">
                        <span className="text-[12px] text-gray-400 line-through font-bold relative top-[1px]">¥220</span>
                        <span className="text-[14px] text-red-500 font-bold">¥</span>
                        <span className="text-[20px] text-red-500 font-black leading-none">210</span>
                      </div>
                      <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-[13px] font-bold px-4 py-1.5 rounded-full shadow-sm active:scale-95 transition-transform">
                        抢购
                      </button>
                    </div>
                  </div>
                </div>

                {/* Ticket 2: 平安金融中心云际观光层 */}
                <div className="bg-[#FAFBFD] rounded-2xl p-3 flex gap-3 border border-gray-50/80">
                  <div className="w-[100px] h-[100px] bg-gray-300 rounded-xl overflow-hidden shrink-0 shadow-sm relative">
                     <ImageWithFallback src="https://images.unsplash.com/photo-1543306915-d419b4fcafc0?w=200&q=80" alt="ticket" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div>
                      <h4 className="text-[15px] font-black text-gray-900 leading-tight mb-1">平安金融中心云际观光层 | (成人票)</h4>
                      <div className="flex gap-1 mb-1.5 flex-wrap">
                        <span className="bg-blue-50 text-[#33A1FF] text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-100/60">高空观景</span>
                        <span className="bg-blue-50 text-[#33A1FF] text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-100/60">城市夜景</span>
                        <span className="bg-blue-50 text-[#33A1FF] text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-100/60">网红打卡</span>
                      </div>
                      <p className="text-[11px] text-gray-500 font-bold mb-1">04月08日可定 有条件退，无需换票</p>
                    </div>
                    <div className="flex justify-between items-end">
                      <div className="flex items-baseline gap-1">
                        <span className="text-[12px] text-gray-400 line-through font-bold relative top-[1px]">¥200</span>
                        <span className="text-[14px] text-red-500 font-bold">¥</span>
                        <span className="text-[20px] text-red-500 font-black leading-none">180</span>
                      </div>
                      <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-[13px] font-bold px-4 py-1.5 rounded-full shadow-sm active:scale-95 transition-transform">
                        抢购
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Nearby Hotels */}
            <div className="mt-8">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1.5 text-gray-700">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                    <path d="M9 22v-4h6v4"></path>
                    <path d="M8 6h.01"></path>
                    <path d="M16 6h.01"></path>
                    <path d="M12 6h.01"></path>
                    <path d="M12 10h.01"></path>
                    <path d="M12 14h.01"></path>
                    <path d="M16 10h.01"></path>
                    <path d="M16 14h.01"></path>
                    <path d="M8 10h.01"></path>
                    <path d="M8 14h.01"></path>
                  </svg>
                  <span className="text-[15px] font-black text-gray-900 tracking-tight">附近酒店</span>
                </div>
                <ChevronUp className="w-5 h-5 text-gray-900" strokeWidth={2.5} />
              </div>

              <div className="space-y-3">
                {/* Hotel 1 */}
                <div className="bg-[#FAFBFD] rounded-2xl p-3 flex gap-3 border border-gray-50/80">
                  <div className="w-[100px] h-[120px] bg-gray-300 rounded-xl flex items-center justify-center text-gray-500 text-[12px] font-bold shrink-0 shadow-sm overflow-hidden relative">
                     <ImageWithFallback src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&q=80" alt="hotel" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div>
                      <h4 className="text-[15px] font-black text-gray-900 leading-tight mb-1">深圳大中华希尔顿酒店</h4>
                      <div className="flex gap-1 mb-2 flex-wrap">
                        <span className="bg-white text-gray-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-200/60">5星级</span>
                        <span className="bg-white text-gray-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-200/60">近地铁</span>
                        <span className="bg-white text-gray-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-200/60">市中心</span>
                      </div>
                      <p className="text-[12px] font-bold text-gray-500 mb-1">距离 平安金融中心 1.2公里</p>
                      <p className="text-[11px] font-bold text-gray-400">04-07 至 04-10</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-baseline gap-1">
                        <span className="text-[12px] text-gray-400 line-through font-bold relative top-[1px]">¥1500</span>
                        <span className="text-[14px] text-red-500 font-bold">¥</span>
                        <span className="text-[20px] text-red-500 font-black leading-none">1150</span>
                      </div>
                      <span className="bg-red-50 text-red-500 text-[9px] font-black px-1.5 py-0.5 rounded mt-1">可再返现 20</span>
                    </div>
                  </div>
                </div>

                {/* Hotel 2 */}
                <div className="bg-[#FAFBFD] rounded-2xl p-3 flex gap-3 border border-gray-50/80">
                  <div className="w-[100px] h-[120px] bg-gray-300 rounded-xl flex items-center justify-center text-gray-500 text-[12px] font-bold shrink-0 shadow-sm overflow-hidden relative">
                    <ImageWithFallback src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="hotel" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div>
                      <h4 className="text-[15px] font-black text-gray-900 leading-tight mb-1">深圳柏悦酒店</h4>
                      <div className="flex gap-1 mb-2 flex-wrap">
                        <span className="bg-white text-gray-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-200/60">5星级</span>
                        <span className="bg-white text-gray-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-200/60">近地铁</span>
                        <span className="bg-white text-gray-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-200/60">高空景观</span>
                      </div>
                      <p className="text-[12px] font-bold text-gray-500 mb-1">距离 平安金融中心 0.3公里</p>
                      <p className="text-[11px] font-bold text-gray-400">04-07 至 04-10</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-baseline gap-1">
                        <span className="text-[12px] text-gray-400 line-through font-bold relative top-[1px]">¥2800</span>
                        <span className="text-[14px] text-red-500 font-bold">¥</span>
                        <span className="text-[20px] text-red-500 font-black leading-none">2100</span>
                      </div>
                      <span className="bg-red-50 text-red-500 text-[9px] font-black px-1.5 py-0.5 rounded mt-1">可再返现 35</span>
                    </div>
                  </div>
                </div>

                {/* Hotel 3 */}
                <div className="bg-[#FAFBFD] rounded-2xl p-3 flex gap-3 border border-gray-50/80">
                  <div className="w-[100px] h-[120px] bg-gray-300 rounded-xl flex items-center justify-center text-gray-500 text-[12px] font-bold shrink-0 shadow-sm overflow-hidden relative">
                    <ImageWithFallback src="https://picsum.photos/seed/hotel2/200/200" alt="hotel" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div>
                      <h4 className="text-[15px] font-black text-gray-900 leading-tight mb-1">深圳星河丽思卡尔顿酒店</h4>
                      <div className="flex gap-1 mb-2 flex-wrap">
                        <span className="bg-white text-gray-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-200/60">5星级</span>
                        <span className="bg-white text-gray-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-200/60">近地铁</span>
                        <span className="bg-white text-gray-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-gray-200/60">购物便利</span>
                      </div>
                      <p className="text-[12px] font-bold text-gray-500 mb-1">距离 世界之窗 8.5公里</p>
                      <p className="text-[11px] font-bold text-gray-400">04-07 至 04-10</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-baseline gap-1">
                        <span className="text-[12px] text-gray-400 line-through font-bold relative top-[1px]">¥1800</span>
                        <span className="text-[14px] text-red-500 font-bold">¥</span>
                        <span className="text-[20px] text-red-500 font-black leading-none">1350</span>
                      </div>
                      <span className="bg-red-50 text-red-500 text-[9px] font-black px-1.5 py-0.5 rounded mt-1">可再返现 25</span>
                    </div>
                  </div>
                </div>

                <div className="w-full text-center py-4">
                  <span className="text-[13px] font-bold text-gray-600">查看 更多附近酒店</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty states for other days */}
        {['05.02 周六', '05.03 周日', '05.04 周一'].includes(activeTab) && (
          <div className="flex flex-col items-center justify-center pt-20 pb-10 opacity-60">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <ClipboardList className="w-8 h-8 text-gray-400" />
            </div>
            <span className="text-[15px] font-bold text-gray-500">当天暂未安排行程</span>
          </div>
        )}
      </div>
      </motion.div>

      {/* Floating Action Bar */}
      <ItineraryActionControls itineraryTitle="深圳3日吃喝玩乐" />
      <ShareSheet isOpen={showShareSheet} onClose={() => setShowShareSheet(false)} itineraryTitle="深圳市经典必玩4天行程" />
      <InviteSheet isOpen={showInviteSheet} onClose={() => setShowInviteSheet(false)} />
      <PlaceEditSheet 
        isOpen={editSheetState.isOpen} 
        onClose={() => setEditSheetState(prev => ({ ...prev, isOpen: false }))} 
        placeName={editSheetState.placeName}
        initialContent={editSheetState.content}
        initialImages={editSheetState.images}
        onSave={handleSaveEdits}
      />
    </div>
  );
}