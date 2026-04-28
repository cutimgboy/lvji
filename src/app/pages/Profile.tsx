import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Star, Building2, Globe2, Plane, MapPin, ChevronDown, Menu } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { motion, AnimatePresence } from 'framer-motion';
import { SettingsDrawer } from '../components/SettingsDrawer';

const TABS = [
  { id: 'hotels', label: '酒店', icon: Building2 },
  { id: 'overseas', label: '海外', icon: Globe2 },
  { id: 'flights', label: '机票', icon: Plane },
];

const FILTERS = {
  hotels: ['价格/星级', '位置/距离', '特色', '好评优先', '钟点房', '民宿'],
  overseas: ['目的地', '游玩天数', '预算', '签证', '免签'],
  flights: ['出发时间', '航空公司', '直飞', '舱位', '特价机票', '往返'],
};

const HOTELS_DATA = [
  {
    id: 1,
    title: '半藏门特例酒店 Hotel Monterey Hanzomon',
    location: '日本/赤坂/六本木/麻布',
    score: 5.0,
    price: 1330,
    originalPrice: 2800,
    image: 'https://images.unsplash.com/photo-1572177215152-32f247303126?w=500&q=80',
    tags: ['近90天冰点价', '直降¥1470'],
  },
  {
    id: 2,
    title: '新宿华盛顿酒店 Shinjuku Washington Hotel',
    location: '日本/东京/新宿',
    score: 4.8,
    price: 890,
    originalPrice: 1500,
    image: 'https://images.unsplash.com/photo-1762742316793-b1845065429a?w=500&q=80',
    tags: ['交通便利', '含双早'],
  },
  {
    id: 3,
    title: '大阪瑞士南海酒店 Swissotel Nankai Osaka',
    location: '日本/大阪/难波',
    score: 4.9,
    price: 1560,
    originalPrice: 2200,
    image: 'https://images.unsplash.com/photo-1648871647634-0c99b483cb63?w=500&q=80',
    tags: ['近地铁站', '高空夜景'],
  },
  {
    id: 11,
    title: '京都格兰比亚大酒店 Hotel Granvia Kyoto',
    location: '日本/京都/京都站',
    score: 4.9,
    price: 1250,
    originalPrice: 1800,
    image: 'https://picsum.photos/seed/hotel_kyoto/500/300',
    tags: ['车站直达', '星级服务'],
  },
  {
    id: 12,
    title: '曼谷半岛酒店 Banyan Tree Bangkok',
    location: '泰国/曼谷/湄南河畔',
    score: 4.9,
    price: 2100,
    originalPrice: 3500,
    image: 'https://picsum.photos/seed/hotel_bangkok/500/300',
    tags: ['豪华度假', '无边泳池'],
  },
  {
    id: 13,
    title: '普吉岛悦榕庄 Banyan Tree Phuket',
    location: '泰国/普吉岛/邦涛海滩',
    score: 5.0,
    price: 3200,
    originalPrice: 4500,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&q=80',
    tags: ['私人沙滩', '海景别墅'],
  },
  {
    id: 14,
    title: '巴黎四季酒店 Ritz Paris',
    location: '法国/巴黎/香榭丽舍',
    score: 5.0,
    price: 8500,
    originalPrice: 12000,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80',
    tags: ['奢华地标', '米其林餐厅'],
  },
  {
    id: 15,
    title: '罗马宝格丽酒店 Bvlgari Hotel Roma',
    location: '意大利/罗马/市中心',
    score: 4.9,
    price: 5600,
    originalPrice: 7800,
    image: 'https://picsum.photos/seed/hotel_rome/500/300',
    tags: ['意式风情', '绝佳位置'],
  }
];

const OVERSEAS_DATA = [
  {
    id: 4,
    title: '俄式风情小逃旅',
    desc: '想象中的红场美景，满洲里以俄式风情街完美再现，仅一步之隔的异国探秘旅程等你...',
    location: '俄罗斯/莫斯科/红场',
    score: 4.8,
    route: '深圳 → 满洲里',
    price: 1020,
    originalPrice: 1599,
    image: 'https://images.unsplash.com/photo-1702674828868-5dea862cccca?w=500&q=80',
    tags: ['超值推荐', '直飞航班'],
  },
  {
    id: 5,
    title: '偷偷溜到"曼哈顿"',
    desc: '在上海中心大厦仰望，玻璃幕墙映照着不夜城华灯，摩登风采让你秒变曼哈顿街头漫...',
    location: '美国/纽约/曼哈顿',
    score: 4.9,
    route: '深圳 → 上海',
    price: 399,
    originalPrice: 899,
    image: 'https://images.unsplash.com/photo-1583401535382-a0814c295b0b?w=500&q=80',
    tags: ['限时特惠', '高性价比'],
  },
  {
    id: 6,
    title: '普吉岛悦榕庄 Banyan Tree',
    desc: '享受热带海岛风情，私密沙滩与无边泳池，给您完美的度假体验...',
    location: '泰国/普吉岛/邦涛海滩',
    score: 5.0,
    route: '广州 → 普吉岛',
    price: 2450,
    originalPrice: 3200,
    image: 'https://images.unsplash.com/photo-1762787805090-c5c9c13de4e8?w=500&q=80',
    tags: ['豪华海景', '连住优惠'],
  },
  {
    id: 7,
    title: '布拉格老城广场精品酒店',
    desc: '推开窗就是天文钟，步行即可游览整个老城区，沉浸式体验中世纪浪漫...',
    location: '捷克/布拉格/老城区',
    score: 4.7,
    route: '北京 → 布拉格',
    price: 1180,
    originalPrice: 1800,
    image: 'https://images.unsplash.com/photo-1721260071259-a4888b538604?w=500&q=80',
    tags: ['市中心', '历史建筑'],
  },
  {
    id: 16,
    title: '富士山下的温泉之旅',
    desc: '在河口湖畔泡温泉，远眺富士山绝美日出，体验最正宗的日式旅馆文化...',
    location: '日本/山梨县/河口湖',
    score: 4.9,
    route: '上海 → 东京',
    price: 3200,
    originalPrice: 4500,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500&q=80',
    tags: ['绝美雪景', '露天温泉'],
  },
  {
    id: 17,
    title: '马尔代夫出海浮潜',
    desc: '乘船出海，与海龟共游，在清澈见底的印度洋中感受马尔代夫的无尽魅力...',
    location: '马尔代夫/马累',
    score: 5.0,
    route: '成都 → 马累',
    price: 5600,
    originalPrice: 7200,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=500&q=80',
    tags: ['蜜月首选', '落地签'],
  },
  {
    id: 18,
    title: '瑞士阿尔卑斯滑雪',
    desc: '搭乘冰川快车穿越雪山，在采尔马特体验世界顶级的滑雪赛道与纯净空气...',
    location: '瑞士/采尔马特/阿尔卑斯',
    score: 4.9,
    route: '北京 → 苏黎世',
    price: 8900,
    originalPrice: 11000,
    image: 'https://picsum.photos/seed/alps/500/300',
    tags: ['滑雪胜地', '雪山快车'],
  },
  {
    id: 19,
    title: '土耳其卡帕多奇亚热气球',
    desc: '在晨曦中乘坐热气球升空，俯瞰卡帕多奇亚独特的地貌，享受一生一次的奇幻之旅...',
    location: '土耳其/卡帕多奇亚',
    score: 4.8,
    route: '广州 → 伊斯坦布尔',
    price: 4500,
    originalPrice: 5800,
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=500&q=80',
    tags: ['浪漫热气球', '异域风情'],
  }
];

const FLIGHTS_DATA = [
  {
    id: 8,
    title: '俄式风情小逃旅',
    desc: '想象中的红场美景，满洲里以俄式风情街完美再现，仅一步之隔的异国探秘旅程等你...',
    route: '深圳 → 满洲里',
    price: 1020,
    image: 'https://images.unsplash.com/photo-1703062258454-018b7a3bba96?w=500&q=80',
    vs: '莫斯科 VS 满洲里',
  },
  {
    id: 9,
    title: '偷偷溜到"曼哈顿"',
    desc: '在上海中心大厦仰望，玻璃幕墙映照着不夜城华灯，摩登风采让你秒变曼哈顿街头漫...',
    route: '深圳 → 上海',
    price: 399,
    image: 'https://images.unsplash.com/photo-1609945648638-cefddce6e6d8?w=500&q=80',
    vs: '纽约 VS 上海',
  },
  {
    id: 10,
    title: '仅一步之遥的异国峡谷',
    desc: '不必飞越重洋，延安雨岔大峡谷的曲径通幽、色彩斑斓让你仿佛触手可及美国西部...',
    route: '深圳 → 延安',
    price: 640,
    image: 'https://images.unsplash.com/photo-1597673814716-4a1e58a1f6af?w=500&q=80',
    vs: '羚羊峡谷 VS 雨岔大峡谷',
  },
  {
    id: 20,
    title: '寻找国内的"小镰仓"',
    desc: '无需远赴日本，在大理的樱花大道感受日系海滨风情，享受治愈系的海景与微风...',
    route: '广州 → 大理',
    price: 520,
    image: 'https://images.unsplash.com/photo-1548625361-ec8530182b8b?w=500&q=80',
    vs: '镰仓 VS 大理',
  },
  {
    id: 21,
    title: '穿越东方的"阿尔卑斯"',
    desc: '雪山、森林、草甸，去新疆四姑娘山看东方小瑞士的绝美风光，沉醉于自然奇景...',
    route: '上海 → 成都',
    price: 880,
    image: 'https://images.unsplash.com/photo-1541337424673-90d56c4293f0?w=500&q=80',
    vs: '阿尔卑斯 VS 四姑娘山',
  },
  {
    id: 22,
    title: '探秘中国的"天空之镜"',
    desc: '漫步在茶卡盐湖的镜面之上，天光云影共徘徊，仿佛踏入了无垠的玻利维亚乌尤尼盐沼...',
    route: '北京 → 西宁',
    price: 760,
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&q=80',
    vs: '乌尤尼 VS 茶卡盐湖',
  },
  {
    id: 23,
    title: '漫步东方的"威尼斯"',
    desc: '穿梭在乌镇的水网密布间，摇橹船与古石桥交织出别样的江南水乡画卷，宁静致远...',
    route: '深圳 → 杭州',
    price: 450,
    image: 'https://images.unsplash.com/photo-1529969502931-e3d643d9b4b0?w=500&q=80',
    vs: '威尼斯 VS 乌镇',
  },
  {
    id: 24,
    title: '打卡国内的"小圣托里尼"',
    desc: '在福建东山岛的白色风车与蓝色海湾中，假装在爱琴海度假，享受海岛的浪漫与闲适...',
    route: '武汉 → 厦门',
    price: 380,
    image: 'https://images.unsplash.com/photo-1520113412646-133b3a32f0b0?w=500&q=80',
    vs: '圣托里尼 VS 东山岛',
  }
];

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('hotels');
  const [showSettingsDrawer, setShowSettingsDrawer] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-[#FCFCFD] pb-20 font-sans overflow-y-auto no-scrollbar">
      {/* Header Profile Card */}
      <div className="bg-white mt-12 mx-4 p-5 rounded-[32px] shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative flex items-center justify-between border border-gray-100/80">
        <div 
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => navigate('/edit-profile')}
        >
          {/* Circular Avatar */}
          <div className="relative w-[68px] h-[68px] rounded-full p-[2.5px] bg-gradient-to-tr from-teal-400 to-blue-500 shrink-0 shadow-sm">
             <div className="w-full h-full rounded-full border-[2.5px] border-white overflow-hidden bg-white">
               <ImageWithFallback src="https://images.unsplash.com/photo-1606247193592-53da505571f8?w=200&q=80" alt="Profile pic" className="w-full h-full object-cover" />
             </div>
          </div>
          
          {/* Profile Details */}
          <div className="flex flex-col justify-center">
            <h3 className="text-[22px] font-black text-gray-900 leading-none flex items-center gap-1.5 mb-1.5 tracking-tight">
              刘嘉俊 <span className="text-lg">🐳</span>
            </h3>
            <div className="inline-flex items-center">
              <span className="bg-gray-50 text-gray-500 text-[11px] font-bold px-2 py-0.5 rounded-md font-mono tracking-wider border border-gray-100/80">
                ID: PI20260410
              </span>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Message Center Bell */}
          <button className="relative w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-800 active:scale-95 transition-transform border border-gray-100/50 shadow-sm">
            <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {/* Red Dot Indicator */}
            <div className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full shadow-sm"></div>
          </button>
          
          {/* Settings Menu */}
          <button 
            onClick={() => setShowSettingsDrawer(true)}
            className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-800 active:scale-95 transition-transform border border-gray-100/50 shadow-sm"
          >
            <Menu className="w-[22px] h-[22px]" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Middle Action Buttons */}
      <div className="flex gap-4 px-4 mt-4 z-10">
        {/* Left: My Earnings */}
        {React.createElement(() => {
          const [count, setCount] = React.useState(0);
          React.useEffect(() => {
            let animationFrameId: number;
            const duration = 1500;
            const target = 6500;
            const startTime = performance.now();

            const animate = (currentTime: number) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
              setCount(Math.floor(easeProgress * target));

              if (progress < 1) {
                animationFrameId = requestAnimationFrame(animate);
              }
            };

            animationFrameId = requestAnimationFrame(animate);
            return () => cancelAnimationFrame(animationFrameId);
          }, []);

          return (
            <button 
              onClick={() => navigate('/earnings')}
              className="flex-1 bg-gradient-to-br from-[#FFFDF0] to-[#FFFAEA] rounded-[28px] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between active:scale-95 transition-transform border border-amber-100 relative overflow-hidden text-left min-h-[170px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-200/40 to-transparent rounded-bl-full opacity-60 -mr-8 -mt-8"></div>
              <svg className="absolute bottom-[-10px] right-[-10px] w-20 h-20 text-amber-500 opacity-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-10 h-10 rounded-[14px] bg-amber-100/80 flex items-center justify-center text-amber-600 shadow-sm border border-amber-200/50">
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                     </svg>
                  </div>
                  <span className="font-bold text-gray-900 text-[15px] tracking-tight">我的收益</span>
                </div>
                <div className="mt-3">
                  <div className="flex items-baseline gap-1 text-gray-900">
                    <span className="font-black text-xl">¥</span>
                    <span className="font-black text-[38px] leading-none tracking-tighter tabular-nums">{count}</span>
                  </div>
                  <div className="text-[11px] font-bold text-amber-600/80 mt-2 flex items-center gap-1">
                    待结算收益 <span className="text-amber-500 font-black">+350</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}

        {/* Right: Favorites & Footprints vertically */}
        <div className="flex-1 flex flex-col gap-3.5 min-h-[170px]">
          {/* Favorites */}
          <button 
            onClick={() => navigate('/saved-places')}
            className="flex-1 bg-white rounded-[24px] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex items-center gap-3.5 active:scale-95 transition-transform border border-gray-50 relative overflow-hidden">
             <div className="w-10 h-10 bg-orange-50 rounded-[14px] flex items-center justify-center shrink-0 border border-orange-100 relative z-10">
                <Star className="w-5 h-5 text-orange-400 fill-orange-400" />
             </div>
             <div className="flex flex-col items-start z-10 relative">
               <span className="font-bold text-gray-900 text-[15px] tracking-tight leading-tight mb-0.5">我的收藏</span>
               <span className="text-[11px] font-bold text-gray-400">已收藏12个</span>
             </div>
             <div className="absolute right-0 bottom-0 w-16 h-16 bg-gradient-to-tl from-orange-50 to-transparent rounded-tl-full opacity-60"></div>
          </button>

          {/* Footprints */}
          <button 
            onClick={() => navigate('/footprints')}
            className="flex-1 bg-white rounded-[24px] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex items-center gap-3.5 active:scale-95 transition-transform border border-gray-50 relative overflow-hidden"
          >
             <div className="w-10 h-10 bg-rose-50 rounded-[14px] flex flex-col items-center justify-center shrink-0 border border-rose-100 relative z-10">
                <div className="absolute inset-[2px] border-[1px] border-dashed border-[#f43f5e]/30 rounded-[10px]"></div>
                <span className="text-[14px] font-black text-[#f43f5e] z-10 -rotate-12 leading-none mt-0.5">22</span>
                <span className="text-[7px] font-bold text-[#f43f5e] z-10 -rotate-12 leading-none mt-0.5 scale-90">城</span>
             </div>
             <div className="flex flex-col items-start z-10 relative">
               <span className="font-bold text-gray-900 text-[15px] tracking-tight leading-tight mb-0.5">我的足迹</span>
               <span className="text-[11px] font-bold text-gray-400">已点亮22城</span>
             </div>
             <div className="absolute right-0 bottom-0 w-16 h-16 bg-gradient-to-tl from-rose-50 to-transparent rounded-tl-full opacity-60"></div>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mt-8 mx-4 z-10 relative">
        <div className="flex gap-6 border-b border-gray-100/60 pb-1">
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3 flex flex-col items-center transition-all duration-300 ease-out
                  ${isActive ? 'text-gray-900 scale-105' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <span className={`text-[17px] tracking-tight ${isActive ? 'font-black' : 'font-bold'}`}>
                  {tab.label}
                </span>
                
                {isActive && (
                  <motion.div
                    layoutId="profileTabIndicator"
                    className="absolute -bottom-[2px] w-6 h-[4px] bg-gradient-to-r from-teal-400 to-teal-500 rounded-full shadow-[0_2px_8px_rgba(20,184,166,0.4)]"
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Filter Pills */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 py-4 -mx-4 px-4 [mask-image:linear-gradient(to_right,transparent,black_15px,black_calc(100%-15px),transparent)]">
          <AnimatePresence mode="popLayout">
            {FILTERS[activeTab as keyof typeof FILTERS].map((filter, index) => (
              <motion.button
                key={`${activeTab}-${filter}`}
                initial={{ opacity: 0, scale: 0.9, x: 10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: -10 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                className="shrink-0 bg-white border border-gray-100/80 px-3.5 py-1.5 rounded-full text-[12px] font-bold text-gray-700 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex items-center gap-1 active:scale-95 transition-transform"
              >
                {filter}
                <ChevronDown size={12} className="text-gray-400" strokeWidth={3} />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 mt-4">
        {(activeTab === 'hotels' || activeTab === 'overseas') && (
          <div className="grid grid-cols-2 gap-3">
            {(activeTab === 'hotels' ? HOTELS_DATA : OVERSEAS_DATA).map((item) => (
              <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
                <div className="relative aspect-square bg-gray-200">
                  <ImageWithFallback src={item.image} className="w-full h-full object-cover" alt={item.title} />
                  <div className="absolute bottom-2 left-2 text-white text-[10px] flex items-center gap-1 bg-black/30 px-1.5 py-0.5 rounded backdrop-blur-sm">
                    <MapPin size={10} />
                    {item.location}
                  </div>
                </div>
                <div className="p-2.5">
                  <h3 className="font-bold text-gray-900 leading-tight mb-1 text-sm line-clamp-2">{item.title}</h3>
                  <div className="flex text-yellow-400 text-[10px] mb-1 gap-0.5">
                    {'★★★★★'}
                  </div>
                  <div className="flex items-center gap-1 mb-2 flex-wrap">
                    <span className="text-orange-500 font-bold text-xs">{item.score}分</span>
                    {item.tags.map(tag => (
                      <span key={tag} className="border border-gray-200 text-gray-500 text-[9px] px-1 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-end justify-between">
                    <div className="text-red-500 font-bold">
                      <span className="text-xs">¥</span>
                      <span className="text-lg">{item.price}</span>
                      <span className="text-gray-400 text-xs font-normal">起</span>
                    </div>
                    {item.originalPrice && (
                      <div className="text-gray-400 text-xs line-through">
                        ¥{item.originalPrice}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'flights' && (
          <div className="space-y-3">
            {FLIGHTS_DATA.map((item) => (
              <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex">
                <div className="relative w-32 shrink-0">
                  <ImageWithFallback src={item.image} className="w-full h-full object-cover" alt={item.title} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-black text-2xl italic tracking-tighter drop-shadow-md">VS</span>
                  </div>
                  <div className="absolute bottom-1 left-2 text-white text-[10px] font-medium bg-black/40 px-1 rounded backdrop-blur-sm">
                    {item.vs.split(' VS ')[0]}
                  </div>
                  <div className="absolute bottom-1 right-2 text-white text-[10px] font-medium bg-black/40 px-1 rounded backdrop-blur-sm">
                    {item.vs.split(' VS ')[1]}
                  </div>
                </div>
                <div className="p-3 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">{item.title}</h3>
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex items-end justify-between mt-3">
                    <span className="text-xs font-medium text-gray-800 bg-gray-50 px-2 py-1 rounded-md">
                      {item.route}
                    </span>
                    <span className="text-orange-500 font-bold">
                      <span className="text-xs">¥</span>
                      <span className="text-base">{item.price}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <SettingsDrawer isOpen={showSettingsDrawer} onClose={() => setShowSettingsDrawer(false)} />
    </div>
  );
}