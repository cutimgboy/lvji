import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import { X, Plus, Star, CheckCircle, Navigation, ChevronRight, ChevronDown, Clock, MapPin as MapPinIcon, Phone, MessageSquareWarning, Share2, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ShareSheet } from './ShareSheet';
import { AddToItinerarySheet } from './AddToItinerarySheet';
import { NavigationSheet } from './NavigationSheet';

interface PlaceDetailSheetProps {
  place: any;
  onClose: () => void;
}

export function PlaceDetailSheet({ place, onClose }: PlaceDetailSheetProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showShareSheet, setShowShareSheet] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showNavSheet, setShowNavSheet] = useState(false);
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [checkinType, setCheckinType] = useState<'all' | 'mine'>('all');
  const [showCheckinDropdown, setShowCheckinDropdown] = useState(false);

  const dragControls = useDragControls();
  const navigate = useNavigate();

  const initialMockCheckins = [
    {
      id: 1,
      author: { name: 'Tavansei', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80' },
      ratingText: '超赞',
      stars: 5,
      content: '大纪念章书籍整个展近看最价值的一册。黄金和各种宝石镶嵌闪闪发光，手机拍出来这个效果我已经尽力了[哭笑R]。红宝石翅膀的小玉鸟表情好委屈、镶嵌各种珍稀宝石的玉壶，真的让人叹为观止，值得二刷！',
      images: [
        'https://images.unsplash.com/photo-1599687351724-dfa3c4ff81b1?w=300&q=80',
        'https://images.unsplash.com/photo-1599687267812-35c05ff70ee9?w=300&q=80',
        'https://picsum.photos/seed/place3/500/300'
      ],
      date: '5天前',
      location: '广州',
      likes: 12,
      isLiked: false,
      isMine: false,
      isExpanded: false
    },
    {
      id: 2,
      author: { name: '小R看世界', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
      ratingText: '超赞',
      stars: 5,
      content: '深深被震撼到！巧夺天工的设计，这不仅仅是展品，更像是跨越时空的对话。每一件都值得细细品味，感受古代匠人的智慧与审美。强烈推荐给喜欢历史和艺术的朋友们。',
      images: [
        'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=300&q=80',
        'https://picsum.photos/seed/place2/500/300'
    ],
      date: '03-22',
      location: '广州',
      likes: 45,
      isLiked: true,
      isMine: true,
      isExpanded: false
    }
  ];

  const [checkins, setCheckins] = useState(() => {
    if (!place?.title) return initialMockCheckins;
    const saved = localStorage.getItem(`checkins_${place.title}`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return initialMockCheckins;
  });

  useEffect(() => {
    if (!place?.title) return;
    localStorage.setItem(`checkins_${place.title}`, JSON.stringify(checkins));
  }, [checkins, place?.title]);

  const handleToggleLike = (id: number) => {
    setCheckins((prev: any[]) => prev.map(checkin => {
      if (checkin.id === id) {
        return {
          ...checkin,
          isLiked: !checkin.isLiked,
          likes: checkin.isLiked ? checkin.likes - 1 : checkin.likes + 1
        };
      }
      return checkin;
    }));
  };

  const handleToggleExpand = (id: number) => {
    setCheckins((prev: any[]) => prev.map(checkin => {
      if (checkin.id === id) {
        return {
          ...checkin,
          isExpanded: !checkin.isExpanded
        };
      }
      return checkin;
    }));
  };

  const filteredCheckins = checkinType === 'all' ? checkins : checkins.filter((c: any) => c.isMine);

  useEffect(() => {
    // Check if this place is already saved in localStorage or somewhere
    // For now, we mock the initial state or leave it false
    setIsSaved(false);
  }, [place]);

  const handleSave = () => {
    if (isSaved) {
      setIsSaved(false);
      showToast('已取消收藏');
    } else {
      setIsSaved(true);
      showToast('已收藏');
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  if (!place) return null;

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: isExpanded ? 1 : 0 }}
        exit={{ opacity: 0 }}
        className={`fixed inset-0 bg-black/40 z-[50] ${isExpanded ? 'pointer-events-auto' : 'pointer-events-none'}`}
        onClick={() => setIsExpanded(false)}
      />

      <motion.div
        className="fixed inset-0 z-[55] flex flex-col justify-end pointer-events-none"
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
      >
        {/* Sheet Content */}
        <motion.div 
          className="bg-white w-full rounded-t-[32px] flex flex-col overflow-hidden relative shadow-[0_-8px_32px_rgba(0,0,0,0.12)] pointer-events-auto h-[90vh]"
          animate={{ y: isExpanded ? '0vh' : '40vh' }}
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
              if (isExpanded) {
                setIsExpanded(false);
              } else {
                onClose();
              }
            }
          }}
        >
          {/* Top Header / Drag Handle area (Matching ItineraryDetail style) */}
          <div 
            className="w-full pt-4 pb-2 flex flex-col shrink-0 relative bg-white z-10 sticky top-0"
            onPointerDown={(e) => dragControls.start(e)}
            style={{ touchAction: "none" }}
          >
            {/* Drag Pill */}
            <div className="flex justify-center w-full mb-3">
              <div className="w-10 h-1.5 bg-gray-300 rounded-full" />
            </div>
            
            {/* Top actions and Title */}
            <div className="flex items-center justify-between px-5">
              {/* Title on the left */}
              <div className="flex-1 pr-4">
                <h1 className="text-[24px] font-black text-gray-900 tracking-tight leading-tight line-clamp-2">
                  {place.title || '福田星河COCO Park'}
                </h1>
              </div>
              
              {/* Right side actions */}
            <div className="flex items-center gap-3 shrink-0">
              <button 
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => setShowShareSheet(true)}
                className="w-10 h-10 bg-white/90 backdrop-blur flex items-center justify-center rounded-full shadow-sm active:scale-95 transition-all cursor-pointer border border-gray-100/50"
              >
                <Share2 size={20} className="text-gray-900" strokeWidth={2.5} />
              </button>
              <button 
                onPointerDown={(e) => e.stopPropagation()}
                onClick={onClose}
                className="w-10 h-10 bg-white/90 backdrop-blur flex items-center justify-center rounded-full shadow-sm active:scale-95 transition-all cursor-pointer border border-gray-100/50"
              >
                <X size={24} className="text-gray-900" strokeWidth={2.5} />
              </button>
            </div>
            </div>

            <div className="w-full px-5 text-left mt-3">
              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#FA8C16] font-bold text-[11px]">深圳市购物top7</span>
                <span className="bg-gray-100/80 text-gray-600 font-bold text-[11px] px-2 py-1 rounded">8.0k人规划</span>
                <span className="bg-gray-100/80 text-gray-600 font-bold text-[11px] px-2 py-1 rounded flex items-center gap-1">
                  🛍️ 商场
                </span>
                <span className="bg-gray-100/80 text-gray-600 font-bold text-[11px] px-2 py-1 rounded flex items-center gap-1">
                  <span className="w-2.5 h-2.5 flex items-center justify-center bg-gray-300 rounded-full text-white text-[8px] leading-none">👣</span> 步行 1.4公里
                </span>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
            {/* Gallery */}
            <div className="flex overflow-x-auto gap-3 px-5 py-4 no-scrollbar">
              {[
                'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=500&q=80',
                'https://picsum.photos/seed/hotel2/500/300', 
                'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=500&q=80'
              ].map((img, i) => (
                <div key={i} className="w-[180px] h-[135px] shrink-0 rounded-[20px] overflow-hidden shadow-sm">
                  <ImageWithFallback src={img} alt="gallery" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            {/* AI Description */}
            <div className="px-5 mt-2">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h2 className="text-[18px] font-black text-gray-900">地点介绍</h2>
                  <span className="bg-gray-100 text-gray-400 text-[10px] px-2 py-0.5 rounded-full font-bold">AI生成</span>
                </div>
                {/* Feedback */}
                <div className="flex items-center gap-0.5 cursor-pointer">
                  <MessageSquareWarning className="w-3.5 h-3.5 text-gray-400" strokeWidth={2} />
                  <span className="text-[12px] font-bold text-gray-400">反馈问题</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                </div>
              </div>
              <p className="text-[14px] leading-relaxed text-gray-600 font-medium">
                福田星河COCO Park位于市中心购物公园站，是国内首个情景式公园版购物中心。半开放式设计让这里聚集了众多网红餐厅和茶饮店，中心广场常设市集、小型音...<span className="text-gray-400">展开</span>
              </p>
            </div>

            {/* Related Topics (相关专题) */}
            <div className="px-5 mt-6">
              <div className="flex overflow-x-auto gap-3 no-scrollbar pb-2">
                {/* Topic Card 1 */}
                <div className="bg-white rounded-2xl p-2.5 flex gap-3 border border-gray-100/60 shadow-[0_2px_12px_rgba(0,0,0,0.03)] min-w-[260px] shrink-0">
                    <div className="w-[60px] h-[60px] rounded-xl overflow-hidden shrink-0">
                      <ImageWithFallback src="https://picsum.photos/seed/hotel_bangkok/500/300" alt="topic 1" className="w-full h-full object-cover" />
                    </div>
                  <div className="flex flex-col justify-center">
                    <span className="text-[#8B5A2B] text-[10px] font-bold mb-0.5">相关专题</span>
                    <h3 className="font-black text-[14px] text-gray-900 leading-tight mb-1">深圳的商场，进化到可以散步了</h3>
                    <div className="text-[11px] text-gray-400 font-medium">10个地点</div>
                  </div>
                </div>
                
                {/* Topic Card 2 */}
                  <div className="bg-white rounded-2xl p-2.5 flex gap-3 border border-gray-100/60 shadow-[0_2px_12px_rgba(0,0,0,0.03)] min-w-[260px] shrink-0">
                    <div className="w-[60px] h-[60px] rounded-xl overflow-hidden shrink-0">
                      <ImageWithFallback src="https://picsum.photos/seed/building1/500/300" alt="topic 2" className="w-full h-full object-cover" />
                    </div>
                  <div className="flex flex-col justify-center">
                    <span className="text-[#8B5A2B] text-[10px] font-bold mb-0.5">相关专题</span>
                    <h3 className="font-black text-[14px] text-gray-900 leading-tight mb-1">福田CBD必打卡地标</h3>
                    <div className="text-[11px] text-gray-400 font-medium">8个地点</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Real Reviews (真实评价) */}
            <div className="px-5 mt-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[18px] font-black text-gray-900">真实评价</h2>
                <div className="flex items-center gap-1.5 bg-gray-50 rounded-full px-2 py-1">
                  <span className="text-[11px] text-gray-500 font-bold">62%来过的用户心情 <span className="text-gray-800">还行</span></span>
                  <div className="w-5 h-5 bg-[#FFD54F] rounded-full flex items-center justify-center text-gray-800 text-[12px] leading-none pb-0.5">
                    ◡̈
                  </div>
                </div>
              </div>

              <div className="bg-[#F2F9ED] rounded-3xl p-5 relative mt-6">
                <div className="absolute -top-4 left-4">
                  <span className="text-[#8BC34A] text-2xl font-black italic style={{ textShadow: '1px 1px 0 #fff, -1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff' }}">wow</span>
                </div>
                <ul className="space-y-4 text-[13px] text-gray-700 leading-relaxed">
                  <li><span className="font-black text-gray-900">活动空间充足：</span>开放式设计带来的退台和中心广场为餐饮外摆、各类活动快闪提供充足空间。</li>
                  <li><span className="font-black text-gray-900">餐饮选择丰富：</span>食肆阵容强大，尤其是轻餐茶咖类，外摆区域美陈更是“下足功夫”，尽显特色。</li>
                  <li><span className="font-black text-gray-900">潮人聚集：</span>深圳潮人聚集地。</li>
                </ul>
              </div>
              <div className="flex items-center gap-1 mt-3">
                <span className="text-[11px] text-gray-400 font-medium">内容来源</span>
                <div className="w-3.5 h-3.5 bg-red-500 rounded-full flex items-center justify-center text-white text-[8px] font-bold">小</div>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </div>
            </div>

            {/* Details List */}
            <div className="px-5 mt-8 mb-6">
              <div className="flex flex-col space-y-5">
                {/* Business Hours and Phone */}
                <div className="flex items-center gap-4 border-b border-gray-100/80 pb-5">
                  {/* Business Hours */}
                  <div className="flex-1 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gray-700 shrink-0" strokeWidth={2} />
                    <div className="flex-1 flex items-center justify-between">
                      <span className="text-[14px] font-bold text-gray-900">营业时间</span>
                      <span className="text-[13px] font-medium text-gray-600 truncate mr-1">08:00-22:30</span>
                      <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                    </div>
                  </div>
                  
                  <div className="w-[1px] h-4 bg-gray-200 shrink-0"></div>

                  {/* Phone */}
                  <div className="flex-1 flex items-center gap-2 overflow-hidden">
                    <Phone className="w-5 h-5 text-gray-700 shrink-0" strokeWidth={2} />
                    <div className="flex-1 flex items-center justify-between overflow-hidden">
                      <span className="text-[14px] font-bold text-gray-900 truncate">0755-82021111</span>
                      <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div 
                  className="flex items-start gap-3 cursor-pointer active:opacity-70 transition-opacity"
                  onClick={() => setShowNavSheet(true)}
                >
                  <MapPinIcon className="w-5 h-5 text-gray-700 shrink-0 mt-0.5" strokeWidth={2} />
                  <div className="flex-1 flex items-center justify-between pb-2">
                    <div className="flex flex-col">
                      <span className="text-[15px] font-bold text-gray-900 mb-1">深圳市福田区福田街道福安社区福华三路26...</span>
                      <span className="text-[11px] font-medium text-gray-400">步行 1.4公里 · 18 分钟</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Check-ins (签到打卡) */}
            <div className="px-5 mt-8 border-t border-gray-100/80 pt-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[18px] font-black text-gray-900">签到打卡</h2>
                
                <div className="relative">
                  <div 
                    className="flex items-center gap-1 cursor-pointer active:opacity-70"
                    onClick={() => setShowCheckinDropdown(!showCheckinDropdown)}
                  >
                    <span className="text-[13px] font-bold text-gray-500">
                      {checkinType === 'all' ? '全部打卡' : '我的打卡'}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                  </div>
                  
                  <AnimatePresence>
                    {showCheckinDropdown && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setShowCheckinDropdown(false)}
                        />
                        <motion.div 
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="absolute right-0 top-full mt-2 w-28 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-20"
                        >
                          <div 
                            className={`px-4 py-3 text-[13px] font-bold cursor-pointer ${checkinType === 'all' ? 'text-gray-900 bg-gray-50/80' : 'text-gray-500 hover:bg-gray-50'}`}
                            onClick={() => {
                              setCheckinType('all');
                              setShowCheckinDropdown(false);
                            }}
                          >
                            全部打卡
                          </div>
                          <div 
                            className={`px-4 py-3 text-[13px] font-bold cursor-pointer border-t border-gray-50 ${checkinType === 'mine' ? 'text-gray-900 bg-gray-50/80' : 'text-gray-500 hover:bg-gray-50'}`}
                            onClick={() => {
                              setCheckinType('mine');
                              setShowCheckinDropdown(false);
                            }}
                          >
                            我的打卡
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex flex-col space-y-8">
                {filteredCheckins.length > 0 ? (
                  filteredCheckins.map((checkin) => (
                    <div key={checkin.id} className="flex flex-col">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-gray-100">
                            <ImageWithFallback src={checkin.author.avatar} alt={checkin.author.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[14px] font-bold text-gray-900">{checkin.author.name}</span>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="text-[9px] font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded-sm leading-none">{checkin.ratingText}</span>
                              <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className={`w-2.5 h-2.5 ${i < checkin.stars ? 'fill-red-500 text-red-500' : 'fill-gray-200 text-gray-200'}`} />
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        <button 
                          className="active:scale-90 transition-transform flex items-center gap-1"
                          onClick={() => handleToggleLike(checkin.id)}
                        >
                          <Heart className={`w-5 h-5 ${checkin.isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} strokeWidth={checkin.isLiked ? 0 : 2} />
                          {checkin.likes > 0 && (
                            <span className={`text-[12px] font-medium ${checkin.isLiked ? 'text-red-500' : 'text-gray-400'}`}>{checkin.likes}</span>
                          )}
                        </button>
                      </div>

                      {/* Content */}
                      <p className="text-[14px] text-gray-700 leading-relaxed mb-3">
                        {checkin.isExpanded || checkin.content.length <= 60 
                          ? checkin.content 
                          : `${checkin.content.slice(0, 60)}...`}
                        {checkin.content.length > 60 && (
                          <span 
                            className="text-blue-500 font-bold ml-1 cursor-pointer"
                            onClick={() => handleToggleExpand(checkin.id)}
                          >
                            {checkin.isExpanded ? '收起' : '展开'}
                          </span>
                        )}
                      </p>

                      {/* Images */}
                      {checkin.images && checkin.images.length > 0 && (
                        <div className="grid grid-cols-3 gap-1.5 mb-3">
                          {checkin.images.map((img, i) => (
                            <div key={i} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                              <ImageWithFallback src={img} alt="checkin" className="w-full h-full object-cover" />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Footer */}
                      <div className="flex items-center gap-2 text-[11px] font-medium text-gray-400">
                        <span>{checkin.date}</span>
                        <span>{checkin.location}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-10 flex flex-col items-center justify-center text-center">
                    <span className="text-[14px] text-gray-400 font-medium">暂无打卡记录</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Action Bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] pointer-events-none flex justify-center">
          <div className="bg-white/95 backdrop-blur-xl px-6 py-3.5 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-white/50 flex items-center justify-between w-full pointer-events-auto">
            <button 
              onClick={() => setShowAddSheet(true)}
              className="flex flex-col items-center gap-1.5 text-gray-800 active:scale-95 transition-transform"
            >
              <Plus size={22} strokeWidth={2.5} className="text-gray-800" />
              <span className="text-[11px] font-black">添加至</span>
            </button>
            
            <button 
              onClick={handleSave}
              className="flex flex-col items-center gap-1.5 text-gray-800 active:scale-95 transition-transform"
            >
              <Star size={22} strokeWidth={2.5} className={isSaved ? "fill-yellow-400 text-yellow-400" : "text-gray-800"} />
              <span className="text-[11px] font-black">{isSaved ? '已收藏' : '收藏'}</span>
            </button>
            
            <button 
              onClick={() => {
                onClose();
                navigate('/checkin-edit', { 
                  state: { 
                    placeTitle: place.title || '福田星河COCO Park', 
                    placeAddress: '深圳市福田区福田街道福安社区福华三路269号'
                  } 
                });
              }}
              className="flex flex-col items-center gap-1.5 text-gray-800 active:scale-95 transition-transform"
            >
              <CheckCircle size={22} strokeWidth={2.5} className="text-gray-800" />
              <span className="text-[11px] font-black">打卡</span>
            </button>

            <button 
              onClick={() => setShowNavSheet(true)}
              className="flex flex-col items-center gap-1.5 text-gray-800 active:scale-95 transition-transform"
            >
              <Navigation size={22} strokeWidth={2.5} className="text-gray-800" />
              <span className="text-[11px] font-black">导航</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Shared Components */}
      <ShareSheet 
        isOpen={showShareSheet} 
        onClose={() => setShowShareSheet(false)} 
        itineraryTitle={place.title || '福田星河COCO Park'} 
      />
      <AddToItinerarySheet 
        isOpen={showAddSheet} 
        onClose={() => setShowAddSheet(false)} 
        onAdd={(id) => {
          setShowAddSheet(false);
          showToast('已添加至行程');
        }}
      />
      <NavigationSheet 
        isOpen={showNavSheet} 
        onClose={() => setShowNavSheet(false)} 
      />

      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-32 left-1/2 -translate-x-1/2 z-[70] bg-black/80 text-white px-5 py-2.5 rounded-full text-[14px] font-bold shadow-lg whitespace-nowrap"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  );
}