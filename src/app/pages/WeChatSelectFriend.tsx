import React from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft } from 'lucide-react';

export default function WeChatSelectFriend() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header */}
      <div className="bg-[#EDEDED] px-4 pt-12 pb-4 sticky top-0 z-20 flex justify-between items-center">
        <button onClick={() => navigate(-1)} className="p-1 active:scale-95 transition-transform flex items-center">
          <ChevronLeft className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
        </button>
        <h1 className="text-[17px] font-bold text-gray-900 tracking-tight">选择联系人</h1>
        <div className="w-8"></div>
      </div>

      <div className="px-5 pt-10 flex flex-col items-center justify-center opacity-50">
        <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
          <span className="text-[32px]">💬</span>
        </div>
        <p className="text-[16px] font-bold text-gray-500">微信选择好友页面（占位）</p>
        <p className="text-[13px] text-gray-400 mt-2">此页面在实际应用中将调用微信原生SDK</p>
      </div>
    </div>
  );
}