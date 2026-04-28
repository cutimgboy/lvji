import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, MoreHorizontal } from 'lucide-react';
import { InviteSheet } from '../components/InviteSheet';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function MemberManagement() {
  const navigate = useNavigate();
  const [showInviteSheet, setShowInviteSheet] = useState(false);

  const handleCopyLink = () => {
    toast.success('复制成功', {
      position: 'bottom-center',
      className: 'mb-10 w-fit mx-auto rounded-full bg-gray-800 text-white border-none text-[13px] font-bold px-6 py-3',
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-4 sticky top-0 z-20 flex justify-between items-center shadow-sm">
        <button onClick={() => {
          if (window.history.state && window.history.state.idx > 0) {
            navigate(-1);
          } else {
            navigate('/itinerary-settings');
          }
        }} className="p-1 active:scale-95 transition-transform">
          <ChevronLeft className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
        </button>
        <h1 className="text-[17px] font-black text-gray-900 tracking-tight">成员管理</h1>
        <div className="w-8"></div> {/* Spacer for alignment */}
      </div>

      <div className="px-5 pt-6">
        <h2 className="text-[15px] font-black text-gray-900 mb-4">全部成员 (2)</h2>
        
        <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
          {/* Owner */}
          <div className="flex justify-between items-center p-3 border-b border-gray-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=100&q=80" alt="avatar" className="w-full h-full object-cover" />
              </div>
              <span className="text-[15px] font-bold text-gray-900">我是主理人</span>
            </div>
            <span className="text-[12px] font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded">创建者</span>
          </div>
          
          {/* Member */}
          <div className="flex justify-between items-center p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" alt="avatar" className="w-full h-full object-cover" />
              </div>
              <span className="text-[15px] font-bold text-gray-900">微信昵称</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-bold text-gray-400">受邀者</span>
              <button className="p-1 text-gray-400">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Area */}
      <div className="fixed bottom-0 left-0 w-full bg-white px-5 py-4 pb-8 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] rounded-t-3xl z-10">
        <button 
          onClick={() => setShowInviteSheet(true)}
          className="w-full bg-black text-white text-[16px] font-bold py-4 rounded-full active:scale-95 transition-transform shadow-lg shadow-black/20"
        >
          邀请好友
        </button>
      </div>

      <InviteSheet isOpen={showInviteSheet} onClose={() => setShowInviteSheet(false)} />
    </div>
  );
}