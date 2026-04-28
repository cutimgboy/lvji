import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface NavigationSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NavigationSheet({ isOpen, onClose }: NavigationSheetProps) {
  const mapApps = [
    {
      id: 'amap',
      name: '高德地图',
      icon: 'https://play-lh.googleusercontent.com/fL3sT-V1G8Pj3pSXYw5R-j6gD_h6cO0dC4b9T4C6wY8n7C4V-4r2H6E_b7D_1Q_0g_o=w240-h480-rw' // using generic map icon
    },
    {
      id: 'google',
      name: '谷歌地图',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Google_Maps_icon_%282020%29.svg/512px-Google_Maps_icon_%282020%29.svg.png'
    },
    {
      id: 'apple',
      name: 'Apple地图',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/AppleMaps_logo.svg/512px-AppleMaps_logo.svg.png'
    },
    {
      id: 'baidu',
      name: '百度地图',
      icon: 'https://play-lh.googleusercontent.com/T0b7q7Qx3X3q6oX1_8c_4_6y_6k_z_7f_3g_6E_s_s_5E_k_4E_8a_x_1F_z_1A_5L_g=w240-h480-rw' // generic map icon
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[60]"
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 w-full bg-white rounded-t-[24px] z-[65] pb-safe flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-center p-4 border-b border-gray-100 relative shrink-0">
              <h2 className="text-[16px] font-black text-gray-900">选择导航方式</h2>
              <button 
                onClick={onClose}
                className="absolute right-4 text-[14px] font-bold text-gray-500 active:scale-95"
              >
                取消
              </button>
            </div>

            {/* List */}
            <div className="p-4 grid grid-cols-4 gap-4 pb-12">
              {mapApps.map((app) => (
                <button
                  key={app.id}
                  onClick={() => {
                    // Mock navigation
                    onClose();
                  }}
                  className="flex flex-col items-center gap-3 active:scale-95 transition-transform"
                >
                  <div className="w-14 h-14 bg-gray-50 rounded-[14px] flex items-center justify-center shadow-sm overflow-hidden border border-gray-100 p-1">
                    {app.icon ? (
                       <ImageWithFallback src={app.icon} alt={app.name} className="w-10 h-10 object-contain" />
                    ) : (
                       <Navigation size={24} className="text-blue-500" strokeWidth={2} />
                    )}
                  </div>
                  <span className="text-[12px] font-bold text-gray-800">{app.name}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
