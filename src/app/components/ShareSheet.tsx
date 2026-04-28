import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, MoreHorizontal, Link as LinkIcon, Image as ImageIcon 
} from 'lucide-react';
import { useNavigate } from 'react-router';

interface ShareSheetProps {
  isOpen: boolean;
  onClose: () => void;
  itineraryTitle?: string;
}

export function ShareSheet({ isOpen, onClose, itineraryTitle }: ShareSheetProps) {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleGenerateImage = () => {
    onClose();
    if (itineraryTitle) {
      navigate('/image-preview', { state: { itineraryTitle } });
    } else {
      showToast('暂无生成长图/海报数据');
    }
  };

  return (
    <>
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-28 left-1/2 -translate-x-1/2 z-[60] bg-black/80 text-white px-4 py-2.5 rounded-full text-[14px] font-bold shadow-lg whitespace-nowrap"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            key="share-backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-[50]"
            onClick={onClose}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            key="share-sheet"
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 w-full bg-[#F7F8FA] rounded-t-[24px] z-[55] pb-8"
          >
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1.5 bg-gray-300 rounded-full" />
              </div>
              <h3 className="text-center text-[16px] font-black text-gray-900 mb-6">分享至</h3>
              
              <div className="flex justify-around px-6 mb-8">
                <button className="flex flex-col items-center gap-2 active:scale-95 transition-transform" onClick={() => showToast('已分享至微信好友')}>
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white shadow-sm">
                    <MessageCircle size={24} />
                  </div>
                  <span className="text-[12px] font-bold text-gray-600">微信好友</span>
                </button>
                <button className="flex flex-col items-center gap-2 active:scale-95 transition-transform" onClick={() => showToast('已分享至朋友圈')}>
                  <div className="w-12 h-12 bg-emerald-400 rounded-full flex items-center justify-center text-white shadow-sm">
                    <div className="w-6 h-6 border-2 border-white rounded-full"></div>
                  </div>
                  <span className="text-[12px] font-bold text-gray-600">朋友圈</span>
                </button>
                <button className="flex flex-col items-center gap-2 active:scale-95 transition-transform" onClick={() => showToast('已分享至QQ')}>
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-sm">
                    <div className="w-5 h-5 bg-white rounded-full"></div>
                  </div>
                  <span className="text-[12px] font-bold text-gray-600">QQ</span>
                </button>
                <button className="flex flex-col items-center gap-2 active:scale-95 transition-transform" onClick={() => showToast('复制成功')}>
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-700 shadow-sm">
                    <LinkIcon size={24} />
                  </div>
                  <span className="text-[12px] font-bold text-gray-600">复制链接</span>
                </button>
              </div>

              <div className="flex justify-around px-12 mb-6">
                <button className="flex flex-col items-center gap-2 active:scale-95 transition-transform" onClick={handleGenerateImage}>
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-orange-500 shadow-sm border border-gray-100">
                    <ImageIcon size={28} strokeWidth={2} />
                  </div>
                  <span className="text-[12px] font-bold text-gray-700">生成长图</span>
                </button>
                <button className="flex flex-col items-center gap-2 active:scale-95 transition-transform" onClick={handleGenerateImage}>
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-purple-500 shadow-sm border border-gray-100">
                    <ImageIcon size={28} strokeWidth={2} />
                  </div>
                  <span className="text-[12px] font-bold text-gray-700">生成海报</span>
                </button>
                <button className="flex flex-col items-center gap-2 active:scale-95 transition-transform" onClick={() => showToast('更多分享方式')}>
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-gray-600 shadow-sm border border-gray-100">
                    <MoreHorizontal size={28} />
                  </div>
                  <span className="text-[12px] font-bold text-gray-700">更多</span>
                </button>
              </div>
              
              <div className="px-4">
                <button 
                  onClick={onClose}
                  className="w-full py-3.5 bg-white rounded-xl text-[16px] font-black text-gray-900 active:scale-[0.98] transition-transform"
                >
                  取消
                </button>
              </div>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}