import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function ImagePreview() {
  const location = useLocation();
  const navigate = useNavigate();
  const itineraryTitle = location.state?.itineraryTitle || '行程分享';
  
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleDownload = () => {
    showToast('图片已保存到相册');
    setTimeout(() => {
      navigate(-1);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black flex flex-col">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-28 left-1/2 -translate-x-1/2 z-50 bg-white/20 backdrop-blur-md text-white px-4 py-2.5 rounded-full text-[14px] font-bold shadow-lg whitespace-nowrap border border-white/30"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between px-5 py-12 pb-4 bg-gradient-to-b from-black/80 to-transparent absolute top-0 w-full z-10">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center active:scale-90 text-white">
          <X size={24} />
        </button>
        <span className="text-white font-black text-[16px]">生成预览</span>
        <div className="w-10 h-10"></div>
      </div>
      
      <div className="flex-1 overflow-y-auto no-scrollbar pt-28 pb-32 px-6 flex justify-center items-center">
        <div className="bg-white p-4 pb-6 rounded-2xl shadow-2xl max-w-[320px] w-full transform -rotate-1">
          <div className="w-full aspect-[4/5] rounded-xl overflow-hidden mb-4 relative">
            <ImageWithFallback src="https://images.unsplash.com/photo-1546412414-e1885259563a?w=500&q=80" alt="Cover" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-4 left-4 pr-4">
              <h2 className="text-white text-[24px] font-black leading-tight drop-shadow-md">{itineraryTitle}</h2>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12px] font-bold text-gray-500 mb-0.5">长按保存图片</p>
              <p className="text-[10px] text-gray-400">或点击下方下载按钮</p>
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-gray-800 border-dashed rounded flex items-center justify-center text-[10px] font-bold">QR</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full px-6 py-8 bg-gradient-to-t from-black/90 to-transparent flex gap-4">
        <button 
          onClick={handleDownload}
          className="flex-1 bg-white text-black py-4 rounded-full text-[16px] font-black flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <Download size={20} strokeWidth={2.5} /> 下载图片
        </button>
      </div>
    </div>
  );
}