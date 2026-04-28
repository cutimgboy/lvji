import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { 
  ChevronLeft, Copy, Share, UserPlus, Users, ChevronRight, 
  HelpCircle, Headset, CheckCircle2, Clock, Wallet, Gift, AlignLeft
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Earnings() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('全部');

  const friends = [
    { id: 1, name: '小*明', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&q=80', amount: 156 },
    { id: 2, name: '小*红', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', amount: 89 },
  ];

  const transactions = [
    { id: 1, type: 'invite', title: '好友"张*伟"下单酒店', amount: 32.5, date: '2026-04-11 14:30', status: '已入账' },
    { id: 2, type: 'self', title: '本人预订"半藏门特例酒店"', amount: 68.0, date: '2026-04-10 20:15', status: '待入账' },
    { id: 3, type: 'invite', title: '好友"李*丽"首单奖励', amount: 10.0, date: '2026-04-09 09:00', status: '已入账' },
    { id: 4, type: 'self', title: '本人预订"福田高铁站门票"', amount: 15.0, date: '2026-04-08 11:20', status: '订单已取消' },
    { id: 5, type: 'invite', title: '好友"王*刚"预订机票', amount: 45.0, date: '2026-04-07 16:45', status: '已失效' },
  ];

  const statusOrder: Record<string, number> = {
    '待入账': 1,
    '已入账': 2,
    '订单已取消': 3,
    '已失效': 4
  };

  const filteredTransactions = transactions
    .filter(t => {
      if (activeTab === '全部') return true;
      if (activeTab === '本人') return t.type === 'self';
      if (activeTab === '邀请') return t.type === 'invite';
      return true;
    })
    .sort((a, b) => {
      // 按照 待入账 > 已入账 > 订单已取消 > 已失效 排序
      const orderA = statusOrder[a.status] || 99;
      const orderB = statusOrder[b.status] || 99;
      if (orderA !== orderB) {
        return orderA - orderB;
      }
      // 状态相同时按时间倒序
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

  return (
    <div className="flex flex-col h-screen bg-[#F8F9FA] font-sans overflow-hidden">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl pt-14 pb-3 px-4 flex items-center justify-between sticky top-0 z-50 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
        <button 
          onClick={() => navigate('/profile')} 
          className="w-10 h-10 flex items-center justify-center -ml-2 active:opacity-50 transition-opacity z-10"
        >
          <ChevronLeft className="w-6 h-6 text-slate-800" strokeWidth={2.5} />
        </button>
        <h1 className="text-[17px] font-bold text-slate-900 tracking-tight absolute left-1/2 -translate-x-1/2">我的返现收益</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 overflow-y-auto pb-safe [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {/* Main Earnings Card */}
        <div className="mx-4 mt-4 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-[28px] transform rotate-1 opacity-20 blur-sm"></div>
          
          <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-[28px] p-6 shadow-[0_12px_32px_rgba(245,158,11,0.25)] relative overflow-hidden text-white">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-600/20 rounded-full blur-xl -ml-10 -mb-10"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-1 opacity-90">
                <div className="flex items-center gap-2">
                  <Wallet className="w-4 h-4" />
                  <span className="text-[13px] font-bold tracking-wide">总收益 (元)</span>
                </div>
                <button 
                  onClick={() => navigate('/help-center')}
                  className="flex items-center gap-1 text-[11px] font-medium bg-white/20 hover:bg-white/30 active:bg-white/40 px-2.5 py-1 rounded-full transition-colors border border-white/20 backdrop-blur-sm"
                >
                  <HelpCircle className="w-3 h-3" />
                  返现说明
                </button>
              </div>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-2xl font-black">¥</span>
                <span className="text-5xl font-black tracking-tighter tabular-nums">1,330</span>
                <span className="text-xl font-bold">.00</span>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex flex-col gap-4">
                <div className="flex items-center justify-between px-1">
                  <div className="flex flex-col">
                    <span className="text-[12px] font-medium text-white/80 mb-0.5">可提现</span>
                    <span className="text-[20px] font-black tabular-nums leading-tight">¥890.00</span>
                  </div>
                  <div className="w-[1px] h-10 bg-white/20"></div>
                  <div className="flex flex-col">
                    <span className="text-[12px] font-medium text-white/80 mb-0.5">冻结中</span>
                    <span className="text-[20px] font-black tabular-nums leading-tight opacity-90">¥120.00</span>
                  </div>
                  <div className="w-[1px] h-10 bg-white/20"></div>
                  <div className="flex flex-col">
                    <span className="text-[12px] font-medium text-white/80 mb-0.5">待入账</span>
                    <span className="text-[20px] font-black tabular-nums leading-tight opacity-90">¥320.00</span>
                  </div>
                </div>
                
                <button className="w-full bg-white text-orange-500 py-3 rounded-xl font-bold text-[14px] shadow-sm active:scale-[0.98] transition-transform flex items-center justify-center gap-1">
                  立即提现 <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Invite Banner */}
        <div className="mx-4 mt-4 bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-amber-50">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500">
              <Gift className="w-4 h-4" />
            </div>
            <h2 className="text-[16px] font-bold text-slate-900 tracking-tight">邀请好友赚更多</h2>
            <div className="ml-auto bg-amber-100/50 text-amber-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
              最高返¥200/人
            </div>
          </div>
          
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between mb-4 border border-slate-100/50">
            <div>
              <div className="text-[11px] text-slate-500 font-medium mb-1">您的专属邀请码</div>
              <div className="text-[22px] font-black text-slate-800 tracking-widest font-mono">A8X3F2</div>
            </div>
            <button className="w-10 h-10 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-slate-600 active:scale-95 transition-transform">
              <Copy className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex gap-3">
            <button className="flex-1 py-3.5 rounded-2xl bg-slate-100 text-slate-700 font-bold text-[14px] flex items-center justify-center gap-2 active:bg-slate-200 transition-colors">
              <Share className="w-4 h-4" /> 分享海报
            </button>
            <button className="flex-[2] py-3.5 rounded-2xl bg-[#ff4a4a] text-white font-bold text-[14px] shadow-[0_4px_12px_rgba(255,74,74,0.25)] flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
              <UserPlus className="w-4 h-4" /> 邀请好友
            </button>
          </div>
        </div>

        {/* Invited Friends */}
        <div className="mx-4 mt-4 bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-50">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                <Users className="w-4 h-4" />
              </div>
              <h2 className="text-[16px] font-bold text-slate-900 tracking-tight">我已邀请的好友</h2>
              <span className="text-[13px] font-bold text-slate-500">(12人)</span>
            </div>
            <button className="text-[12px] font-bold text-slate-400 flex items-center">
              查看全部 <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          
          <div className="space-y-4 mt-2">
            {friends.map(friend => (
              <div key={friend.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ImageWithFallback src={friend.avatar} alt={friend.name} className="w-10 h-10 rounded-full object-cover border border-slate-100" />
                  <span className="text-[14px] font-bold text-slate-800">{friend.name}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[11px] text-slate-500 font-medium mb-0.5">为我贡献</span>
                  <span className="text-[15px] font-black text-amber-500">+¥{friend.amount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <div className="mx-4 mt-4 bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-50 mb-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                <AlignLeft className="w-4 h-4" />
              </div>
              <h2 className="text-[16px] font-bold text-slate-900 tracking-tight">收益明细</h2>
            </div>
            
            <div className="flex bg-slate-100/80 p-1 rounded-xl">
              {['全部', '本人', '邀请'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-bold transition-colors ${
                    activeTab === tab ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          
          <div className="space-y-5">
            {filteredTransactions.map(tx => (
              <div key={tx.id} className="flex gap-3 border-b border-slate-50 pb-5 last:border-0 last:pb-0">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                  {tx.type === 'invite' ? (
                    <Users className="w-5 h-5 text-blue-500" />
                  ) : (
                    <Wallet className="w-5 h-5 text-amber-500" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-[14px] font-bold text-slate-800 leading-tight pr-4">{tx.title}</h3>
                    <span className="text-[16px] font-black text-slate-900 tabular-nums shrink-0">+¥{tx.amount.toFixed(1)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center mt-1.5">
                    <span className="text-[11px] text-slate-400 font-medium font-mono">{tx.date}</span>
                    <span className={`text-[11px] font-bold flex items-center gap-1 ${
                      tx.status === '已入账' ? 'text-emerald-500' : 
                      tx.status === '待入账' ? 'text-amber-500' :
                      'text-slate-400'
                    }`}>
                      {tx.status === '已入账' ? <CheckCircle2 className="w-3 h-3" /> : 
                       tx.status === '待入账' ? <Clock className="w-3 h-3" /> : null}
                      {tx.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 py-3 border border-slate-100 rounded-xl text-[12px] font-bold text-slate-500 active:bg-slate-50 transition-colors">
            ———— 加载更多 ————
          </button>
        </div>

        {/* Footer Links */}
        <div className="flex justify-center items-center gap-4 pb-12 pt-2 text-slate-400">
          <button 
            onClick={() => navigate('/help-center')}
            className="flex items-center gap-1.5 text-[12px] font-bold hover:text-slate-600 transition-colors"
          >
            <HelpCircle className="w-4 h-4" /> 常见问题
          </button>
          <div className="w-[1px] h-3 bg-slate-300"></div>
          <button className="flex items-center gap-1.5 text-[12px] font-bold hover:text-slate-600 transition-colors">
            <Headset className="w-4 h-4" /> 联系客服
          </button>
        </div>
      </div>
    </div>
  );
}