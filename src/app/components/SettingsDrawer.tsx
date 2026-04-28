import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router';
import { 
  Building2, 
  Receipt, 
  Plane, 
  FileText, 
  User, 
  ShieldCheck, 
  Bell, 
  Lock, 
  Trash2, 
  MessageCircle, 
  Info, 
  UserPlus, 
  Share2,
  ChevronRight
} from 'lucide-react';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsDrawer({ isOpen, onClose }: SettingsDrawerProps) {
  const navigate = useNavigate();

  const menuGroups = [
    {
      items: [
        { id: 'bank', icon: Building2, label: '我的银行' },
        { id: 'transactions', icon: Receipt, label: '资金流水' },
        { id: 'travel-info', icon: Plane, label: '出行信息' },
        { id: 'receipts', icon: FileText, label: '报销凭证' },
      ]
    },
    {
      items: [
        { id: 'profile', icon: User, label: '个人主页' },
        { id: 'security', icon: ShieldCheck, label: '账户安全' },
        { id: 'notifications', icon: Bell, label: '通知设置' },
        { id: 'privacy', icon: Lock, label: '隐私设置' },
        { id: 'clear-cache', icon: Trash2, label: '清除缓存', value: '128MB' },
        { id: 'contact-dev', icon: MessageCircle, label: '和开发者聊聊' },
        { id: 'about', icon: Info, label: '关于我们', value: 'v1.0.0' },
      ]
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
            className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[320px] bg-[#F8F9FA] z-[65] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="pt-safe flex items-center px-5 py-4 shrink-0 bg-white">
              <h2 className="text-[18px] font-black text-gray-900 tracking-tight">更多功能</h2>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto pb-safe">
              <div className="px-4 py-4 space-y-4">
                {menuGroups.map((group, groupIdx) => (
                  <div key={groupIdx} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                    {group.items.map((item, itemIdx) => (
                      <button
                        key={item.id}
                        className={`w-full flex items-center justify-between p-4 active:bg-gray-50 transition-colors ${
                          itemIdx !== group.items.length - 1 ? 'border-b border-gray-50' : ''
                        }`}
                        onClick={() => {
                          // Mock click action
                          console.log('Clicked', item.label);
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <item.icon size={20} className="text-gray-700" strokeWidth={2} />
                          <span className="text-[15px] font-bold text-gray-900">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {item.value && <span className="text-[13px] text-gray-400 font-medium">{item.value}</span>}
                          <ChevronRight size={16} className="text-gray-300" strokeWidth={2.5} />
                        </div>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Action Area */}
            <div className="p-4 pb-safe-bottom bg-white border-t border-gray-100 mt-auto shrink-0">
              <div className="flex gap-3">
                <button className="flex-1 bg-gray-50 py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform border border-gray-100">
                  <UserPlus size={18} className="text-gray-800" strokeWidth={2.5} />
                  <span className="text-[14px] font-bold text-gray-900">邀请好友</span>
                </button>
                <div className="w-[1px] bg-gray-200 self-stretch my-2"></div>
                <button className="flex-1 bg-gray-50 py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform border border-gray-100">
                  <Share2 size={18} className="text-gray-800" strokeWidth={2.5} />
                  <span className="text-[14px] font-bold text-gray-900">分享主页</span>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}