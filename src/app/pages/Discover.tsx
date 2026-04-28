import React, { useState } from 'react';
import { Search, Flame, MapPin, Eye, MessageSquare } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useNavigate } from 'react-router';

const CAROUSEL_ITEMS = [
  {
    id: 1,
    title: '在北纬 69° 一隅，感受北极圈的浪漫——2026年春节挪威自驾之旅',
    image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=800&q=80',
    author: 'Mr涛涛涛',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
  },
  {
    id: 2,
    title: '冰雪奇缘：冬日里的纯净世界',
    image: 'https://images.unsplash.com/photo-1478265409131-1f65c88f965c?w=800&q=80',
    author: '7水',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    id: 3,
    title: '极光寻觅：探秘斯堪的纳维亚半岛',
    image: 'https://picsum.photos/seed/scandinavia/800/600',
    author: '饭团karenchow',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  }
];

const LIST_ITEMS = [
  {
    id: 1,
    title: '2026我们的游记新主张｜真实的世界真实我们🏃🏃',
    author: '游记总编辑',
    location: '中国',
    avatar: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=100&q=80',
    tags: ['星级游记', '我在马蜂窝写游记'],
    views: 46313,
    comments: 48,
    image: 'https://images.unsplash.com/photo-1605973117553-47e3481b2bbc?w=500&q=80',
  },
  {
    id: 2,
    title: '在北纬 69° 一隅，感受北极圈的浪漫——2026年春节挪威自驾之旅',
    author: 'Mr涛涛涛',
    location: '罗弗敦群岛',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
    tags: ['星级游记', '挪威', '罗弗敦群岛自驾'],
    views: 6015,
    comments: 21,
    image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=500&q=80',
  },
  {
    id: 3,
    title: '泰国|0景点吃吃喝喝清迈非典型旅行',
    author: '饭团karenchow',
    location: '清迈',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    tags: ['星级游记', '清迈美食推荐', '清迈咖啡甜品'],
    views: 4812,
    comments: 17,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80',
  },
  {
    id: 4,
    title: '绮色千重绘美洲：峡谷刻沧桑，浪涛载暖阳，城厦立苍茫！2024...',
    author: '米米',
    location: '纽约',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&q=80',
    tags: ['星级游记', '纽约自然博物馆', '纽约必打卡'],
    views: 1494,
    comments: 2,
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&q=80',
  },
  {
    id: 5,
    title: '兰卡威→丽贝岛，漂洋过海来看你',
    author: 'Potter_Yang',
    location: '兰卡威',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    tags: ['星级游记', '我在马蜂窝写游记', '趣味一起出海游'],
    views: 2894,
    comments: 0,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&q=80',
  },
  {
    id: 6,
    title: '宽敞的狮城奇幻之旅——迪士尼探险号、万态野生动物世界与圣...',
    author: '爱撒娇的霞',
    location: '新加坡',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
    tags: ['星级游记', '新加坡亲子游', '新加坡必打卡'],
    views: 2340,
    comments: 2,
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=500&q=80',
  },
  {
    id: 7,
    title: '【法国】从巴黎到诺曼底，艺术革命与浪漫风暴',
    author: 'June Lam',
    location: '法国',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&q=80',
    tags: ['星级游记', '博物馆', '世界文化遗产', '法国自由行'],
    views: 2359,
    comments: 6,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&q=80',
  },
  {
    id: 8,
    title: '在世界最南端的冰封大陆，寻一片纯白色的宁静',
    author: '7水',
    location: '南极洲',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    tags: ['星级游记', '乌斯怀亚', '南极洲', '南极邮轮'],
    views: 1454,
    comments: 0,
    image: 'https://picsum.photos/seed/antarctica/500/300',
  }
];

export default function Discover() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Floating Search Button */}
      <div className="absolute top-0 left-0 w-full z-20 pointer-events-none">
        <div className="pt-12 px-4 flex justify-end">
          <button onClick={() => navigate('/search')} className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.1)] text-gray-800 pointer-events-auto active:scale-95 transition-transform border border-white/50">
            <Search size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 relative">
        <div className="flex flex-col">
            {/* Carousel */}
            <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar mb-4">
              {CAROUSEL_ITEMS.map((item) => (
                <div key={item.id} onClick={() => navigate('/travelogue')} className="w-full shrink-0 snap-center relative h-[240px] cursor-pointer">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full overflow-hidden border border-white/50 shrink-0">
                        <ImageWithFallback src={item.avatar} alt={item.author} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-white/90 text-[13px] font-medium drop-shadow-md">{item.author}</span>
                    </div>
                    <h2 className="text-white text-[16px] font-bold leading-snug line-clamp-2">{item.title}</h2>
                  </div>
                </div>
              ))}
            </div>

            {/* List */}
            <div className="flex flex-col px-4">
              {LIST_ITEMS.map((item, index) => (
                <div key={item.id} onClick={() => navigate('/travelogue')} className={`flex gap-3 py-4 cursor-pointer active:bg-gray-50 transition-colors ${index !== LIST_ITEMS.length - 1 ? 'border-b border-gray-100' : ''}`}>
                  {/* Left Content */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <h3 className="text-[15px] font-bold text-gray-900 leading-snug line-clamp-2 mb-2">
                        {item.title}
                      </h3>
                      
                      <div className="flex items-center gap-1.5 mb-3">
                        <div className="w-5 h-5 rounded-full overflow-hidden shrink-0">
                          <ImageWithFallback src={item.avatar} alt={item.author} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-[12px] font-medium text-gray-800 truncate">{item.author}</span>
                        <span className="text-[12px] text-gray-400 shrink-0">在</span>
                        <span className="text-[12px] font-medium text-gray-800 shrink-0">{item.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 overflow-hidden">
                        {item.tags.map((tag, idx) => (
                          <div key={idx} className="flex items-center">
                            {idx === 0 ? (
                              <span className="text-[#f5c643] text-[10px] font-bold flex items-center gap-0.5 whitespace-nowrap bg-[#fffce8] px-1.5 py-0.5 rounded">
                                <span className="text-[10px]">⭐</span> {tag}
                              </span>
                            ) : (
                              <span className="text-gray-500 text-[10px] whitespace-nowrap bg-gray-50 px-1.5 py-0.5 rounded">
                                {tag}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex items-center gap-3 shrink-0 ml-2">
                        <div className="flex items-center gap-1 text-gray-400">
                          <Eye size={12} strokeWidth={2.5} />
                          <span className="text-[11px] font-medium">{item.views}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-400">
                          <MessageSquare size={12} strokeWidth={2.5} />
                          <span className="text-[11px] font-medium">{item.comments}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Image */}
                  <div className="w-[110px] h-[80px] rounded-lg overflow-hidden shrink-0 shadow-sm relative">
                    <ImageWithFallback src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                </div>
              ))}
            </div>
        </div>
      </div>
    </div>
  );
}