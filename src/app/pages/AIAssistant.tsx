import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router';
import { 
  ChevronLeft, 
  MessageSquarePlus, 
  Menu,
  ArrowRight,
  Link as LinkIcon,
  Train,
  Bed,
  ChevronDown,
  MapPin,
  Calendar,
  Plus,
  Send,
  X,
  MessageCircle,
  Clock
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const aiAvatar = 'https://api.dicebear.com/7.x/bottts/svg?seed=travel';

interface PlanData {
  destination: string;
  dates: string;
  preferences: string[];
}

interface Message {
  id: string;
  type: 'ai' | 'user';
  text?: string;
  cardType?: 'greeting' | 'route-plan' | 'link-import' | 'planning-progress' | 'planning-result';
  planData?: PlanData;
}

export default function AIAssistant() {
  const navigate = useNavigate();
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);
  const initialMessages: Message[] = [
    {
      id: 'welcome',
      type: 'ai',
      cardType: 'greeting'
    }
  ];
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [planDestination, setPlanDestination] = useState('');
  const [planDates, setPlanDates] = useState('');
  const [planPreferences, setPlanPreferences] = useState<string[]>([]);
  const [importLink, setImportLink] = useState('');

  const handleTogglePreference = (pref: string) => {
    setPlanPreferences(prev => 
      prev.includes(pref) ? prev.filter(p => p !== pref) : [...prev, pref]
    );
  };

  const handleStartPlanning = () => {
    const dest = planDestination || '山西省';
    const dates = planDates || '05.01-05.05';
    
    const progressId = Date.now().toString();
    setMessages(prev => [...prev, {
      id: progressId,
      type: 'ai',
      cardType: 'planning-progress',
      planData: {
        destination: dest,
        dates: dates,
        preferences: planPreferences
      }
    }]);

    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === progressId 
          ? { ...msg, cardType: 'planning-result' } 
          : msg
      ));
      
      const newItinerary = {
      id: Date.now(),
      category: '行程',
      type: '未开始',
      title: `${dest} ${dates.includes('-') ? '多' : '1'}日游`,
      date: dates.replace('-', ' 至 '),
      duration: '5天',
      members: '仅自己',
      btnText: '查看行程',
      path: dest.includes('山西') ? '/shanxi-itinerary' : '/shenzhen-itinerary',
      isAiGenerated: true,
      originalDates: dates // store original "05.01-05.05" for countdown calculation
    };
      
      const existingStr = localStorage.getItem('ai_generated_itineraries');
      let existing = [];
      if (existingStr) {
        try {
          existing = JSON.parse(existingStr);
          if (!Array.isArray(existing)) existing = [];
        } catch(e) {}
      }
      localStorage.setItem('ai_generated_itineraries', JSON.stringify([newItinerary, ...existing]));

    }, 3000);
  };

  const handleStartRecognition = () => {
    // Simulate parsed data from link (defaulting to Shenzhen for demo)
    const dest = importLink.includes('山西') ? '山西省' : '深圳市';
    const dates = '05.01-05.05';
    
    const progressId = Date.now().toString();
    setMessages(prev => [...prev, {
      id: progressId,
      type: 'ai',
      cardType: 'planning-progress',
      planData: {
        destination: dest,
        dates: dates,
        preferences: ['网红打卡', '拍照出片']
      }
    }]);

    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === progressId 
          ? { ...msg, cardType: 'planning-result' } 
          : msg
      ));
      
      const newItinerary = {
        id: Date.now(),
        category: '行程',
        type: '未开始',
        title: `${dest} ${dates.includes('-') ? '多' : '1'}日游`,
        date: dates.replace('-', ' 至 '),
        duration: '5天',
        members: '仅自己',
        btnText: '查看行程',
        path: dest.includes('山西') ? '/shanxi-itinerary' : '/shenzhen-itinerary',
        isAiGenerated: true,
        originalDates: dates
      };
      
      const existingStr = localStorage.getItem('ai_generated_itineraries');
      let existing = [];
      if (existingStr) {
        try {
          existing = JSON.parse(existingStr);
          if (!Array.isArray(existing)) existing = [];
        } catch(e) {}
      }
      localStorage.setItem('ai_generated_itineraries', JSON.stringify([newItinerary, ...existing]));

    }, 3000);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendText = (text: string) => {
    if (!text.trim()) return;
    
    // Add user message
    const newUserMsg: Message = { id: Date.now().toString(), type: 'user', text: text.trim() };
    setMessages(prev => [...prev, newUserMsg]);
    setInput('');
    
    // Simulate generic AI response
    setTimeout(() => {
      const aiResponse: Message = { 
        id: (Date.now() + 1).toString(), 
        type: 'ai', 
        text: '收到您的想法！让我想想该怎么为您安排最棒的旅程～' 
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleNewChat = () => {
    setMessages(initialMessages);
    setInput('');
  };

  const handleAction = (action: string) => {
    // Add user message
    const newUserMsg: Message = { id: Date.now().toString(), type: 'user', text: action };
    setMessages(prev => [...prev, newUserMsg]);
    
    setTimeout(() => {
      let aiResponse: Message;
      
      if (action === '规划路线') {
        aiResponse = { 
          id: (Date.now() + 1).toString(), 
          type: 'ai', 
          cardType: 'route-plan' 
        };
      } else if (action === '某书路线导入') {
        aiResponse = { 
          id: (Date.now() + 1).toString(), 
          type: 'ai', 
          cardType: 'link-import' 
        };
      } else {
        aiResponse = { 
          id: (Date.now() + 1).toString(), 
          type: 'ai', 
          text: '正在为您探索最优惠的选择...' 
        };
      }
      
      setMessages(prev => [...prev, aiResponse]);
    }, 600);
  };

  const renderGreetingCard = () => (
    <div className="bg-white rounded-[32px] rounded-bl-sm p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] w-[100%] max-w-[320px]">
      <div className="w-[52px] h-[52px] rounded-full overflow-hidden bg-[#eff6ff] mb-3 flex items-center justify-center">
        <ImageWithFallback src={aiAvatar} alt="AI" className="w-[85%] h-[85%] object-contain" />
      </div>
      
      <div className="text-[22px] mb-1 flex gap-1">👋😊👋</div>
      <h2 className="text-[20px] font-extrabold text-gray-900 mb-4">Hi，我是小游游</h2>

      <div className="flex gap-2.5">
        {/* Left Action Card */}
        <button 
          onClick={() => handleAction('规划路线')} 
          className="flex-[1.05] bg-white rounded-[20px] shadow-[0_2px_16px_rgba(0,0,0,0.06)] p-3 flex flex-col active:scale-[0.98] transition-transform text-left"
        >
          <div className="w-[54px] h-[54px] mb-2 bg-[#f0f9ff] rounded-xl overflow-hidden relative">
            {/* Hardcoded an unsplash image that looks like a polaroid stack as a placeholder */}
            <ImageWithFallback src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&q=80" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center justify-between mb-1 mt-1">
            <span className="font-extrabold text-[14px] text-gray-900 whitespace-nowrap">规划路线</span>
            <div className="w-[20px] h-[20px] bg-black rounded-full flex items-center justify-center text-white shrink-0 ml-1">
              <ArrowRight size={12} strokeWidth={3} />
            </div>
          </div>
          <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap">超省钱</span>
        </button>

        {/* Right Stacked Buttons */}
        <div className="flex-1 flex flex-col gap-2">
          <button onClick={() => handleAction('某书路线导入')} className="bg-white rounded-[16px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] py-2 px-2.5 flex items-center gap-1.5 active:scale-95 transition-transform border border-gray-50 flex-1">
            <LinkIcon size={15} className="text-[#f43f5e] shrink-0" strokeWidth={2.5} />
            <span className="text-[12px] font-bold text-gray-800 whitespace-nowrap">某书路线导入</span>
          </button>
          <button onClick={() => handleAction('找低价交通')} className="bg-white rounded-[16px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] py-2 px-2.5 flex items-center gap-1.5 active:scale-95 transition-transform border border-gray-50 flex-1">
            <Train size={15} className="text-[#0ea5e9] shrink-0" strokeWidth={2.5} />
            <span className="text-[12px] font-bold text-gray-800 whitespace-nowrap">找低价交通</span>
          </button>
          <button onClick={() => handleAction('帮我找酒店')} className="bg-white rounded-[16px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] py-2 px-2.5 flex items-center gap-1.5 active:scale-95 transition-transform border border-gray-50 flex-1">
            <Bed size={15} className="text-[#10b981] shrink-0" strokeWidth={2.5} />
            <span className="text-[12px] font-bold text-gray-800 whitespace-nowrap">帮我找酒店</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderRoutePlanCard = () => (
    <div className="bg-[#eafaf5] rounded-[28px] rounded-tl-sm p-5 w-[100%] max-w-[320px] shadow-sm relative overflow-hidden">
      <h3 className="font-extrabold text-[17px] text-gray-900 mb-3">你想去哪里？</h3>
      <div className="bg-white rounded-full px-4 py-3.5 flex items-center gap-3 mb-6 shadow-sm border border-white">
        <MapPin size={18} className="text-gray-400" />
        <input 
          type="text" 
          value={planDestination}
          onChange={(e) => setPlanDestination(e.target.value)}
          placeholder="山西省" 
          className="bg-transparent border-none outline-none w-full text-[15px] font-medium text-gray-900 placeholder-gray-400" 
        />
      </div>

      <h3 className="font-extrabold text-[17px] text-gray-900 mb-3">你想去多久？</h3>
      <div className="bg-white rounded-full px-4 py-3.5 flex items-center gap-3 mb-6 shadow-sm border border-white">
        <Calendar size={18} className="text-gray-800" />
        <input 
          type="text" 
          value={planDates}
          onChange={(e) => setPlanDates(e.target.value)}
          placeholder="05.01-05.05" 
          className="bg-transparent border-none outline-none w-full text-[15px] font-medium placeholder-gray-300" 
        />
      </div>

      <h3 className="font-extrabold text-[17px] text-gray-900 mb-3">旅行偏好</h3>
      <div className="flex flex-wrap gap-2.5 mb-8">
        {['📍 经典必玩', '🍽️ 吃吃喝喝', '🕵️ 小众探索', '📸 拍照出片', '🛍️ 逛街购物', '🚶 citywalk', '🏞️ 自然风光', '🎨 文艺展览', '🏛️ 历史古建'].map(pref => (
          <button 
            key={pref} 
            onClick={() => handleTogglePreference(pref)}
            className={`rounded-full px-3 py-2 text-[13px] font-bold shadow-sm border active:scale-95 transition-transform ${
              planPreferences.includes(pref) 
                ? 'bg-black text-white border-black' 
                : 'bg-white text-gray-800 border-gray-50'
            }`}
          >
            {pref}
          </button>
        ))}
      </div>

      <button 
        onClick={handleStartPlanning} 
        className="w-full bg-black text-white rounded-full py-4 font-bold text-[16px] active:scale-95 transition-transform shadow-lg shadow-black/20"
      >
        智能规划
      </button>
    </div>
  );

  const renderLinkImportCard = () => (
    <div className="bg-white rounded-[24px] rounded-tl-sm p-4 w-[100%] max-w-[320px] shadow-sm border-[2px] border-gray-900 relative">
      <div className="flex items-center gap-2 mb-3">
        <LinkIcon size={20} className="text-gray-900" strokeWidth={2.5} />
        <span className="font-bold text-[17px] text-gray-900">文本或链接识别</span>
      </div>
      <textarea 
        value={importLink}
        onChange={(e) => setImportLink(e.target.value)}
        className="w-full bg-transparent border-none outline-none text-[13px] text-gray-500 placeholder-gray-400 resize-none h-28 mb-3 leading-relaxed"
        placeholder="粘贴站外攻略链接到这里，即可获取相关行程。现已支持小红书图文/视频笔记、微信公众号、携程酒店景点、大众点评店铺、飞书文档（需公开文档权限）等。"
      ></textarea>
      <div className="flex justify-end relative z-10">
        <button 
          onClick={handleStartRecognition} 
          className="bg-[#e5e7eb] text-white font-bold rounded-full px-6 py-2.5 active:scale-95 transition-all hover:bg-black"
        >
          开始识别
        </button>
      </div>
    </div>
  );

  const renderPlanningProgressCard = (planData?: PlanData) => (
    <div className="bg-white rounded-[24px] rounded-tl-sm p-5 w-[100%] max-w-[320px] shadow-sm border border-gray-100 relative overflow-hidden">
      <div className="flex items-center gap-3 mb-4 relative z-10">
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center relative shrink-0">
          <div className="absolute inset-0 rounded-full border-2 border-blue-500 border-t-transparent animate-spin"></div>
          <MapPin className="text-blue-500 w-5 h-5" />
        </div>
        <div>
          <h3 className="font-extrabold text-[16px] text-gray-900">AI规划中...</h3>
          <p className="text-[12px] font-medium text-gray-500">正在为您生成专属路线</p>
        </div>
      </div>
      
      <div className="bg-gray-50/80 rounded-xl p-3 flex flex-col gap-2 relative z-10 border border-gray-100">
        <div className="flex items-center justify-between text-[13px]">
          <span className="text-gray-500 font-medium">地点</span>
          <span className="font-bold text-gray-900">{planData?.destination || '山西省'}</span>
        </div>
        <div className="flex items-center justify-between text-[13px]">
          <span className="text-gray-500 font-medium">时间</span>
          <span className="font-bold text-gray-900">{planData?.dates || '05.01-05.05'}</span>
        </div>
        {planData?.preferences && planData.preferences.length > 0 && (
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-gray-500 font-medium">偏好</span>
            <span className="font-bold text-gray-900 truncate max-w-[120px] text-right">
              {planData.preferences.join('、')}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  const getCountdownText = (dates: string) => {
    if (!dates) return '-';
    const startDateStr = dates.includes('-') ? dates.split('-')[0] : dates; // format like "05.01"
    const today = new Date();
    const currentYear = today.getFullYear();
    const targetDate = new Date(`${currentYear}-${startDateStr.replace('.', '-')}`);
    
    // If target date is in the past, assume it's for next year
    if (targetDate.getTime() < today.getTime()) {
      targetDate.setFullYear(currentYear + 1);
    }
    
    today.setHours(0, 0, 0, 0);
    targetDate.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((targetDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
    
    if (isNaN(diffDays)) return '-';
    
    if (diffDays <= 7 && diffDays >= 0) {
      return `倒计时 ${diffDays}天`;
    }
    return `距出发 ${diffDays}天`;
  };

  const renderPlanningResultCard = (planData?: PlanData) => {
    const isShanxi = planData?.destination?.includes('山西');
    const dates = planData?.dates || '05.01-05.05';
    
    return (
      <div 
        onClick={() => navigate(isShanxi ? '/shanxi-itinerary' : '/shenzhen-itinerary')}
        className="flex min-h-[150px] h-auto w-full rounded-[16px] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] cursor-pointer active:scale-[0.98] transition-transform relative border border-gray-100/50 bg-white"
      >
        <div className="flex-1 bg-[#F4F6FB] p-5 flex flex-col justify-between gap-2">
          <div>
            <h3 className="text-[17px] font-black text-gray-900 mb-1.5 tracking-tight line-clamp-2 break-words">
              {planData?.destination || '山西省'} {dates.includes('-') ? '多' : '1'}日游
            </h3>
            <div className="text-[13px] text-gray-600 mb-1">{dates.replace('-', ' 至 ')}</div>
            <div className="text-[13px] text-gray-500">智能路线规划</div>
          </div>
          <div className="mt-auto flex">
            <button 
              className="bg-gray-900 text-white text-[12px] font-bold px-4 py-1.5 rounded-full active:scale-95 transition-transform"
            >
              查看行程
            </button>
          </div>
        </div>
        
        <div className="w-[100px] bg-[#F8F9FB] relative flex flex-col items-end p-3 shrink-0">
          <div className="absolute top-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
          <div className="absolute bottom-[-8px] left-[-8px] w-4 h-4 bg-[#FCFCFD] rounded-full z-10"></div>
          
          <div className="flex flex-col w-full">
            <div className="flex items-center justify-end text-gray-400 gap-1 mb-1.5">
              <Calendar size={12} className="text-gray-400" />
              <span className="text-[12px] font-extrabold">未开始</span>
            </div>
            <div className="text-[11px] text-gray-400 font-medium text-right w-full tracking-tight mb-3">
              {getCountdownText(dates)}
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-3 mt-auto w-full">
            <div className="text-right">
              <div className="text-[9px] text-gray-400 mb-0.5 font-medium">时长</div>
              <div className="text-[13px] text-gray-800 font-black leading-none">5天</div>
            </div>
            <div className="text-right">
              <div className="text-[9px] text-gray-400 mb-0.5 font-medium">出发</div>
              <div className="text-[13px] text-gray-800 font-black leading-none">-</div>
            </div>
          </div>
          
          <div className="absolute left-[-1px] top-4 bottom-4 w-[2px] bg-[repeating-linear-gradient(to_bottom,transparent,transparent_4px,#E5E7EB_4px,#E5E7EB_8px)]"></div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#e5faef] via-[#f3f5f9] to-[#f3f5f9] font-sans">
      {/* Header */}
      <div className="pt-12 pb-4 px-5 flex items-center justify-between shrink-0 relative z-20">
        <button onClick={handleNewChat} className="w-8 h-8 flex items-center justify-center -ml-1 active:scale-95 transition-transform" title="新增对话">
          <MessageSquarePlus size={22} className="text-gray-900" strokeWidth={2.5} />
        </button>
        <span className="font-extrabold text-[17px] text-gray-900 absolute left-1/2 -translate-x-1/2 pointer-events-none">
          游游AI
        </span>
        <button onClick={() => setIsHistoryDrawerOpen(true)} className="w-8 h-8 flex items-center justify-center active:scale-95 transition-transform" title="历史对话">
          <Menu size={24} className="text-gray-900 -mr-2" strokeWidth={2.5} />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-5 no-scrollbar pb-6">
        {messages.map((msg, index) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className={`flex w-full ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.type === 'ai' && !msg.cardType && (
              <div className="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0 mr-2 bg-[#eff6ff] flex items-center justify-center self-end mb-1 border border-white shadow-sm">
                <ImageWithFallback src={aiAvatar} alt="AI" className="w-[85%] h-[85%] object-contain" />
              </div>
            )}
            
            {msg.cardType === 'greeting' && renderGreetingCard()}
            {msg.cardType === 'route-plan' && renderRoutePlanCard()}
            {msg.cardType === 'link-import' && renderLinkImportCard()}
            {msg.cardType === 'planning-progress' && renderPlanningProgressCard(msg.planData)}
            {msg.cardType === 'planning-result' && renderPlanningResultCard(msg.planData)}
            
            {!msg.cardType && (
              <div 
                className={`max-w-[75%] px-4 py-3 text-[15px] leading-relaxed shadow-[0_2px_12px_rgba(0,0,0,0.03)] font-medium ${
                  msg.type === 'user' 
                    ? 'bg-black text-white rounded-[20px] rounded-br-sm' 
                    : 'bg-white text-gray-800 rounded-[20px] rounded-bl-sm border border-gray-50'
                }`}
              >
                {msg.text}
              </div>
            )}
          </motion.div>
        ))}
        <div ref={messagesEndRef} className="h-2" />
      </div>

      {/* Input Area */}
      <div className="bg-white/80 backdrop-blur-xl border-t border-gray-100/50 pt-3 pb-14 -mb-6 px-4 shrink-0 rounded-t-[32px] shadow-[0_-8px_30px_rgba(0,0,0,0.02)]">
        {/* Pills */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar mb-4 px-1">
          {['🍔 附近美食', '🎡 附近游玩点', '🛏️ 低价酒店', 'PK 酒店比价'].map((tag, i) => (
            <button 
              key={i} 
              onClick={() => {
                const action = tag.split(' ').slice(1).join(' ') || tag;
                handleAction(action);
              }}
              className="px-4 py-2 bg-gray-50/80 rounded-full text-[13px] font-bold text-gray-700 border border-gray-100 whitespace-nowrap active:bg-gray-200 transition-colors shadow-sm"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Input Field Container */}
        <div className="flex flex-col relative bg-white border border-gray-200 shadow-sm rounded-[20px] p-2">
          <div className="flex items-center gap-2 mb-1">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendText(input)}
              placeholder="想问什么都可以" 
              className="flex-1 bg-transparent border-none outline-none text-[15px] font-medium text-gray-900 placeholder-gray-400 px-3 py-2"
            />
          </div>
          
          <div className="flex items-center justify-between px-2 pb-1">
            {/* Voice Input Button */}
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-full text-gray-600 active:scale-95 transition-all border border-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" x2="12" y1="19" y2="22"/>
              </svg>
              <span className="text-[13px] font-bold">语音输入</span>
            </button>

            <div className="flex items-center gap-3">
              <button className="w-8 h-8 rounded-full border-[2px] border-gray-300 flex items-center justify-center text-gray-600 hover:border-black hover:text-black active:scale-90 transition-all">
                <Plus size={18} strokeWidth={2.5} />
              </button>
              <button 
                onClick={() => handleSendText(input)}
                className={`w-8 h-8 rounded-full flex items-center justify-center active:scale-90 transition-transform ${
                  input.trim() ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'
                }`}
              >
                <Send size={15} className="-ml-0.5 mt-0.5" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* History Drawer */}
      <AnimatePresence>
        {isHistoryDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHistoryDrawerOpen(false)}
              className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-[80%] h-full bg-white z-50 shadow-[-8px_0_30px_rgba(0,0,0,0.1)] flex flex-col"
            >
              <div className="pt-14 pb-4 px-5 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-[18px] font-extrabold text-gray-900">历史对话</h2>
                <button 
                  onClick={() => setIsHistoryDrawerOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 active:scale-95 transition-transform"
                >
                  <X size={18} strokeWidth={2.5} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* Today */}
                <div>
                  <div className="text-[12px] font-bold text-gray-400 mb-3 px-1">今天</div>
                  <div className="space-y-2">
                    <button className="w-full bg-gray-50/80 hover:bg-gray-100 p-3 rounded-[16px] text-left transition-colors flex items-start gap-3 group">
                      <MessageCircle size={18} className="text-[#00CDB4] mt-0.5 shrink-0" />
                      <div className="flex-1 overflow-hidden">
                        <div className="text-[14px] font-bold text-gray-900 truncate mb-1">帮我找低价交通</div>
                        <div className="text-[12px] text-gray-500 truncate">AI: 正在为您探索最优惠的选择...</div>
                      </div>
                    </button>
                    <button className="w-full bg-gray-50/80 hover:bg-gray-100 p-3 rounded-[16px] text-left transition-colors flex items-start gap-3">
                      <MessageCircle size={18} className="text-gray-400 mt-0.5 shrink-0" />
                      <div className="flex-1 overflow-hidden">
                        <div className="text-[14px] font-bold text-gray-900 truncate mb-1">周末去哪儿玩</div>
                        <div className="text-[12px] text-gray-500 truncate">AI: 为您推荐周边几个适合周末放松的...</div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Last 7 Days */}
                <div>
                  <div className="text-[12px] font-bold text-gray-400 mb-3 px-1">过去7天</div>
                  <div className="space-y-2">
                    <button className="w-full bg-gray-50/80 hover:bg-gray-100 p-3 rounded-[16px] text-left transition-colors flex items-start gap-3">
                      <Clock size={18} className="text-gray-400 mt-0.5 shrink-0" />
                      <div className="flex-1 overflow-hidden">
                        <div className="text-[14px] font-bold text-gray-900 truncate mb-1">挪威看极光攻略</div>
                        <div className="text-[12px] text-gray-500 truncate">AI: 好的，这就为您生成特罗姆瑟追光...</div>
                      </div>
                    </button>
                    <button className="w-full bg-gray-50/80 hover:bg-gray-100 p-3 rounded-[16px] text-left transition-colors flex items-start gap-3">
                      <Clock size={18} className="text-gray-400 mt-0.5 shrink-0" />
                      <div className="flex-1 overflow-hidden">
                        <div className="text-[14px] font-bold text-gray-900 truncate mb-1">北京三日游路线</div>
                        <div className="text-[12px] text-gray-500 truncate">AI: 已经为您整理好了北京必打卡的...</div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-5 border-t border-gray-100">
                <button 
                  onClick={() => {
                    setIsHistoryDrawerOpen(false);
                    handleNewChat();
                  }}
                  className="w-full py-3.5 bg-black text-white rounded-[16px] font-bold text-[15px] flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                  <Plus size={18} strokeWidth={2.5} />
                  开启新对话
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}