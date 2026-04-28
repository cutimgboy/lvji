import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Camera, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function EditProfile() {
  const navigate = useNavigate();
  
  const [profile, setProfile] = useState({
    nickname: '刘嘉俊',
    signature: '在路上，寻找更好的自己',
    gender: '男',
    birthday: '1995-04-10',
    location: '广东 深圳'
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FA] font-sans">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl pt-14 pb-3 px-4 flex items-center justify-between sticky top-0 z-50 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
        <button 
          onClick={() => navigate('/profile')} 
          className="w-10 h-10 flex items-center justify-center -ml-2 active:opacity-50 transition-opacity"
        >
          <ChevronLeft className="w-6 h-6 text-slate-800" strokeWidth={2.5} />
        </button>
        <h1 className="text-[17px] font-bold text-slate-900 tracking-tight absolute left-1/2 -translate-x-1/2">编辑资料</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 overflow-y-auto pb-safe">
        {/* Background & Avatar Section */}
        <div className="relative mb-12">
          {/* Background Image */}
          <div className="h-40 bg-gray-200 relative overflow-hidden">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1506744626753-1fa44f14c025?w=800&q=80" 
              alt="Background" 
              className="w-full h-full object-cover opacity-80" 
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <button className="flex flex-col items-center gap-1 text-white/90 active:scale-95 transition-transform">
                <Camera className="w-6 h-6" />
                <span className="text-xs font-medium drop-shadow-md">更换背景</span>
              </button>
            </div>
          </div>
          
          {/* Avatar */}
          <div className="absolute -bottom-8 left-6">
            <div className="relative w-20 h-20 rounded-full border-4 border-white bg-white shadow-sm overflow-hidden group">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1606247193592-53da505571f8?w=200&q=80" 
                alt="Avatar" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <Camera className="w-6 h-6 text-white/90 drop-shadow-md" />
              </div>
            </div>
          </div>
        </div>

        {/* Form Fields Section */}
        <div className="bg-white rounded-2xl mx-4 mb-6 shadow-sm overflow-hidden">
          {/* Nickname */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 active:bg-gray-50 transition-colors cursor-pointer">
            <span className="text-[15px] text-gray-900 font-medium w-24">名字</span>
            <div className="flex items-center gap-2 flex-1 justify-end">
              <span className="text-[15px] text-gray-500 truncate max-w-[150px]">{profile.nickname}</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </div>
          
          {/* Signature */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 active:bg-gray-50 transition-colors cursor-pointer">
            <span className="text-[15px] text-gray-900 font-medium w-24">简介</span>
            <div className="flex items-center gap-2 flex-1 justify-end">
              <span className="text-[15px] text-gray-500 truncate max-w-[150px]">{profile.signature}</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </div>
          
          {/* Gender */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 active:bg-gray-50 transition-colors cursor-pointer">
            <span className="text-[15px] text-gray-900 font-medium w-24">性别</span>
            <div className="flex items-center gap-2 flex-1 justify-end">
              <span className="text-[15px] text-gray-500">{profile.gender}</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </div>
          
          {/* Birthday */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 active:bg-gray-50 transition-colors cursor-pointer">
            <span className="text-[15px] text-gray-900 font-medium w-24">生日</span>
            <div className="flex items-center gap-2 flex-1 justify-end">
              <span className="text-[15px] text-gray-500">{profile.birthday}</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center justify-between px-4 py-4 active:bg-gray-50 transition-colors cursor-pointer">
            <span className="text-[15px] text-gray-900 font-medium w-24">地区</span>
            <div className="flex items-center gap-2 flex-1 justify-end">
              <span className="text-[15px] text-gray-500">{profile.location}</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
