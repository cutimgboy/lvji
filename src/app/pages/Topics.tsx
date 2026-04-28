import React from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const TOPICS = [
  {
    id: 1,
    title: '只恨春日不够长！建议全宇宙放春假',
    tag: '出门转转',
    image: 'https://images.unsplash.com/photo-1605973117553-47e3481b2bbc?w=500&q=80',
  },
  {
    id: 2,
    title: '上班不如上山：挑战江浙沪每周一山',
    tag: '出门转转',
    image: 'https://images.unsplash.com/photo-1760608456358-5cfc6fd39232?w=500&q=80',
  },
  {
    id: 3,
    title: 'chiikawa登州！上海公共...',
    tag: '红薯热门',
    image: 'https://images.unsplash.com/photo-1648871647634-0c99b483cb63?w=500&q=80',
  },
  {
    id: 4,
    title: '樱花季必打卡！日本赏樱完全指南',
    tag: '春日限定',
    image: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=500&q=80',
  },
  {
    id: 5,
    title: '城市漫步：探索上海最文艺的街区',
    tag: '周末好去处',
    image: 'https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=500&q=80',
  },
  {
    id: 6,
    title: '西北大环线：一路向西的自驾之旅',
    tag: '长途自驾',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80',
  },
  {
    id: 7,
    title: '美食之旅：成都街头巷尾的味道',
    tag: '吃货必看',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80',
  },
  {
    id: 8,
    title: '海岛度假：三亚最佳打卡地推荐',
    tag: '夏日特辑',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&q=80',
  },
];

export default function Topics() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center active:bg-gray-200 transition-colors"
          >
            <ChevronLeft size={20} className="text-gray-700" strokeWidth={2.5} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">精选专题</h1>
        </div>
      </div>

      {/* Topics List */}
      <div className="p-4 space-y-4 pb-20">
        {TOPICS.map((topic) => (
          <div
            key={topic.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer active:scale-[0.98] transition-transform"
          >
            <div className="relative h-48">
              <ImageWithFallback
                src={topic.image}
                alt={topic.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

              <div className="absolute top-3 left-3 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-xs text-white font-medium shadow-sm flex items-center gap-1.5">
                <span className="text-orange-300">🚶</span> {topic.tag}
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white text-lg font-bold leading-tight">
                  {topic.title}
                </h3>
              </div>
            </div>

            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=100&q=80"
                      className="w-full h-full object-cover"
                      alt="User"
                    />
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-300"></div>
                  <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-400 flex items-center justify-center text-white text-[10px] font-medium">
                    +5
                  </div>
                </div>
                <span className="text-xs font-medium">已有128人收藏</span>
              </div>

              <button className="px-4 py-2 bg-teal-500 text-white text-sm font-medium rounded-full active:bg-teal-600 transition-colors shadow-sm">
                查看详情
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
