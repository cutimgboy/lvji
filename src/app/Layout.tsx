import aiIconImage from 'figma:asset/c6120a8bb30da24041ad56c7ad1ab65237e0ad5d.png';
import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { Search, Map, MapPin, User, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: '/', label: '发现', icon: Globe },
    { id: '/itinerary', label: '行程', icon: Map },
    { id: '/ai', label: 'AI', isCenter: true },
    { id: '/nearby', label: '附近', icon: MapPin },
    { id: '/profile', label: '我的', icon: User },
  ];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-gray-50 relative overflow-hidden font-sans">
      <div className="flex-1 overflow-y-auto pb-20 no-scrollbar relative">
        <Outlet />
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 px-6 py-2 flex justify-between items-center pb-safe z-40 shadow-[0_-2px_24px_rgba(0,0,0,0.04)]">
        {navItems.map((item) => {
          const isActive = location.pathname === item.id || (item.id !== '/' && location.pathname.startsWith(item.id));
          if (item.isCenter) {
            return (
              <motion.button
                key="ai"
                onClick={() => navigate('/ai')}
                whileTap={{ scale: 0.9 }}
                className="relative -top-5 flex items-center justify-center w-[56px] h-[56px] rounded-full group shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
                animate={{
                  y: [-3, 3, -3],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "easeInOut",
                }}
              >
                {/* Breathing outer glow matching the screenshot colors */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.7, 0.3]
                  }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#38bdf8] to-[#f43f5e] blur-md pointer-events-none"
                />
                
                <motion.div
                  animate={{ 
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                  className="relative z-10 w-full h-full rounded-full overflow-hidden border-[2px] border-[#1a1a1a]"
                >
                  <ImageWithFallback 
                    src={aiIconImage} 
                    className="w-full h-full object-cover scale-[1.05]" 
                    alt="AI Icon" 
                  />
                </motion.div>
              </motion.button>
            );
          }
          const Icon = item.icon!;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className="flex flex-col items-center gap-[6px] min-w-[3.5rem] relative"
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.15 : 1,
                  y: isActive ? -4 : 0
                }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`p-[7px] rounded-xl relative z-10 transition-colors ${
                  isActive ? 'text-white' : 'text-gray-400'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="bottom-nav-pill"
                    className="absolute inset-0 bg-teal-500 rounded-xl -z-10 shadow-[0_4px_12px_rgba(20,184,166,0.35)]"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
                <Icon size={22} strokeWidth={isActive ? 3 : 2.5} />
              </motion.div>
              <motion.span
                animate={{
                  scale: isActive ? 1.1 : 1,
                  y: isActive ? -2 : 0,
                  opacity: isActive ? 1 : 0.8
                }}
                className={`text-[10px] transition-colors ${
                  isActive ? 'text-gray-900 font-extrabold' : 'text-gray-400 font-bold'
                }`}
              >
                {item.label}
              </motion.span>
            </button>
          );
        })}
      </div>
    </div>
  );
}