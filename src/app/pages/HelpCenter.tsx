import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, HelpCircle, ChevronDown, ChevronUp, AlertCircle, Info, Clock, ShieldCheck, Users, Wallet } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QAItemProps {
  question: string;
  answer: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

const QAItem = ({ question, answer, isOpen, onToggle, index }: QAItemProps) => {
  const contentId = `faq-content-${index}`;
  const headerId = `faq-header-${index}`;

  return (
    <div className="border-b border-slate-100 last:border-0 overflow-hidden">
      <button 
        id={headerId}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="flex items-start justify-between w-full py-4 text-left gap-3 active:bg-slate-50/50 transition-colors px-1"
      >
        <div className="flex items-start gap-2 flex-1">
          <span className="text-[15px] font-black text-orange-500 mt-0.5 font-mono">Q{index}</span>
          <h4 className="text-[15px] font-bold text-slate-800 leading-snug">{question}</h4>
        </div>
        <div className="mt-0.5 shrink-0">
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-slate-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400" />
          )}
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={contentId}
            role="region"
            aria-labelledby={headerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <div className="pb-5 pt-1 pl-7 pr-2">
              <div className="text-[14px] text-slate-600 leading-relaxed space-y-2">
                {answer}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function HelpCenter() {
  const navigate = useNavigate();
  const [openQAId, setOpenQAId] = useState<string>('q1');

  const toggleQA = (id: string) => {
    setOpenQAId(prev => prev === id ? '' : id);
  };

  return (
    <div className="flex flex-col h-screen bg-[#F8F9FA] font-sans">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl pt-14 pb-3 px-4 flex items-center justify-between sticky top-0 z-50 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
        <button 
          onClick={() => {
            if (window.history.state && window.history.state.idx > 0) {
              navigate(-1);
            } else {
              navigate('/earnings');
            }
          }} 
          className="w-10 h-10 flex items-center justify-center -ml-2 active:opacity-50 transition-opacity relative z-10"
        >
          <ChevronLeft className="w-6 h-6 text-slate-800" strokeWidth={2.5} />
        </button>
        <h1 className="text-[17px] font-bold text-slate-900 tracking-tight absolute left-1/2 -translate-x-1/2">帮助中心</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 overflow-y-auto pb-safe [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        
        {/* Banner Section */}
        <div className="bg-gradient-to-br from-orange-50 to-amber-50/30 px-5 pt-6 pb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-200/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-orange-500 mb-4 border border-orange-100/50">
              <HelpCircle className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <h2 className="text-[22px] font-black text-slate-900 mb-2 tracking-tight">旅行返佣活动规则说明</h2>
            <p className="text-[13px] text-slate-600 leading-relaxed font-medium">
              欢迎参与旅行返佣活动！在这里，<span className="font-bold text-orange-500">自购能省钱，邀请好友能赚钱</span>。为了让大家清晰地了解规则，我们整理了以下常见问题：
            </p>
          </div>
        </div>

        <div className="px-4 pb-12 -mt-4 relative z-20 space-y-4">
          
          {/* Category 1: 返佣类型 */}
          <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-50">
            <div className="flex items-center gap-2 mb-2 pb-3 border-b border-slate-100">
              <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                <Info className="w-4 h-4" />
              </div>
              <h3 className="text-[16px] font-black text-slate-900">一、关于返佣类型</h3>
            </div>
            
            <QAItem 
              index={1}
              question="什么是“自购返佣”？"
              isOpen={openQAId === 'q1'}
              onToggle={() => toggleQA('q1')}
              answer={
                <>
                  <p>当您登录自己的账号，在APP内预订酒店、机票、门票，订单完成且未退款，即可获得一定比例的现金返佣。这就是“自购省钱”。</p>
                  <ul className="space-y-1.5 mt-2 bg-slate-50 p-3 rounded-xl text-[13px]">
                    <li className="flex items-start gap-1.5"><span className="text-orange-500 mt-0.5">•</span><span><span className="font-bold text-slate-800">酒店：</span>订单标注为“已离店”后。</span></li>
                    <li className="flex items-start gap-1.5"><span className="text-orange-500 mt-0.5">•</span><span><span className="font-bold text-slate-800">机票：</span>订单标注为“已出行”后。</span></li>
                    <li className="flex items-start gap-1.5"><span className="text-orange-500 mt-0.5">•</span><span><span className="font-bold text-slate-800">门票：</span>订单标注为“已核销”后。</span></li>
                  </ul>
                </>
              }
            />
            <QAItem 
              index={2}
              question="什么是“邀请返佣”？"
              isOpen={openQAId === 'q2'}
              onToggle={() => toggleQA('q2')}
              answer={
                <>
                  <p>当您邀请新用户注册，这位好友在APP内预订产品并完成出行，您可以额外获得一笔返佣奖励。这就是“分享赚钱”。</p>
                  <div className="mt-2 bg-slate-50 p-3 rounded-xl text-[13px]">
                    <span className="font-bold text-slate-800">直邀奖励：</span>您直接邀请的好友（一级好友）下单，您可获得奖励。
                  </div>
                </>
              }
            />
          </div>

          {/* Category 2: 返佣到账时间 */}
          <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-50">
            <div className="flex items-center gap-2 mb-2 pb-3 border-b border-slate-100">
              <div className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="text-[16px] font-black text-slate-900">二、关于返佣到账时间</h3>
            </div>
            
            <QAItem 
              index={3}
              question="我的返佣金额为什么不能立刻使用？"
              isOpen={openQAId === 'q3'}
              onToggle={() => toggleQA('q3')}
              answer={
                <>
                  <p>为了保障交易安全，您的返佣会经历三个环节，确保订单没有退款风险后才会发放：</p>
                  <ol className="space-y-2 mt-3">
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
                      <span><span className="font-bold text-slate-800">待结算：</span>您刚支付订单，返佣已记录，但还不能提取。</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-orange-50 text-orange-500 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
                      <span><span className="font-bold text-slate-800">冻结中：</span>订单核销、离店或起飞后，对应返佣会进入“冻结”状态，冻结期为 <span className="font-bold text-orange-500">1周</span>。这是为了预留时间处理可能发生的售后问题。</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">3</span>
                      <span><span className="font-bold text-slate-800">可提现：</span>1周冻结期满，金额会自动转为“可提现”状态。此时您就可以提现到微信或支付宝啦。</span>
                    </li>
                  </ol>
                </>
              }
            />
            <QAItem 
              index={4}
              question="如果订单退款，返佣怎么处理？"
              isOpen={openQAId === 'q4'}
              onToggle={() => toggleQA('q4')}
              answer={
                <>
                  <p>我们会根据不同状态来处理：</p>
                  <ul className="space-y-2 mt-2 bg-slate-50 p-3 rounded-xl text-[13px]">
                    <li className="flex items-start gap-1.5"><span className="text-orange-500 mt-0.5">•</span><span>返佣还在<span className="font-bold text-slate-800">“待结算”或“冻结中”</span>：对应返佣会直接取消。</span></li>
                    <li className="flex items-start gap-1.5"><span className="text-orange-500 mt-0.5">•</span><span>返佣已进入<span className="font-bold text-slate-800">“可提现”</span>：系统会从您的可提现余额中自动扣回。</span></li>
                    <li className="flex items-start gap-1.5"><span className="text-orange-500 mt-0.5">•</span><span><span className="font-bold text-slate-800">余额不足或已提现：</span>您的账户会显示为负余额，后续获得的返佣将优先抵扣掉这笔欠款。</span></li>
                  </ul>
                </>
              }
            />
          </div>

          {/* Category 3: 返佣额度 */}
          <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-50">
            <div className="flex items-center gap-2 mb-2 pb-3 border-b border-slate-100">
              <div className="w-7 h-7 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500">
                <Wallet className="w-4 h-4" />
              </div>
              <h3 className="text-[16px] font-black text-slate-900">三、关于返佣额度</h3>
            </div>
            
            <QAItem 
              index={5}
              question="返佣金额可以直接在平台上消费使用吗？"
              isOpen={openQAId === 'q5'}
              onToggle={() => toggleQA('q5')}
              answer={
                <p>可以的。您账户内“可提现”状态的返佣余额，在预订酒店、机票、门票等产品时，可直接勾选“余额支付”进行抵扣，无需提现后再支付，也无任何手续费。这样用起来更方便、更省钱。</p>
              }
            />
            <QAItem 
              index={6}
              question="提现时为什么会被扣税？具体扣多少？"
              isOpen={openQAId === 'q6'}
              onToggle={() => toggleQA('q6')}
              answer={
                <p>根据国家税务部门的要求，您的返佣收入属于应税所得，平台在为您办理提现时，必须依法为您预扣预缴个人所得税。因此，您最终到账的金额是税后金额，实际扣税额度会依据税法计算，相关记录也会如实申报至税务系统。您可以在“个人所得税”App中查看到详细的扣税凭证以及年度汇算清缴信息，一切以税务部门记录为准。</p>
              }
            />
          </div>

          {/* Category 4: 返佣额度限制 */}
          <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-50">
            <div className="flex items-center gap-2 mb-2 pb-3 border-b border-slate-100">
              <div className="w-7 h-7 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
                <Wallet className="w-4 h-4" />
              </div>
              <h3 className="text-[16px] font-black text-slate-900">四、关于返佣额度限制</h3>
            </div>
            
            <QAItem 
              index={7}
              question="返佣有上限吗？"
              isOpen={openQAId === 'q7'}
              onToggle={() => toggleQA('q7')}
              answer={
                <>
                  <p>有的，这是为了保障活动的公平和可持续性。</p>
                  <ul className="space-y-2 mt-3 text-[13px]">
                    <li className="flex flex-col gap-1 bg-slate-50 p-3 rounded-xl">
                      <span className="font-bold text-slate-800">单笔订单上限：</span>
                      <span className="text-slate-600">无论订单金额多高，单笔订单能获得的返佣最高为 <span className="font-bold text-orange-500">1000元</span>。</span>
                    </li>
                    <li className="flex flex-col gap-1 bg-slate-50 p-3 rounded-xl">
                      <span className="font-bold text-slate-800">每月提现上限：</span>
                      <span className="text-slate-600">每个账号每月累计提现总额上限为 <span className="font-bold text-orange-500">10万元</span>。超过部分当月无法提现，会在下个自然月计入可提现额度。</span>
                    </li>
                  </ul>
                </>
              }
            />
          </div>

          {/* Category 5: 好友绑定关系 */}
          <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-50">
            <div className="flex items-center gap-2 mb-2 pb-3 border-b border-slate-100">
              <div className="w-7 h-7 rounded-full bg-purple-50 flex items-center justify-center text-purple-500">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="text-[16px] font-black text-slate-900">五、关于好友绑定关系</h3>
            </div>
            
            <QAItem 
              index={8}
              question="我邀请的好友，关系是永久的吗？"
              isOpen={openQAId === 'q8'}
              onToggle={() => toggleQA('q8')}
              answer={
                <>
                  <p>不是永久的。好友绑定关系从好友注册那天起，有效期为 <span className="font-bold text-orange-500">12个月</span>。在此期间，好友下单您都会有返佣。</p>
                  <p className="mt-2 text-[13px] bg-purple-50/50 p-3 rounded-xl text-purple-800">如果在到期前，您和好友的账户状态良好，且好友有持续的下单行为，系统可能会为您自动延长绑定有效期。</p>
                </>
              }
            />
            <QAItem 
              index={9}
              question="好友注册后没通过我的链接下单，我还能拿到返佣吗？"
              isOpen={openQAId === 'q9'}
              onToggle={() => toggleQA('q9')}
              answer={
                <p>只要好友是首次注册，且在12个月的绑定期内，无论TA之后是通过哪种方式打开APP下单，您都能拿到邀请返佣奖励。</p>
              }
            />
          </div>

          {/* Category 6: 风控规则 */}
          <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-50">
            <div className="flex items-center gap-2 mb-2 pb-3 border-b border-slate-100">
              <div className="w-7 h-7 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-[16px] font-black text-slate-900">六、重要风控规则<span className="text-red-500 text-[12px] ml-1">(必读)</span></h3>
            </div>
            
            <QAItem 
              index={10}
              question="为什么我邀请了好友却没有得到返佣？"
              isOpen={openQAId === 'q10'}
              onToggle={() => toggleQA('q10')}
              answer={
                <>
                  <p>请核对是否触发了以下风控规则：</p>
                  <ul className="space-y-2 mt-3 text-[13px]">
                    <li className="bg-slate-50 p-3 rounded-xl">
                      <div className="font-bold text-slate-800 mb-1 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5 text-orange-500" /> 同人判定</div>
                      <span className="text-slate-600">如果系统判定您和被邀请人是同一用户（依据实名信息、支付账户、手机设备、IP地址等），订单不会产生邀请返佣，仅保留自购返佣。</span>
                    </li>
                    <li className="bg-slate-50 p-3 rounded-xl">
                      <div className="font-bold text-slate-800 mb-1 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5 text-orange-500" /> 异常交易</div>
                      <span className="text-slate-600">如果有频繁下单退款、恶意刷单等行为，我们的风控系统会判定为违规。</span>
                    </li>
                  </ul>
                </>
              }
            />
            <QAItem 
              index={11}
              question="违规会有什么后果？"
              isOpen={openQAId === 'q11'}
              onToggle={() => toggleQA('q11')}
              answer={
                <>
                  <p className="font-bold text-slate-800 mb-2">我们坚决抵制任何作弊行为。</p>
                  <p>一旦账号被判定为存在刷单等欺诈行为，平台将采取严厉措施，包括但不限于：</p>
                  <ul className="space-y-1.5 mt-2 bg-red-50/50 p-3 rounded-xl text-[13px] text-red-800 font-medium">
                    <li className="flex items-start gap-1.5"><span className="text-red-500 mt-0.5">•</span><span>暂时冻结账号的返佣功能。</span></li>
                    <li className="flex items-start gap-1.5"><span className="text-red-500 mt-0.5">•</span><span>永久取消活动参与资格。</span></li>
                    <li className="flex items-start gap-1.5"><span className="text-red-500 mt-0.5">•</span><span>清零并追回违规所得的所有返佣款项。</span></li>
                  </ul>
                  <p className="mt-3 text-[12px] text-slate-500 text-center">请您理性参与活动，通过真实分享来赚取奖励。</p>
                </>
              }
            />
          </div>

        </div>
      </div>
    </div>
  );
}
