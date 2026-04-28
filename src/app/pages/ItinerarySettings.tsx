import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Lock, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const INITIAL_STATE = {
  name: '深圳市旅游',
  permission: '受邀者可见',
  duration: 4,
  autoMapStart: true,
  longDistTransport: '驾车',
  shortDistTransport: '步行'
};

export default function ItinerarySettings() {
  const navigate = useNavigate();
  const [name, setName] = useState(INITIAL_STATE.name);
  const [permission, setPermission] = useState(INITIAL_STATE.permission);
  const [duration, setDuration] = useState(INITIAL_STATE.duration);
  const [autoMapStart, setAutoMapStart] = useState(INITIAL_STATE.autoMapStart);
  
  // Bottom sheets state
  const [showPermissionSheet, setShowPermissionSheet] = useState(false);
  const [showDurationSheet, setShowDurationSheet] = useState(false);
  const [showTransportSheet, setShowTransportSheet] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  
  const [tempDuration, setTempDuration] = useState(duration);

  // Transport state
  const [longDistTransport, setLongDistTransport] = useState(INITIAL_STATE.longDistTransport);
  const [shortDistTransport, setShortDistTransport] = useState(INITIAL_STATE.shortDistTransport);

  const isModified = useMemo(() => {
    return name !== INITIAL_STATE.name ||
           permission !== INITIAL_STATE.permission ||
           duration !== INITIAL_STATE.duration ||
           autoMapStart !== INITIAL_STATE.autoMapStart ||
           longDistTransport !== INITIAL_STATE.longDistTransport ||
           shortDistTransport !== INITIAL_STATE.shortDistTransport;
  }, [name, permission, duration, autoMapStart, longDistTransport, shortDistTransport]);

  const handleSave = () => {
    if (!isModified) return;
    toast.success('修改成功', {
      position: 'bottom-center',
      className: 'mb-10 w-fit mx-auto rounded-full bg-gray-800 text-white border-none text-[13px] font-bold px-6 py-3',
    });
    navigate(-1);
  };

  const handleSaveDuration = () => {
    if (tempDuration < duration) {
      setShowConfirmDialog(true);
    } else {
      setDuration(tempDuration);
      setShowDurationSheet(false);
    }
  };

  const confirmDurationChange = () => {
    setDuration(tempDuration);
    setShowConfirmDialog(false);
    setShowDurationSheet(false);
  };

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/shenzhen-itinerary');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-4 sticky top-0 z-20 flex justify-between items-center shadow-sm">
        <button onClick={handleBack} className="p-1 active:scale-95 transition-transform">
          <ChevronLeft className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
        </button>
        <h1 className="text-[17px] font-black text-gray-900 tracking-tight">行程设置</h1>
        <div className="w-8"></div>
      </div>

      <div className="px-5 pt-6 space-y-6">
        {/* Custom Cover */}
        <div>
          <h3 className="text-[13px] font-bold text-gray-500 mb-3">自定义封面</h3>
          <div className="flex gap-3">
            <button className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 active:scale-95 transition-transform">
              <Plus className="w-6 h-6 text-gray-300" strokeWidth={2.5} />
            </button>
            <div className="w-16 h-16 rounded-2xl overflow-hidden relative shadow-sm">
              <img src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=200&q=80" alt="cover" className="w-full h-full object-cover" />
              <div className="absolute top-1 left-1 bg-black/40 backdrop-blur-sm text-white text-[9px] font-bold px-1.5 rounded">封面</div>
            </div>
          </div>
        </div>

        {/* Name */}
        <div>
          <h3 className="text-[13px] font-bold text-gray-500 mb-3">名字</h3>
          <div className="bg-white rounded-2xl px-4 py-4 shadow-sm border border-gray-100">
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-[16px] font-black text-gray-900 outline-none placeholder-gray-300"
              placeholder="请输入行程名字"
            />
          </div>
        </div>

        {/* Permission */}
        <div>
          <h3 className="text-[13px] font-bold text-gray-500 mb-3">权限设置</h3>
          <div 
            onClick={() => setShowPermissionSheet(true)}
            className="bg-white rounded-2xl px-4 py-4 shadow-sm border border-gray-100 flex justify-between items-center active:scale-[0.98] transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-gray-700" strokeWidth={2} />
              <span className="text-[16px] font-bold text-gray-900">{permission}</span>
            </div>
            <span className="text-[13px] font-bold text-gray-300">修改</span>
          </div>
        </div>

        {/* Duration */}
        <div>
          <h3 className="text-[13px] font-bold text-gray-500 mb-3">周期</h3>
          <div 
            onClick={() => {
              setTempDuration(duration);
              setShowDurationSheet(true);
            }}
            className="bg-white rounded-2xl px-4 py-4 shadow-sm border border-gray-100 flex justify-between items-center active:scale-[0.98] transition-transform cursor-pointer"
          >
            <span className="text-[16px] font-black text-gray-900">{duration}天</span>
            <span className="text-[13px] font-bold text-gray-300">修改</span>
          </div>
        </div>

        {/* Transport Preference */}
        <div>
          <h3 className="text-[13px] font-bold text-gray-500 mb-3">交通偏好</h3>
          <div 
            onClick={() => setShowTransportSheet(true)}
            className="bg-white rounded-2xl px-4 py-4 shadow-sm border border-gray-100 flex justify-between items-center active:scale-[0.98] transition-transform cursor-pointer"
          >
            <span className="text-[16px] font-bold text-gray-900">{longDistTransport} + {shortDistTransport}</span>
            <span className="text-[13px] font-bold text-gray-300">修改</span>
          </div>
        </div>

        {/* Start Point Display */}
        <div>
          <h3 className="text-[13px] font-bold text-gray-500 mb-3">起点展示</h3>
          <div className="bg-white rounded-2xl px-4 py-4 shadow-sm border border-gray-100 flex justify-between items-center">
            <span className="text-[16px] font-bold text-gray-900">自动映射前一日终点住宿</span>
            <div 
              onClick={() => setAutoMapStart(!autoMapStart)}
              className={`w-12 h-7 rounded-full p-1 cursor-pointer transition-colors ${autoMapStart ? 'bg-[#00D1FF]' : 'bg-gray-200'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${autoMapStart ? 'translate-x-5' : 'translate-x-0'}`} />
            </div>
          </div>
          <p className="text-[11px] text-gray-400 mt-2 font-medium px-2">仅前一日最后地点为住宿时，可默认展示为次日起点</p>
        </div>

        {/* Member Management */}
        <div>
          <h3 className="text-[13px] font-bold text-gray-500 mb-3">成员管理</h3>
          <div 
            onClick={() => navigate('/member-management')}
            className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100 flex justify-between items-center active:scale-[0.98] transition-transform cursor-pointer"
          >
            <span className="text-[16px] font-bold text-gray-900">已邀请 <span className="text-gray-400 text-[14px]">1/10</span></span>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full overflow-hidden">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" alt="avatar" className="w-full h-full object-cover" />
              </div>
              <ChevronLeft className="w-4 h-4 rotate-180 text-gray-300" />
            </div>
          </div>
        </div>

        {/* History Version */}
        <div>
          <h3 className="text-[13px] font-bold text-gray-500 mb-3">历史版本</h3>
          <div className="bg-white rounded-2xl px-4 py-4 shadow-sm border border-gray-100 flex justify-between items-center active:scale-[0.98] transition-transform cursor-pointer">
            <div className="flex items-baseline gap-2">
              <span className="text-[16px] font-bold text-gray-900">刚刚</span>
              <span className="text-[13px] font-bold text-gray-400">最近更新</span>
            </div>
            <ChevronLeft className="w-4 h-4 rotate-180 text-gray-300" />
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="px-5 mt-10 mb-8 flex gap-4">
        <button className="flex-1 bg-[#F5F6F8] text-gray-900 text-[16px] font-bold py-4 rounded-full active:scale-95 transition-transform shadow-sm">
          删除旅行
        </button>
        <button 
          onClick={handleSave}
          disabled={!isModified}
          className={`flex-1 text-[16px] font-bold py-4 rounded-full transition-all ${
            isModified 
              ? 'bg-[#222222] text-white active:scale-95 shadow-md' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          保存
        </button>
      </div>

      {/* Permission Sheet */}
      <AnimatePresence>
        {showPermissionSheet && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowPermissionSheet(false)}
              className="fixed inset-0 bg-black/40 z-50"
            />
            <motion.div 
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 w-full bg-white rounded-t-3xl z-50 pb-8 px-5 pt-4"
            >
              <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6" />
              <h2 className="text-[18px] font-black text-gray-900 mb-6 text-center">权限设置</h2>
              <div className="space-y-4">
                {['仅个人可见', '受邀者可见', '全部可见'].map((opt) => (
                  <div 
                    key={opt}
                    onClick={() => {
                      setPermission(opt);
                      setShowPermissionSheet(false);
                    }}
                    className="flex justify-between items-center py-3 border-b border-gray-50 cursor-pointer"
                  >
                    <span className={`text-[16px] font-bold ${permission === opt ? 'text-black' : 'text-gray-500'}`}>{opt}</span>
                    {permission === opt && <Check className="w-5 h-5 text-black" strokeWidth={3} />}
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Duration Sheet */}
      <AnimatePresence>
        {showDurationSheet && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowDurationSheet(false)}
              className="fixed inset-0 bg-black/40 z-50"
            />
            <motion.div 
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 w-full bg-white rounded-t-3xl z-50 pb-8 px-5 pt-4"
            >
              <div className="flex justify-between items-center mb-6">
                <button onClick={() => setShowDurationSheet(false)} className="text-[15px] font-bold text-gray-500">取消</button>
                <h2 className="text-[18px] font-black text-gray-900">选择天数</h2>
                <button onClick={handleSaveDuration} className="text-[15px] font-bold text-black">保存</button>
              </div>
              <div className="h-[240px] overflow-y-auto snap-y snap-mandatory no-scrollbar relative flex flex-col items-center">
                <div className="absolute top-1/2 -translate-y-1/2 w-full h-[48px] bg-gray-50 rounded-xl -z-10" />
                {/* Add padding at the top and bottom to allow scrolling to the first/last items */}
                <div className="h-[96px] shrink-0" />
                {Array.from({length: 30}, (_, i) => i + 1).map((day) => (
                  <div 
                    key={day}
                    onClick={() => setTempDuration(day)}
                    className={`h-[48px] shrink-0 flex items-center justify-center snap-center cursor-pointer w-full text-center transition-colors ${
                      tempDuration === day ? 'text-[22px] font-black text-black' : 'text-[16px] font-bold text-gray-400'
                    }`}
                  >
                    {day} 天
                  </div>
                ))}
                <div className="h-[96px] shrink-0" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Confirm Dialog */}
      <AnimatePresence>
        {showConfirmDialog && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-8">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40"
              onClick={() => setShowConfirmDialog(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl w-full p-6 relative z-10"
            >
              <h3 className="text-[18px] font-black text-gray-900 text-center mb-3">确认修改日期？</h3>
              <p className="text-[14px] font-bold text-gray-500 text-center leading-relaxed mb-6">
                修改后的日期小于已编辑的日期，修改后，超出日期行程数据会被删除掉。
              </p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowConfirmDialog(false)}
                  className="flex-1 bg-gray-100 text-gray-900 text-[15px] font-bold py-3 rounded-full active:scale-95 transition-transform"
                >
                  取消
                </button>
                <button 
                  onClick={confirmDurationChange}
                  className="flex-1 bg-black text-white text-[15px] font-bold py-3 rounded-full active:scale-95 transition-transform"
                >
                  确认修改
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Transport Sheet */}
      <AnimatePresence>
        {showTransportSheet && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowTransportSheet(false)}
              className="fixed inset-0 bg-black/40 z-50"
            />
            <motion.div 
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 w-full bg-white rounded-t-[32px] z-50 pb-8 px-6 pt-8"
            >
              <h2 className="text-[24px] font-black text-gray-900 mb-1">选择你的出行方式</h2>
              <p className="text-[13px] font-bold text-gray-500 mb-8">出行方式会决定您的路程规划</p>
              
              <div className="space-y-8 mb-8">
                {/* Long Distance */}
                <div>
                  <h3 className="text-[15px] font-black text-gray-900 mb-4">直线距离 大于1公里</h3>
                  <div className="bg-[#F8F9FB] rounded-2xl p-2 flex justify-between">
                    {['步行', '骑行', '驾车', '公共交通'].map(method => (
                      <button
                        key={`long-${method}`}
                        onClick={() => setLongDistTransport(method)}
                        className={`flex-1 py-3 rounded-xl flex flex-col items-center gap-1.5 transition-all ${
                          longDistTransport === method ? 'bg-white shadow-sm' : 'bg-transparent text-gray-500'
                        }`}
                      >
                        {/* Placeholder icons */}
                        <div className={`w-6 h-6 flex items-center justify-center ${longDistTransport === method ? 'text-black' : 'text-gray-500'}`}>
                           {method === '步行' ? '🚶' : method === '骑行' ? '🚲' : method === '驾车' ? '🚗' : '🚌'}
                        </div>
                        <span className={`text-[12px] font-bold ${longDistTransport === method ? 'text-gray-900' : 'text-gray-500'}`}>{method}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Short Distance */}
                <div>
                  <h3 className="text-[15px] font-black text-gray-900 mb-4">直线距离 小于1公里</h3>
                  <div className="bg-[#F8F9FB] rounded-2xl p-2 flex justify-between">
                    {['步行', '骑行', '驾车', '公共交通'].map(method => (
                      <button
                        key={`short-${method}`}
                        onClick={() => setShortDistTransport(method)}
                        className={`flex-1 py-3 rounded-xl flex flex-col items-center gap-1.5 transition-all ${
                          shortDistTransport === method ? 'bg-white shadow-sm' : 'bg-transparent text-gray-500'
                        }`}
                      >
                        <div className={`w-6 h-6 flex items-center justify-center ${shortDistTransport === method ? 'text-black' : 'text-gray-500'}`}>
                           {method === '步行' ? '🚶' : method === '骑行' ? '🚲' : method === '驾车' ? '🚗' : '🚌'}
                        </div>
                        <span className={`text-[12px] font-bold ${shortDistTransport === method ? 'text-gray-900' : 'text-gray-500'}`}>{method}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setShowTransportSheet(false)}
                  className="flex-1 bg-white border border-gray-100 text-gray-900 text-[16px] font-bold py-4 rounded-full active:scale-95 transition-transform shadow-sm"
                >
                  取消
                </button>
                <button 
                  onClick={() => setShowTransportSheet(false)}
                  className="flex-1 bg-black text-white text-[16px] font-bold py-4 rounded-full active:scale-95 transition-transform shadow-lg shadow-black/20"
                >
                  保存
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}