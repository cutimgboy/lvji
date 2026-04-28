import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ChevronLeft, Image as ImageIcon, Smile, Type, MapPin, X, GripVertical, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';

const getRatingText = (r: number) => {
  if (r === 0) return '';
  if (r <= 1.5) return '踩雷';
  if (r <= 2.5) return '不好';
  if (r <= 3.5) return '一般';
  if (r <= 4.5) return '不错';
  return '很棒';
};

// Star rating component
const StarRating = ({ rating, onChange, readOnly = false }: { rating: number, onChange?: (r: number) => void, readOnly?: boolean }) => {
  const handleStarClick = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    if (readOnly || !onChange) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const isHalf = x < rect.width / 2;
    
    let newRating = index + (isHalf ? 0.5 : 1);
    onChange(newRating);
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex gap-1">
        {[0, 1, 2, 3, 4].map((index) => {
          const fill = rating - index;
          let starClass = "text-gray-200 fill-gray-200";
          if (fill >= 1) starClass = "text-[#FFD54F] fill-[#FFD54F]";
          else if (fill > 0) starClass = "text-[#FFD54F] fill-transparent [clip-path:polygon(0_0,50%_0,50%_100%,0_100%)]"; // basic half star hack, though SVG clip path is better

          return (
            <motion.div
              key={index}
              className="relative cursor-pointer"
              onClick={(e) => handleStarClick(e, index)}
              whileTap={!readOnly ? { scale: 0.8 } : {}}
            >
              <svg 
                className={`w-8 h-8 ${rating >= index + 1 ? 'text-[#FFD54F] fill-[#FFD54F]' : 'text-gray-200 fill-gray-200'}`} 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth="1.5"
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              {fill > 0 && fill < 1 && (
                <svg 
                  className="w-8 h-8 text-[#FFD54F] fill-[#FFD54F] absolute top-0 left-0 overflow-hidden" 
                  style={{ clipPath: 'inset(0 50% 0 0)' }}
                  viewBox="0 0 24 24" 
                  stroke="currentColor" 
                  strokeWidth="1.5"
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              )}
            </motion.div>
          );
        })}
      </div>
      <span className="text-[14px] font-bold text-gray-500 w-10">{getRatingText(rating)}</span>
    </div>
  );
};

export default function CheckinPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const placeTitle = location.state?.placeTitle || '莲花山公园';
  const placeAddress = location.state?.placeAddress || '深圳市福田区福田街道...';
  
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(0);
  const [images, setImages] = useState<{ id: string; url: string; progress: number; file?: File }[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  const MAX_CHARS = 500;
  const MAX_IMAGES = 9;

  // Load draft on mount
  useEffect(() => {
    const draft = localStorage.getItem(`checkin_draft_${placeTitle}`);
    if (draft) {
      try {
        const parsed = JSON.parse(draft);
        setContent(parsed.content || '');
        if (contentRef.current) {
          contentRef.current.innerText = parsed.content || '';
        }
        setRating(parsed.rating || 0);
      } catch (e) {}
    }
  }, [placeTitle]);

  // Save draft debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (content || rating > 0) {
        localStorage.setItem(`checkin_draft_${placeTitle}`, JSON.stringify({ content, rating }));
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [content, rating, placeTitle]);

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    const text = e.currentTarget.innerText;
    if (text.length <= MAX_CHARS) {
      setContent(text);
    } else {
      // Prevent entering more text
      e.preventDefault();
      const truncated = text.slice(0, MAX_CHARS);
      e.currentTarget.innerText = truncated;
      setContent(truncated);
      
      // Move cursor to end
      const range = document.createRange();
      const sel = window.getSelection();
      range.selectNodeContents(e.currentTarget);
      range.collapse(false);
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
  };

  const compressImage = async (file: File): Promise<File> => {
    // 模拟图片压缩过程
    return new Promise(resolve => {
      setTimeout(() => resolve(file), 200);
    });
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => {
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`图片 ${file.name} 超过5MB限制`);
        return false;
      }
      return true;
    });

    const remainingSlots = MAX_IMAGES - images.length;
    const filesToAdd = validFiles.slice(0, remainingSlots);
    
    if (validFiles.length > remainingSlots) {
      toast.warning(`最多只能上传${MAX_IMAGES}张图片`);
    }

    // 模拟压缩并添加到列表
    const compressedFiles = await Promise.all(filesToAdd.map(f => compressImage(f)));

    const newImages = compressedFiles.map(file => ({
      id: Math.random().toString(36).substring(7),
      url: URL.createObjectURL(file),
      progress: 0,
      file
    }));

    setImages(prev => [...prev, ...newImages]);

    // Mock upload progress
    newImages.forEach(img => {
      let prog = 0;
      const interval = setInterval(() => {
        prog += Math.random() * 30;
        if (prog >= 100) {
          prog = 100;
          clearInterval(interval);
        }
        setImages(prev => prev.map(p => p.id === img.id ? { ...p, progress: prog } : p));
      }, 200);
    });
  };

  const removeImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const execCommand = (command: string) => {
    document.execCommand(command, false, '');
    contentRef.current?.focus();
  };

  const handleSubmit = async () => {
    if (!content.trim() && images.length === 0) {
      toast.error('请填写打卡内容或上传图片');
      return;
    }

    if (images.some(img => img.progress < 100)) {
      toast.warning('请等待图片上传完成');
      return;
    }

    setIsSubmitting(true);

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newCheckin = {
        id: Date.now(),
        author: { name: '我', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80' },
        ratingText: getRatingText(rating),
        stars: rating,
        content: content,
        images: images.map(img => img.url),
        date: '刚刚',
        location: '当前位置',
        likes: 0,
        isLiked: false,
        isMine: true,
        isExpanded: false
      };

      const saved = localStorage.getItem(`checkins_${placeTitle}`);
      let currentCheckins = [];
      if (saved) {
        try { currentCheckins = JSON.parse(saved); } catch (e) {}
      } else {
        // mock initial
        currentCheckins = [
          {
            id: 1,
            author: { name: 'Tavansei', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80' },
            ratingText: '超赞',
            stars: 5,
            content: '大纪念章书籍整个展近看最价值的一册。黄金和各种宝石镶嵌闪闪发光，手机拍出来这个效果我已经尽力了[哭笑R]。红宝石翅膀的小玉鸟表情好委屈、镶嵌各种珍稀宝石的玉壶，真的让人叹为观止，值得二刷！',
            images: [
              'https://images.unsplash.com/photo-1599687351724-dfa3c4ff81b1?w=300&q=80',
      'https://images.unsplash.com/photo-1599687267812-35c05ff70ee9?w=300&q=80',
      'https://picsum.photos/seed/place3/500/300'
    ],
            date: '5天前',
            location: '广州',
            likes: 12,
            isLiked: false,
            isMine: false,
            isExpanded: false
          },
          {
            id: 2,
            author: { name: '小R看世界', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
            ratingText: '超赞',
            stars: 5,
            content: '深深被震撼到！巧夺天工的设计，这不仅仅是展品，更像是跨越时空的对话。每一件都值得细细品味，感受古代匠人的智慧与审美。强烈推荐给喜欢历史和艺术的朋友们。',
            images: [
              'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=300&q=80',
      'https://picsum.photos/seed/place2/500/300'
    ],
            date: '03-22',
            location: '广州',
            likes: 45,
            isLiked: true,
            isMine: true,
            isExpanded: false
          }
        ];
      }
      localStorage.setItem(`checkins_${placeTitle}`, JSON.stringify([newCheckin, ...currentCheckins]));

      toast.success('打卡成功！');
      localStorage.removeItem(`checkin_draft_${placeTitle}`);
      
      // Simulate going back and updating state
      setTimeout(() => {
        navigate(-1);
      }, 500);
    } catch (error) {
      toast.error('网络异常，请重试');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 shrink-0 bg-white/80 backdrop-blur z-10 sticky top-0 border-b border-gray-50">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center -ml-2 active:scale-95 transition-transform"
        >
          <ChevronLeft className="w-7 h-7 text-gray-900" />
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-[17px] font-black text-gray-900">{placeTitle}</h1>
          <span className="text-[11px] text-gray-500 font-medium truncate max-w-[200px]">{placeAddress}</span>
        </div>
        <button 
          onClick={handleSubmit}
          disabled={isSubmitting || (!content.trim() && images.length === 0)}
          className={`px-4 py-1.5 rounded-full text-[13px] font-bold transition-colors ${
            (!content.trim() && images.length === 0) || isSubmitting
              ? 'bg-gray-100 text-gray-400' 
              : 'bg-black text-white active:scale-95'
          }`}
        >
          {isSubmitting ? '发布中...' : '发布'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        {/* Editor Area */}
        <div className="px-5 py-6">
          <div 
            ref={contentRef}
            contentEditable
            onInput={handleInput}
            className="w-full min-h-[150px] text-[16px] text-gray-900 leading-relaxed outline-none empty:before:content-['分享你在这个地点的体验和感受...'] empty:before:text-gray-300 empty:before:pointer-events-none"
            style={{ wordBreak: 'break-word' }}
          />
          
          <div className="flex items-center justify-between mt-4 border-t border-gray-50 pt-4">
            <div className="flex items-center gap-4">
              <button onClick={() => execCommand('bold')} className="text-gray-400 active:text-gray-900 transition-colors">
                <Type className="w-5 h-5" strokeWidth={2.5} />
              </button>
              <button onClick={() => execCommand('italic')} className="text-gray-400 active:text-gray-900 transition-colors italic font-serif text-lg font-bold">
                I
              </button>
              <button onClick={() => execCommand('underline')} className="text-gray-400 active:text-gray-900 transition-colors underline font-bold text-lg">
                U
              </button>
              <button className="text-gray-400 active:text-gray-900 transition-colors">
                <Smile className="w-5 h-5" />
              </button>
            </div>
            <span className={`text-[12px] font-bold ${content.length >= MAX_CHARS ? 'text-red-500' : 'text-gray-300'}`}>
              {content.length}/{MAX_CHARS}
            </span>
          </div>
        </div>

        {/* Image Upload Area */}
        <div className="px-5 py-4">
          <Reorder.Group 
            axis="y" 
            values={images} 
            onReorder={setImages} 
            className="grid grid-cols-3 gap-2"
          >
            <AnimatePresence>
              {images.map((img) => (
                <Reorder.Item 
                  key={img.id} 
                  value={img}
                  className="aspect-square relative rounded-xl overflow-hidden bg-gray-100 group"
                >
                  <ImageWithFallback src={img.url} alt="upload" className="w-full h-full object-cover" />
                  
                  {/* Delete Button */}
                  <button 
                    onClick={() => removeImage(img.id)}
                    className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/50 backdrop-blur rounded-full flex items-center justify-center text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>

                  {/* Progress Overlay */}
                  {img.progress < 100 && (
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-2">
                      <div className="w-1/2 h-1 bg-white/30 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-white transition-all duration-200" 
                          style={{ width: `${img.progress}%` }}
                        />
                      </div>
                      <span className="text-white text-[10px] font-bold">{Math.round(img.progress)}%</span>
                    </div>
                  )}
                </Reorder.Item>
              ))}
            </AnimatePresence>

            {images.length < MAX_IMAGES && (
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square rounded-xl bg-[#F8F9FB] border border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 active:bg-gray-50 transition-colors"
              >
                <ImageIcon className="w-7 h-7 text-gray-400" strokeWidth={1.5} />
                <span className="text-[11px] font-bold text-gray-400">{images.length}/{MAX_IMAGES}</span>
              </button>
            )}
          </Reorder.Group>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect}
            accept="image/*" 
            multiple 
            className="hidden" 
          />
        </div>

        {/* Rating Area */}
        <div className="px-5 py-8 mt-4 border-t border-gray-50">
          <h3 className="text-[15px] font-black text-gray-900 mb-4">你的评价</h3>
          <StarRating rating={rating} onChange={setRating} />
        </div>
      </div>
    </div>
  );
}