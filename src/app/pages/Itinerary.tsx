import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { MessageCircle, List, CloudRain, Map, MapPin as MapPinIcon, ListOrdered, Calendar, Navigation, Clock, Trash2 } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';

const ORDERS = [
  // --- 酒店 (Hotel) ---
  {
    id: 1,
    category: '酒店',
    type: '酒店',
    status: '未支付',
    title: '深圳湾万丽酒店',
    location: '深圳/南山区/科技园',
    date: '2025-11-20 至 2025-11-21 1晚1间',
    price: '1850.00',
    btnText: '去支付',
    icon: '🛏️',
    path: ''
  },
  {
    id: 2,
    category: '酒店',
    type: '酒店',
    status: '未入住',
    title: '半藏门特例酒店 Hotel Monterey Hanzomon',
    location: '日本/赤坂/六本木/麻布',
    date: '2025-10-05 至 2025-10-06 1晚1间',
    price: '1330.00',
    btnText: '查看凭证',
    icon: '🛏️',
    path: ''
  },
  {
    id: 3,
    category: '酒店',
    type: '酒店',
    status: '退款售后',
    title: '广州瑰丽酒店',
    location: '广州/天河区/珠江新城',
    date: '2025-09-10 至 2025-09-12 2晚1间',
    price: '3200.00',
    btnText: '查看进度',
    icon: '🛏️',
    path: ''
  },
  {
    id: 4,
    category: '酒店',
    type: '酒店',
    status: '已完成',
    title: '京都馨乐庭乌丸五条客栈',
    location: '日本/京都/下京区',
    date: '2025-08-01 至 2025-08-03 2晚1间',
    price: '2100.00',
    btnText: '再次预订',
    icon: '🛏️',
    path: ''
  },
  {
    id: 12,
    category: '酒店',
    type: '酒店',
    status: '已退款',
    title: '大阪万豪都酒店',
    location: '日本/大阪/天王寺',
    date: '2025-07-10 至 2025-07-12 2晚1间',
    price: '2800.00',
    btnText: '再次预订',
    icon: '🛏️',
    path: ''
  },

  // --- 机票 (Flight) ---
  {
    id: 5,
    category: '机票',
    type: '机票',
    status: '未支付',
    title: '中国南方航空 CZ3081 | 经济舱',
    departure: '深圳宝安 T3',
    arrival: '东京羽田 T1',
    departureTime: '09:30',
    arrivalTime: '14:30',
    date: '2025-12-05',
    price: '2850.00',
    btnText: '去支付',
    icon: '✈️',
    path: ''
  },
  {
    id: 6,
    category: '机票',
    type: '机票',
    status: '已完成',
    title: '深圳航空 ZH9009 | 经济舱',
    departure: '深圳宝安 T3',
    arrival: '北京首都 T2',
    departureTime: '08:00',
    arrivalTime: '11:15',
    date: '2025-06-15',
    price: '1200.00',
    btnText: '再次预订',
    icon: '✈️',
    path: ''
  },
  {
    id: 7,
    category: '机票',
    type: '机票',
    status: '退款售后',
    title: '全日空 NH848 | 经济舱',
    departure: '广州白云 T2',
    arrival: '东京成田 T1',
    departureTime: '14:15',
    arrivalTime: '19:15',
    date: '2025-11-10',
    price: '3500.00',
    btnText: '查看进度',
    icon: '✈️',
    path: ''
  },
  {
    id: 13,
    category: '机票',
    type: '机票',
    status: '已退款',
    title: '中国东方航空 MU511 | 经济舱',
    departure: '上海浦东 T1',
    arrival: '福冈国际 T1',
    departureTime: '10:00',
    arrivalTime: '13:20',
    date: '2025-09-20',
    price: '2100.00',
    btnText: '再次预订',
    icon: '✈️',
    path: ''
  },

  // --- 门票 (Ticket) ---
  {
    id: 8,
    category: '门票',
    type: '门票',
    status: '未支付',
    title: '香港迪士尼乐园 - 一日门票',
    location: '香港迪士尼度假区',
    date: '2025-12-20',
    price: '580.00',
    btnText: '去支付',
    icon: '🎫',
    path: ''
  },
  {
    id: 9,
    category: '门票',
    type: '门票',
    status: '未验票',
    title: '深圳欢乐谷全天票 - 成人票',
    location: '深圳欢乐谷 (南山区)',
    date: '2025-12-01',
    price: '220.00',
    btnText: '查看二维码',
    icon: '🎫',
    path: ''
  },
  {
    id: 10,
    category: '门票',
    type: '门票',
    status: '已完成',
    title: '北京故宫博物院 - 上午场',
    location: '北京市东城区景山前街4号',
    date: '2025-05-01',
    price: '60.00',
    btnText: '再次预订',
    icon: '🎫',
    path: ''
  },
  {
    id: 11,
    category: '门票',
    type: '门票',
    status: '退款售后',
    title: '广州长隆野生动物世界',
    location: '广州长隆旅游度假区',
    date: '2025-11-05',
    price: '300.00',
    btnText: '查看进度',
    icon: '🎫',
    path: ''
  },
  {
    id: 14,
    category: '门票',
    type: '门票',
    status: '已退款',
    title: '珠海长隆水上乐园 - 成人票',
    location: '珠海长隆旅游度假区',
    date: '2025-07-20',
    price: '180.00',
    btnText: '再次预订',
    icon: '🎫',
    path: ''
  },
  {
    id: 15,
    category: '酒店',
    type: '酒店',
    status: '已取消',
    title: '上海外滩华尔道夫酒店',
    location: '上海/黄浦区/外滩',
    date: '2025-12-10 至 2025-12-11 1晚1间',
    price: '2500.00',
    btnText: '重新预订',
    icon: '🛏️',
    path: ''
  },
  {
    id: 16,
    category: '机票',
    type: '机票',
    status: '待出行',
    title: '中国国际航空 CA183 | 经济舱',
    departure: '北京首都 T2',
    arrival: '上海浦东 T1',
    departureTime: '14:00',
    arrivalTime: '16:30',
    date: '2025-12-20',
    price: '1500.00',
    btnText: '查看行程',
    icon: '✈️',
    path: ''
  },
  {
    id: 17,
    category: '机票',
    type: '机票',
    status: '已取消',
    title: '海南航空 HU7801 | 经济舱',
    departure: '深圳宝安 T3',
    arrival: '成都双流 T2',
    departureTime: '10:30',
    arrivalTime: '13:15',
    date: '2025-11-25',
    price: '1200.00',
    btnText: '重新预订',
    icon: '✈️',
    path: ''
  },
  {
    id: 18,
    category: '门票',
    type: '门票',
    status: '已取消',
    title: '上海迪士尼乐园 - 一日门票',
    location: '上海迪士尼度假区',
    date: '2025-12-15',
    price: '599.00',
    btnText: '重新预订',
    icon: '🎫',
    path: ''
  }
];

const SwipeableCard = ({ 
  children, 
  onDelete, 
  onClick 
}: { 
  children: React.ReactNode, 
  onDelete: () => void,
  onClick: () => void 
}) => {
  const controls = useAnimation();
  const [isOpen, setIsOpen] = useState(false);
  const threshold = -60; // drag threshold to trigger delete
  const actionWidth = 80;

  return (
    <div className="relative mb-4 rounded-[16px] overflow-hidden bg-transparent">
      {/* Background delete button */}
      <div 
        className="absolute inset-y-0 right-0 flex items-center justify-center text-gray-800 cursor-pointer"
        style={{ width: actionWidth }}
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
      >
        <Trash2 size={24} strokeWidth={1.5} />
      </div>

      {/* Draggable Card */}
      <motion.div
        drag="x"
        dragConstraints={{ left: -actionWidth, right: 0 }}
        dragElastic={0.1}
        onDragEnd={(e, { offset, velocity }) => {
          const swipe = offset.x;

          if (swipe < threshold || velocity.x < -20) {
            // Keep it open
            controls.start({ x: -actionWidth });
            setIsOpen(true);
          } else {
            // Snap back
            controls.start({ x: 0 });
            setIsOpen(false);
          }
        }}
        animate={controls}
        onClick={(e) => {
          // Only trigger click if not open
          if (!isOpen) {
             onClick();
          } else {
             // If open, tapping the card content snaps it back
             controls.start({ x: 0 });
             setIsOpen(false);
          }
        }}
        className="relative z-10 w-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default function Itinerary() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('itinerary');
  const [activeOrderCategory, setActiveOrderCategory] = useState('全部');
  const [hasAddedItinerary, setHasAddedItinerary] = useState(false);
  const [aiItineraries, setAiItineraries] = useState<any[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [itineraryToDelete, setItineraryToDelete] = useState<{ id: string | number; type: 'ai' | 'added' | 'mock' } | null>(null);
  const [mockItinerariesVisible, setMockItinerariesVisible] = useState({
    chongqing: true,
    shanxi: true
  });

  React.useEffect(() => {
    if (localStorage.getItem('addedTravelogueItinerary')) {
      setHasAddedItinerary(true);
    }
    const aiStr = localStorage.getItem('ai_generated_itineraries');
    if (aiStr) {
      try {
        const parsed = JSON.parse(aiStr);
        if (Array.isArray(parsed)) {
          setAiItineraries(parsed);
        }
      } catch (e) {}
    }
  }, []);

  // Calculate countdown text based on departure date
  const getCountdownText = (departureDateStr: string) => {
    if (!departureDateStr) return '-';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(departureDateStr);
    target.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((target.getTime() - today.getTime()) / (1000 * 3600 * 24));
    
    if (isNaN(diffDays)) return '-';
    
    if (diffDays <= 7 && diffDays >= 0) {
      return `倒计时 ${diffDays}天`;
    } else if (diffDays > 7) {
      return `距出发 ${diffDays}天`;
    }
    return `距出发 ${diffDays}天`;
  };

  const confirmDelete = () => {
    if (!itineraryToDelete) return;

    if (itineraryToDelete.type === 'ai') {
      const newAiItineraries = aiItineraries.filter(item => item.id !== itineraryToDelete.id);
      setAiItineraries(newAiItineraries);
      localStorage.setItem('ai_generated_itineraries', JSON.stringify(newAiItineraries));
    } else if (itineraryToDelete.type === 'added') {
      setHasAddedItinerary(false);
      localStorage.removeItem('addedTravelogueItinerary');
    } else if (itineraryToDelete.type === 'mock') {
      setMockItinerariesVisible(prev => ({ ...prev, [itineraryToDelete.id]: false }));
    }

    setShowDeleteConfirm(false);
    setItineraryToDelete(null);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
    setItineraryToDelete(null);
  };

  const getCountdownTextFromMMDD = (datesStr: string) => {
    if (!datesStr) return '-';
    const startDateStr = datesStr.includes('-') ? datesStr.split('-')[0] : datesStr; // format like "05.01"
    const today = new Date();
    const currentYear = today.getFullYear();
    const targetDate = new Date(`${currentYear}-${startDateStr.replace('.', '-')}`);
    
    if (targetDate.getTime() < today.getTime()) {
      targetDate.setFullYear(currentYear + 1);
    }
    
    today.setHours(0, 0, 0, 0);
    targetDate.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((targetDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
    
    if (isNaN(diffDays)) return '-';
    
    if (diffDays <= 7 && diffDays >= 0) {
      return `倒计时 ${diffDays}天`;
    }
    return `距出发 ${diffDays}天`;
  };

  // Mock data for the unstarted itinerary
  const unstartedItinerary = {
    title: '在北纬 69° 一隅，感受北极圈的浪漫',
    // Set a date 6 days from now to test "倒计时" logic, or use a far future date for "距出发"
    // We'll dynamically generate a date 6 days from today for demonstration
    departureDate: new Date(new Date().setDate(new Date().getDate() + 6)).toISOString().split('T')[0],
    endDate: new Date(new Date().setDate(new Date().getDate() + 13)).toISOString().split('T')[0],
    duration: '8天7晚',
    departureDay: '周日出发', // Mock day
    memberCount: '仅自己'
  };

  const formatDateShort = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full bg-[#FCFCFD] overflow-y-auto no-scrollbar">
      {/* Header with Tabs */}
      <div className="bg-white/90 backdrop-blur-xl px-6 pt-12 pb-2 sticky top-0 z-20 border-b border-gray-100/50 flex flex-col justify-center shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
        <div className="flex items-end gap-8 justify-start pb-2">
          {[
            { id: 'itinerary', label: '我的行程' },
            { id: 'orders', label: '我的订单' }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex flex-col items-center group transition-transform active:scale-95"
              >
                <span
                  className={`transition-all duration-300 ease-out flex items-center gap-1 ${
                    isActive ? 'text-[22px] font-black text-gray-900 tracking-tight' : 'text-[17px] font-bold text-gray-400 mb-[3px] group-hover:text-gray-600'
                  }`}
                >
                  {tab.label}
                </span>
                
                {isActive && (
                  <motion.div
                    layoutId="itineraryTabIndicator"
                    className="absolute -bottom-2 w-5 h-[4px] bg-gradient-to-r from-teal-400 to-teal-500 rounded-full shadow-[0_2px_8px_rgba(20,184,166,0.4)]"
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* My Itinerary Tab Content */}
      {activeTab === 'itinerary' && (
        <div className="px-4 py-6 shrink-0 flex flex-col gap-4 pb-20">

        {/* Shenzhen Card (Prototype Style) */}
        <div 
          onClick={() => navigate('/shenzhen-itinerary', { state: { fromItineraryList: true } })}
          className="flex min-h-[150px] h-auto w-full rounded-[16px] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] cursor-pointer active:scale-[0.98] transition-transform relative border border-gray-100/50 mb-2 bg-white"
        >
          {/* Left Side */}
          <div className="flex-1 bg-[#F4F6FB] p-5 flex flex-col justify-between gap-2">
            <div>
              <h3 className="text-[17px] font-black text-gray-900 mb-1.5 tracking-tight line-clamp-2 break-words">深圳市经典必玩4天行程</h3>
              <div className="text-[13px] text-gray-600 mb-1">04.07 至 04.10</div>
              <div className="text-[13px] text-gray-500">14个地点</div>
            </div>
            
            <div className="flex items-center gap-2 mt-auto">
              <div className="flex -space-x-1.5">
                <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[7px] text-gray-400 z-30 font-medium overflow-hidden">
                  <ImageWithFallback src="https://picsum.photos/seed/u1/100/100" className="w-full h-full object-cover" />
                </div>
                <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[7px] text-gray-400 z-20 font-medium overflow-hidden">
                  <ImageWithFallback src="https://picsum.photos/seed/u2/100/100" className="w-full h-full object-cover" />
                </div>
                <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[7px] text-gray-400 z-10 font-medium overflow-hidden">
                  <ImageWithFallback src="https://picsum.photos/seed/u3/100/100" className="w-full h-full object-cover" />
                </div>
              </div>
              <span className="text-[12px] text-gray-600 font-medium ml-1">共3个成员</span>
            </div>
          </div>
          
          {/* Right Side */}
          <div className="w-[100px] bg-[#F8F9FB] relative flex flex-col items-end p-3 shrink-0">
            {/* Cutouts */}
            <div className="absolute top-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
            <div className="absolute bottom-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
            
            {/* Top Status */}
            <div className="flex flex-col w-full">
              <div className="flex items-center justify-end text-blue-500 gap-1 mb-1.5">
                <motion.div
                  animate={{ y: [0, -3, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Navigation size={12} className="text-blue-500 fill-blue-500" />
                </motion.div>
                <span className="text-[12px] font-extrabold">旅行中</span>
              </div>
              <div className="w-full border-t border-dashed border-blue-500/20 mb-2"></div>
            </div>
            
            {/* Details */}
            <div className="flex flex-col items-end gap-3 mt-auto w-full">
              <div className="text-right">
                <div className="text-[9px] text-gray-400 mb-0.5 font-medium">时长</div>
                <div className="text-[13px] text-gray-800 font-black leading-none">4天3晚</div>
              </div>
              <div className="text-right">
                <div className="text-[9px] text-gray-400 mb-0.5 font-medium">出发</div>
                <div className="text-[13px] text-gray-800 font-black leading-none">周一出发</div>
              </div>
            </div>
          </div>
        </div>

        {/* Shanxi Card */}
        {mockItinerariesVisible.shanxi && (
          <SwipeableCard
            onDelete={() => {
              setItineraryToDelete({ id: 'shanxi', type: 'mock' });
              setShowDeleteConfirm(true);
            }}
            onClick={() => navigate('/shanxi-itinerary', { state: { fromItineraryList: true } })}
          >
            <div className="flex min-h-[150px] h-auto w-full rounded-[16px] overflow-hidden cursor-pointer active:scale-[0.98] transition-transform relative bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100/50">
              <div className="flex-1 bg-[#F4F6FB] p-5 flex flex-col justify-between gap-2">
                <div>
                  <h3 className="text-[17px] font-black text-gray-900 mb-1.5 tracking-tight line-clamp-2 break-words">探秘古建山西，穿越千年之旅</h3>
                  <div className="text-[13px] text-gray-600 mb-1">05.01 至 05.05</div>
                  <div className="text-[13px] text-gray-500">14个地点</div>
                </div>
                <div className="flex items-center gap-2 mt-auto">
                  <div className="flex -space-x-1.5">
                    <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[7px] text-gray-400 z-30 font-medium overflow-hidden">
                      <ImageWithFallback src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[12px] text-gray-600 font-medium ml-1">仅自己</span>
                </div>
              </div>
              <div className="w-[100px] bg-[#F8F9FB] relative flex flex-col items-end p-3 shrink-0">
                <div className="absolute top-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
                <div className="absolute bottom-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
                
                <div className="flex flex-col w-full">
                  <div className="flex items-center justify-end text-gray-400 gap-1 mb-1.5">
                    <Calendar size={12} className="text-gray-400" />
                    <span className="text-[12px] font-extrabold">未开始</span>
                  </div>
                  <div className="text-[11px] text-gray-400 font-medium text-right w-full tracking-tight mb-3">
                    {getCountdownTextFromMMDD('05.01')}
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-3 mt-auto w-full">
                  <div className="text-right">
                    <div className="text-[9px] text-gray-400 mb-0.5 font-medium">时长</div>
                    <div className="text-[13px] text-gray-800 font-black leading-none">5天</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[9px] text-gray-400 mb-0.5 font-medium">出发</div>
                    <div className="text-[13px] text-gray-800 font-black leading-none">-</div>
                  </div>
                </div>
                
                <div className="absolute left-[-1px] top-4 bottom-4 w-[2px] bg-[repeating-linear-gradient(to_bottom,transparent,transparent_4px,#E5E7EB_4px,#E5E7EB_8px)]"></div>
              </div>
            </div>
          </SwipeableCard>
        )}

        {/* Newly Added Itinerary Card */}
        {hasAddedItinerary && (
          <SwipeableCard
            onDelete={() => {
              setItineraryToDelete({ id: 'added', type: 'added' });
              setShowDeleteConfirm(true);
            }}
            onClick={() => navigate('/shenzhen-itinerary', { state: { fromItineraryList: true } })}
          >
            <div className="flex min-h-[150px] h-auto w-full rounded-[16px] overflow-hidden cursor-pointer active:scale-[0.98] transition-transform relative bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100/50">
              <div className="flex-1 bg-[#F4F6FB] p-5 flex flex-col justify-between gap-2">
                <div>
                  <h3 className="text-[17px] font-black text-gray-900 mb-1.5 tracking-tight line-clamp-2 break-words">{unstartedItinerary.title}</h3>
                  <div className="text-[13px] text-gray-600 mb-1">{formatDateShort(unstartedItinerary.departureDate)} 至 {formatDateShort(unstartedItinerary.endDate)}</div>
                  <div className="text-[13px] text-gray-500">8天 · 24个地点</div>
                </div>
                <div className="flex items-center gap-2 mt-auto">
                  <div className="flex -space-x-1.5">
                    <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[7px] text-gray-400 z-30 font-medium overflow-hidden">
                      <ImageWithFallback src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[12px] text-gray-600 font-medium ml-1">{unstartedItinerary.memberCount}</span>
                </div>
              </div>
              <div className="w-[100px] bg-[#F8F9FB] relative flex flex-col items-end p-3 shrink-0">
                <div className="absolute top-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
                <div className="absolute bottom-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
                
                <div className="flex flex-col w-full">
                  <div className="flex items-center justify-end text-gray-400 gap-1 mb-1.5">
                    <Calendar size={12} className="text-gray-400" />
                    <span className="text-[12px] font-extrabold">未开始</span>
                  </div>
                  <div className="text-[11px] text-gray-400 font-medium text-right w-full tracking-tight mb-3">
                    {getCountdownText(unstartedItinerary.departureDate)}
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-3 mt-auto w-full">
                  <div className="text-right">
                    <div className="text-[9px] text-gray-400 mb-0.5 font-medium">时长</div>
                    <div className="text-[13px] text-gray-800 font-black leading-none">{unstartedItinerary.duration || '-'}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[9px] text-gray-400 mb-0.5 font-medium">出发</div>
                    <div className="text-[13px] text-gray-800 font-black leading-none">{unstartedItinerary.departureDay || '-'}</div>
                  </div>
                </div>
                
                <div className="absolute left-[-1px] top-4 bottom-4 w-[2px] bg-[repeating-linear-gradient(to_bottom,transparent,transparent_4px,#E5E7EB_4px,#E5E7EB_8px)]"></div>
              </div>
            </div>
          </SwipeableCard>
        )}

        {/* AI Generated Itineraries */}
        {aiItineraries.map((itinerary: any, index: number) => {
          const path = itinerary.path?.includes('shanxi') ? '/shanxi-itinerary' : '/shenzhen-itinerary';
          return (
            <SwipeableCard
              key={`ai-itinerary-${itinerary.id || index}`}
              onDelete={() => {
                setItineraryToDelete({ id: itinerary.id, type: 'ai' });
                setShowDeleteConfirm(true);
              }}
              onClick={() => navigate(path)}
            >
              <div className="flex min-h-[150px] h-auto w-full rounded-[16px] overflow-hidden cursor-pointer active:scale-[0.98] transition-transform relative bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100/50">
                <div className="flex-1 bg-[#F4F6FB] p-5 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="text-[17px] font-black text-gray-900 mb-1.5 tracking-tight line-clamp-2 break-words">
                      {itinerary.title}
                    </h3>
                    <div className="text-[13px] text-gray-600 mb-1">{itinerary.date}</div>
                    <div className="text-[13px] text-gray-500">12个地点</div>
                  </div>
                  <div className="flex items-center gap-2 mt-auto">
                    <div className="flex -space-x-1.5">
                      <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[7px] text-gray-400 z-30 font-medium overflow-hidden">
                        <ImageWithFallback src="https://api.dicebear.com/7.x/avataaars/svg?seed=travel" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <span className="text-[12px] text-gray-600 font-medium ml-1">{itinerary.members || '仅自己'}</span>
                  </div>
                </div>
                
                <div className="w-[100px] bg-[#F8F9FB] relative flex flex-col items-end p-3 shrink-0">
                  <div className="absolute top-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
                  <div className="absolute bottom-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
                  
                  <div className="flex flex-col w-full">
                    <div className="flex items-center justify-end text-gray-400 gap-1 mb-1.5">
                      <Calendar size={12} className="text-gray-400" />
                      <span className="text-[12px] font-extrabold">未开始</span>
                    </div>
                    <div className="text-[11px] text-gray-400 font-medium text-right w-full tracking-tight mb-3">
                      {getCountdownTextFromMMDD(itinerary.originalDates || '05.01-05.05')}
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-3 mt-auto w-full">
                    <div className="text-right">
                      <div className="text-[9px] text-gray-400 mb-0.5 font-medium">时长</div>
                      <div className="text-[13px] text-gray-800 font-black leading-none">{itinerary.duration || '5天'}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] text-gray-400 mb-0.5 font-medium">出发</div>
                      <div className="text-[13px] text-gray-800 font-black leading-none">-</div>
                    </div>
                  </div>
                  
                  <div className="absolute left-[-1px] top-4 bottom-4 w-[2px] bg-[repeating-linear-gradient(to_bottom,transparent,transparent_4px,#E5E7EB_4px,#E5E7EB_8px)]"></div>
                </div>
              </div>
            </SwipeableCard>
          );
        })}

        {/* Chongqing Card (Completed) */}
        {mockItinerariesVisible.chongqing && (
          <SwipeableCard
            onDelete={() => {
              setItineraryToDelete({ id: 'chongqing', type: 'mock' });
              setShowDeleteConfirm(true);
            }}
            onClick={() => {}}
          >
            <div className="flex min-h-[150px] h-auto w-full rounded-[16px] overflow-hidden cursor-pointer active:scale-[0.98] transition-transform relative bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100/50">
              {/* Left Side */}
              <div className="flex-1 p-5 flex flex-col gap-2 relative">
                <div className="absolute top-0 right-0 w-[60px] h-[60px] overflow-hidden rounded-bl-[24px]">
                  <div className="absolute top-[-20px] right-[-20px] w-[80px] h-[80px] bg-green-500/10 rotate-45"></div>
                  <div className="absolute top-3 right-3 text-green-500">
                    <MapPinIcon size={16} />
                  </div>
                </div>
                
                <h3 className="text-[17px] font-black text-gray-900 mb-2 tracking-tight leading-snug pr-4 line-clamp-2 break-words">重庆乐山自贡火辣4日 魔幻山城+大佛奇观</h3>
                
                <div className="flex items-center text-[13px] text-gray-500 font-medium mb-1.5">
                  <span>2024.11.12-11.15</span>
                  <span className="mx-2 text-gray-300">|</span>
                  <span>4天</span>
                </div>
                
                <div className="text-[12px] text-gray-400 mb-auto line-clamp-1">打卡洪崖洞、夜游锦江、品尝地道火锅</div>
                
                <div className="flex items-center justify-between mt-2">
                  <div className="flex -space-x-1.5">
                    <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[7px] text-gray-400 z-30 font-medium overflow-hidden">
                      <ImageWithFallback src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" className="w-full h-full object-cover" />
                    </div>
                    <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[7px] text-gray-400 z-20 font-medium overflow-hidden">
                      <ImageWithFallback src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" className="w-full h-full object-cover" />
                    </div>
                    <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[10px] text-gray-600 font-bold z-10 bg-gray-50">
                      +2
                    </div>
                  </div>
                  <button className="bg-gray-100 text-gray-600 text-[12px] font-bold py-1.5 px-4 rounded-full active:scale-95 transition-transform">
                    再次出发
                  </button>
                </div>
              </div>
              
              {/* Right Side - Overlapping Images */}
              <div className="w-[110px] relative shrink-0 overflow-hidden pr-2">
                <div className="absolute top-[10px] right-[-5px] w-[75px] h-[95px] rounded-xl border-[3px] border-white rotate-[12deg] shadow-sm overflow-hidden bg-gray-100">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=200&q=80" className="w-full h-full object-cover grayscale-[20%]" />
                </div>
                <div className="absolute top-[25px] right-[10px] w-[75px] h-[95px] rounded-xl border-[3px] border-white rotate-[4deg] shadow-sm overflow-hidden bg-gray-200 z-10">
                  <ImageWithFallback src="https://picsum.photos/seed/cq2/200/300" className="w-full h-full object-cover grayscale-[20%]" />
                </div>
                
                {/* Completed Status Badge overlay */}
                <div className="absolute bottom-3 right-3 z-20 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-black text-gray-500 shadow-sm border border-gray-200/50">
                  已完成
                </div>
              </div>
            </div>
          </SwipeableCard>
        )}

        </div>
      )}

      {/* My Orders Tab Content */}
      {activeTab === 'orders' && (
        <div className="px-4 py-6 shrink-0 flex flex-col gap-4">
        {/* Orders List Filter */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {['全部', '酒店', '机票', '门票'].map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveOrderCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-bold whitespace-nowrap transition-all ${
                activeOrderCategory === cat 
                  ? 'bg-gray-900 text-white shadow-sm scale-105' 
                  : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-4 pb-20">
          {ORDERS.filter(order => activeOrderCategory === '全部' || order.category === activeOrderCategory)
            .sort((a, b) => {
              const statusOrderMap: Record<string, string[]> = {
                '全部': ['未支付', '待出行', '未验票', '未入住', '退款售后', '已退款', '已完成', '已取消'],
                '酒店': ['未支付', '未入住', '退款售后', '已退款', '已完成', '已取消'],
                '机票': ['未支付', '待出行', '退款售后', '已退款', '已完成', '已取消'],
                '门票': ['未支付', '未验票', '退款售后', '已退款', '已完成', '已取消'],
              };
              const orderRule = statusOrderMap[activeOrderCategory] || statusOrderMap['全部'];
              const indexA = orderRule.indexOf(a.status);
              const indexB = orderRule.indexOf(b.status);
              const rankA = indexA === -1 ? 999 : indexA;
              const rankB = indexB === -1 ? 999 : indexB;
              return rankA - rankB;
            })
            .map(order => (
            <div
              key={order.id}
              className="bg-white rounded-[24px] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.03)] border border-gray-50 relative cursor-pointer active:scale-[0.98] transition-transform"
              onClick={() => order.path && navigate(order.path)}
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-[15px] font-bold text-gray-900">
                  <span className="text-lg">{order.icon || '🛏️'}</span> {order.type}
                </div>
                <span className={`text-[11px] font-bold text-white px-3 py-1 rounded-full ${
                  order.status === '未支付'
                    ? 'bg-red-500 shadow-[0_4px_12px_rgba(239,68,68,0.2)]'
                    : ['退款售后', '已退款', '已取消'].includes(order.status)
                    ? 'bg-gray-400'
                    : ['未入住', '未验票', '即将启程', '待出行'].includes(order.status)
                    ? 'bg-blue-500 shadow-[0_4px_12px_rgba(59,130,246,0.2)]'
                    : 'bg-teal-500'
                }`}>
                  {order.status}
                </span>
              </div>

              {(order.category === '酒店' || order.category === '门票') && (
                <>
                  <h3 className="text-[16px] font-extrabold text-gray-900 mb-2.5 leading-snug tracking-tight pr-4">
                    {order.title}
                  </h3>
                  <p className="text-[13px] text-gray-900 mb-3 flex items-center gap-1.5 font-bold">
                    <MapPinIcon size={14} className="text-gray-800" strokeWidth={2.5} /> {order.location}
                  </p>
                  <p className="text-[13px] text-gray-400 mb-5 font-medium tracking-wide">{order.date}</p>
                </>
              )}

              {order.category === '机票' && (
                <div className="mb-5">
                  <h3 className="text-[13px] font-bold text-gray-500 mb-3">{order.title}</h3>
                  <div className="flex justify-between items-center bg-[#F8F9FB] rounded-2xl p-4">
                    <div className="text-left flex-1">
                      <div className="text-[22px] font-black text-gray-900 mb-0.5 leading-none">{order.departureTime}</div>
                      <div className="text-[12px] font-bold text-gray-500">{order.departure}</div>
                    </div>
                    <div className="flex flex-col items-center px-2 shrink-0">
                      <span className="text-[10px] font-medium text-gray-400 mb-1">{order.date}</span>
                      <div className="w-16 h-[2px] bg-gray-200 relative rounded-full">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[3px] border-y-transparent border-l-[4px] border-l-gray-300"></div>
                      </div>
                    </div>
                    <div className="text-right flex-1">
                      <div className="text-[22px] font-black text-gray-900 mb-0.5 leading-none">{order.arrivalTime}</div>
                      <div className="text-[12px] font-bold text-gray-500">{order.arrival}</div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between items-end mt-2">
                <div className="font-bold text-gray-900 flex items-baseline">
                  <span className="text-[13px] font-medium text-gray-600 mr-2 mb-0.5">在线付</span>
                  <span className="text-sm font-bold mr-0.5 mb-0.5">¥</span>
                  <span className="text-[22px] tracking-tight leading-none">{order.price}</span>
                </div>
                <button
                  className={`border text-[13px] font-bold px-5 py-2.5 rounded-xl active:bg-gray-50 transition-colors shadow-sm bg-white ${
                    order.status === '未支付'
                      ? 'border-red-500/30 text-red-600'
                      : ['退款售后', '已退款', '已取消'].includes(order.status)
                      ? 'border-gray-200 text-gray-500'
                      : ['未入住', '未验票', '即将启程', '待出行'].includes(order.status)
                      ? 'border-blue-500/30 text-blue-600'
                      : 'border-gray-200 text-gray-800'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if(order.path) navigate(order.path);
                  }}
                >
                  {order.btnText}
                </button>
              </div>
            </div>
          ))}
        </div>
        </div>
      )}

      {/* Delete Confirmation Popup */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={cancelDelete}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl w-[320px] max-w-full z-10 overflow-hidden shadow-xl"
            >
              <div className="p-6 pb-5 text-center">
                <h3 className="text-[18px] font-bold text-gray-900 mb-2">确定要删除该行程？</h3>
                <p className="text-[14px] text-gray-500 leading-relaxed">
                  删除后，邀请成员会被解散，行程会删除
                </p>
              </div>
              <div className="flex border-t border-gray-100">
                <button 
                  onClick={cancelDelete}
                  className="flex-1 py-3.5 text-[16px] font-medium text-gray-600 active:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <div className="w-[1px] bg-gray-100"></div>
                <button 
                  onClick={confirmDelete}
                  className="flex-1 py-3.5 text-[16px] font-bold text-red-500 active:bg-red-50 transition-colors"
                >
                  确定
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}