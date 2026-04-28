import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Camera, Share2, PlusCircle, 
  Image as ImageIcon, Link as LinkIcon, 
  MessageCircle, MoreHorizontal, X, 
  Search, Building2, Plane, Ticket, 
  MapPin, UtensilsCrossed, ShoppingBag, 
  Landmark, Heart, Download, ChevronDown, FileText
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ShareSheet } from './ShareSheet';

interface ItineraryActionControlsProps {
  itineraryTitle: string;
}

export function ItineraryActionControls({ itineraryTitle }: ItineraryActionControlsProps) {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [showShareSheet, setShowShareSheet] = useState(false);
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('待计划');
  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const DATES = ['待计划', '05.01', '05.02', '05.03', '05.04'];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handlePublish = () => {
    showToast('行程已发布，其他人可在您的主页查看');
  };

  const handleCheckIn = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      showToast('AI 识别地点中...');
      setTimeout(() => {
        navigate('/checkin-edit');
      }, 800);
    }
  };

  const handleGenerateImage = () => {
    setShowShareSheet(false);
    navigate('/image-preview', { state: { itineraryTitle } });
  };



  return (
    <>
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-28 left-1/2 -translate-x-1/2 z-[80] bg-black/80 text-white px-4 py-2.5 rounded-full text-[14px] font-bold shadow-lg whitespace-nowrap"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden File Input for Camera/Gallery */}
      <input 
        type="file" 
        accept="image/*" 
        capture="environment" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
      />

      {/* Floating Action Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] pointer-events-none flex justify-center">
        <div className="bg-white/95 backdrop-blur-xl px-6 py-3.5 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-white/50 flex items-center justify-between w-full pointer-events-auto">
          <button className="flex flex-col items-center gap-1.5 text-gray-800 active:scale-95 transition-transform" onClick={handlePublish}>
            <Send size={22} strokeWidth={2.5} className="text-gray-800" />
            <span className="text-[11px] font-black">发布行程</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-gray-800 active:scale-95 transition-transform relative" onClick={handleCheckIn}>
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border border-white"></div>
            <Camera size={22} strokeWidth={2.5} className="text-gray-800" />
            <span className="text-[11px] font-black">打卡</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-gray-800 active:scale-95 transition-transform" onClick={() => setShowShareSheet(true)}>
            <Share2 size={22} strokeWidth={2.5} className="text-gray-800" />
            <span className="text-[11px] font-black">分享</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-gray-800 active:scale-95 transition-transform" onClick={() => setShowAddSheet(true)}>
            <PlusCircle size={22} strokeWidth={2.5} className="text-gray-800" />
            <span className="text-[11px] font-black">添加</span>
          </button>
        </div>
      </div>

      {/* Share Bottom Sheet Component */}
      <ShareSheet 
        isOpen={showShareSheet} 
        onClose={() => setShowShareSheet(false)} 
        itineraryTitle={itineraryTitle} 
      />

      {/* Add Bottom Sheet */}
      <AnimatePresence>
        {showAddSheet && (
          <motion.div 
            key="add-backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-[60]"
            onClick={() => setShowAddSheet(false)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showAddSheet && (
          <motion.div 
            key="add-sheet"
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 w-full z-[70] flex flex-col px-4 pb-8 gap-3"
          >
            {/* Target Plan selector */}
            <div className="relative self-start">
              <div 
                onClick={() => setShowDateDropdown(!showDateDropdown)} 
                className="bg-white rounded-full px-4 py-2.5 flex items-center gap-1.5 shadow-sm border border-gray-100 cursor-pointer active:scale-95 transition-transform"
              >
                <span className="text-[14px] font-bold text-gray-900">
                  添加至 {selectedDate}
                </span>
                <ChevronDown size={16} className="text-gray-900" strokeWidth={2.5} />
              </div>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {showDateDropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-full mb-2 left-0 w-32 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50"
                  >
                    {DATES.map((date) => (
                      <button
                        key={date}
                        onClick={() => {
                          setSelectedDate(date);
                          setShowDateDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-[14px] transition-colors hover:bg-gray-50 active:bg-gray-100 ${
                          selectedDate === date ? 'font-black text-gray-900 bg-gray-50' : 'font-bold text-gray-600'
                        }`}
                      >
                        {date}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick actions row */}
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar w-full pb-1">
              <button onClick={() => { setShowAddSheet(false); navigate('/search'); }} className="bg-[#F7F8FA] rounded-2xl py-3 px-4 flex flex-col items-center justify-center gap-1.5 shrink-0 border border-gray-200 active:scale-95 transition-transform">
                <Building2 size={24} className="text-gray-800" />
                <span className="text-[12px] font-bold text-gray-900 mt-1">添加住宿</span>
              </button>
              <button onClick={() => { setShowAddSheet(false); navigate('/search'); }} className="bg-[#F7F8FA] rounded-2xl py-3 px-4 flex flex-col items-center justify-center gap-1.5 shrink-0 border border-gray-200 active:scale-95 transition-transform">
                <Plane size={24} className="text-gray-800" />
                <span className="text-[12px] font-bold text-gray-900 mt-1">添加交通</span>
              </button>
              <button onClick={() => { setShowAddSheet(false); navigate('/search'); }} className="bg-[#F7F8FA] rounded-2xl py-3 px-4 flex flex-col items-center justify-center gap-1.5 shrink-0 border border-gray-200 active:scale-95 transition-transform">
                <Ticket size={24} className="text-gray-800" />
                <span className="text-[12px] font-bold text-gray-900 mt-1">添加门票</span>
              </button>
              <button onClick={() => { setShowAddSheet(false); navigate('/search'); }} className="bg-[#F7F8FA] rounded-2xl py-3 px-4 flex flex-col items-center justify-center gap-1.5 shrink-0 border border-gray-200 active:scale-95 transition-transform">
                <MapPin size={24} className="text-gray-800" />
                <span className="text-[12px] font-bold text-gray-900 mt-1">添加景点</span>
              </button>
              <button onClick={() => { setShowAddSheet(false); navigate('/search'); }} className="bg-[#F7F8FA] rounded-2xl py-3 px-4 flex flex-col items-center justify-center gap-1.5 shrink-0 border border-gray-200 active:scale-95 transition-transform">
                <UtensilsCrossed size={24} className="text-gray-800" />
                <span className="text-[12px] font-bold text-gray-900 mt-1">添加美食</span>
              </button>
              <button onClick={() => { setShowAddSheet(false); navigate('/search'); }} className="bg-[#F7F8FA] rounded-2xl py-3 px-4 flex flex-col items-center justify-center gap-1.5 shrink-0 border border-gray-200 active:scale-95 transition-transform">
                <ShoppingBag size={24} className="text-gray-800" />
                <span className="text-[12px] font-bold text-gray-900 mt-1">添加商城</span>
              </button>
              <button onClick={() => { setShowAddSheet(false); navigate('/search'); }} className="bg-[#F7F8FA] rounded-2xl py-3 px-4 flex flex-col items-center justify-center gap-1.5 shrink-0 border border-gray-200 active:scale-95 transition-transform">
                <Landmark size={24} className="text-gray-800" />
                <span className="text-[12px] font-bold text-gray-900 mt-1">博物馆</span>
              </button>
              <button onClick={() => { setShowAddSheet(false); navigate('/profile'); }} className="bg-[#F7F8FA] rounded-2xl py-3 px-4 flex flex-col items-center justify-center gap-1.5 shrink-0 border border-gray-200 active:scale-95 transition-transform">
                <Heart size={24} className="text-gray-800" />
                <span className="text-[12px] font-bold text-gray-900 mt-1">我的收藏</span>
              </button>
            </div>

            {/* Search bar */}
            <div 
              className="bg-white rounded-[20px] p-3 flex items-center gap-3 shadow-sm border border-gray-100 cursor-pointer active:scale-[0.98] transition-transform"
              onClick={() => { setShowAddSheet(false); navigate('/search'); }}
            >
              <div className="w-10 h-10 bg-[#F4F5C9] rounded-full flex items-center justify-center shrink-0">
                <Search size={20} className="text-gray-900" strokeWidth={2.5} />
              </div>
              <span className="text-[16px] text-gray-400 font-medium">搜索地点</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
}