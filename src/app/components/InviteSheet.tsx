import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Link, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface InviteSheetProps {
  isOpen: boolean;
  onClose: () => void;
  itineraryInfo?: {
    title: string;
    date: string;
    placesCount: string;
    duration: string;
    departureDay: string;
    statusText: string;
    isOngoing: boolean;
  };
}

export const InviteSheet: React.FC<InviteSheetProps> = ({ 
  isOpen, 
  onClose,
  itineraryInfo = {
    title: '深圳市经典必玩4天行程',
    date: '04.07 至 04.10',
    placesCount: '14个地点',
    duration: '4天3晚',
    departureDay: '周一出发',
    statusText: '旅行中',
    isOngoing: true
  }
}) => {
  const navigate = useNavigate();

  const handleCopyLink = () => {
    toast.success('复制成功', {
      position: 'bottom-center',
      className: 'mb-8 !w-fit mx-auto !rounded-full',
      style: {
        background: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        border: 'none',
      }
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[99]"
          />
          <motion.div 
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 w-full bg-[#F5F6F8] rounded-t-[32px] z-[100] pb-8 px-5 pt-8"
          >
            <div className="flex justify-between items-center mb-1">
              <h2 className="text-[20px] font-black text-gray-900">邀请好友编辑行程</h2>
              <button onClick={onClose} className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                <span className="text-gray-400 font-bold text-sm">✕</span>
              </button>
            </div>
            <p className="text-[13px] font-bold text-gray-500 mb-6">一起规划，一起编辑，一起Happy~~~</p>

            {/* Invited Avatars */}
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[14px] font-bold text-gray-500">已邀请 1/10</span>
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full border-2 border-[#F5F6F8] overflow-hidden">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=100&q=80" alt="avatar" className="w-full h-full object-cover" />
                </div>
                <div className="w-7 h-7 rounded-full border-2 border-[#F5F6F8] bg-gray-200 overflow-hidden">
                  <ImageWithFallback src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" alt="avatar" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Card Preview */}
            <div className="flex h-[150px] w-full rounded-[16px] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] relative border border-gray-100/50 mb-3 bg-white">
              {/* Left Side */}
              <div className="flex-1 bg-[#F4F6FB] p-5 flex flex-col justify-between">
                <div>
                  <h3 className="text-[17px] font-black text-gray-900 mb-1.5 tracking-tight line-clamp-1">{itineraryInfo.title}</h3>
                  <div className="text-[13px] text-gray-600 mb-1 font-medium">{itineraryInfo.date}</div>
                  <div className="text-[13px] text-gray-500 font-medium">{itineraryInfo.placesCount}</div>
                </div>
                <div className="flex items-center gap-2 mt-auto">
                  <div className="flex -space-x-1.5">
                    <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[7px] text-gray-400 z-30 font-medium overflow-hidden">
                      <ImageWithFallback src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=100&q=80" className="w-full h-full object-cover" />
                    </div>
                    <div className="w-[24px] h-[24px] rounded-full bg-white border border-gray-200 flex items-center justify-center text-[7px] text-gray-400 z-20 font-medium overflow-hidden">
                      <ImageWithFallback src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[12px] text-gray-600 font-medium ml-1">共2个成员</span>
                </div>
              </div>
              {/* Right Side */}
              <div className="w-[100px] bg-[#F8F9FB] relative flex flex-col items-end p-3 shrink-0">
                {/* Cutouts */}
                <div className="absolute top-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
                <div className="absolute bottom-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
                
                {/* Top Status */}
                <div className="flex flex-col w-full">
                  <div className={`flex items-center justify-end gap-1 mb-1.5 ${itineraryInfo.isOngoing ? 'text-blue-500' : 'text-gray-500'}`}>
                    {itineraryInfo.isOngoing && (
                      <motion.div
                        animate={{ y: [0, -3, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Calendar size={12} className="text-blue-500" />
                      </motion.div>
                    )}
                    <span className="text-[12px] font-extrabold">{itineraryInfo.statusText}</span>
                  </div>
                  <div className={`w-full border-t border-dashed mb-2 ${itineraryInfo.isOngoing ? 'border-blue-500/20' : 'border-gray-300'}`}></div>
                </div>
                
                {/* Details */}
                <div className="flex flex-col items-end gap-3 mt-auto w-full">
                  <div className="text-right">
                    <div className="text-[9px] text-gray-400 mb-0.5 font-medium">时长</div>
                    <div className="text-[13px] text-gray-800 font-black leading-none">{itineraryInfo.duration}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[9px] text-gray-400 mb-0.5 font-medium">出发</div>
                    <div className="text-[13px] text-gray-800 font-black leading-none">{itineraryInfo.departureDay}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mb-8">
              <span className="text-[12px] font-bold text-gray-400">邀请有效期：24小时</span>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button 
                onClick={handleCopyLink}
                className="flex-1 bg-white border border-gray-200 text-gray-900 flex items-center justify-center py-3.5 rounded-full active:scale-95 transition-transform shadow-sm gap-2"
              >
                <Link className="w-5 h-5 text-gray-900" />
                <span className="text-[15px] font-black">复制链接</span>
              </button>
              <button 
                onClick={() => {
                  onClose();
                  navigate('/wechat-select-friend');
                }}
                className="flex-[1.5] bg-[#222222] text-white flex items-center justify-center py-3.5 rounded-full active:scale-95 transition-transform shadow-md gap-2"
              >
                <MessageCircle className="w-5 h-5 text-white" />
                <span className="text-[15px] font-black">微信邀请</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
