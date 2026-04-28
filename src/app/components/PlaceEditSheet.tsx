import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImagePlus, Bold, Italic, List, Link as LinkIcon, X, Check } from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PlaceEditSheetProps {
  isOpen: boolean;
  onClose: () => void;
  placeName: string;
  initialContent?: string;
  initialImages?: string[];
  onSave: (content: string, images: string[]) => void;
}

export const PlaceEditSheet: React.FC<PlaceEditSheetProps> = ({
  isOpen,
  onClose,
  placeName,
  initialContent = '',
  initialImages = [],
  onSave
}) => {
  const [content, setContent] = useState(initialContent);
  const [images, setImages] = useState<string[]>(initialImages);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset state when opening with new props
  useEffect(() => {
    if (isOpen) {
      setContent(initialContent);
      setImages(initialImages);
    }
  }, [isOpen, initialContent, initialImages]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      // Create local URLs for the selected images to preview them
      const newImageUrls = Array.from(files).map(file => URL.createObjectURL(file));
      setImages(prev => [...prev, ...newImageUrls]);
    }
  };

  const removeImage = (indexToRemove: number) => {
    setImages(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSave = () => {
    onSave(content, images);
    toast.success('保存成功', {
      position: 'bottom-center',
      className: 'mb-8 !w-fit mx-auto !rounded-full',
      style: {
        background: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        border: 'none',
      }
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[99]"
          />
          <motion.div 
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 w-full bg-white rounded-t-[24px] z-[100] pb-safe flex flex-col h-[85vh]"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100 shrink-0">
              <button onClick={onClose} className="text-gray-500 font-bold text-[15px]">取消</button>
              <h2 className="text-[16px] font-black text-gray-900 truncate max-w-[200px] text-center">
                编辑 {placeName}
              </h2>
              <button onClick={handleSave} className="text-[#33A1FF] font-bold text-[15px] flex items-center gap-1">
                <Check className="w-4 h-4" /> 保存
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
              {/* Rich Text Editor Mock */}
              <div className="space-y-3">
                <label className="text-[14px] font-bold text-gray-900 block">游玩体验记录</label>
                <div className="border border-gray-200 rounded-xl overflow-hidden focus-within:border-[#33A1FF] focus-within:ring-1 focus-within:ring-[#33A1FF]/20 transition-all bg-gray-50">
                  {/* Toolbar */}
                  <div className="flex items-center gap-1 p-2 border-b border-gray-200 bg-white">
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600"><Bold className="w-4 h-4" /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600"><Italic className="w-4 h-4" /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600"><List className="w-4 h-4" /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600"><LinkIcon className="w-4 h-4" /></button>
                    <div className="w-[1px] h-4 bg-gray-200 mx-1"></div>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-[#33A1FF] text-[12px] font-bold px-2">H1</button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600 text-[12px] font-bold px-2">H2</button>
                  </div>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="写下这里的游玩感受、注意事项..."
                    className="w-full h-32 p-3 bg-transparent border-none focus:outline-none resize-none text-[14px] text-gray-800 placeholder:text-gray-400 leading-relaxed"
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[14px] font-bold text-gray-900 block">添加图片</label>
                  <span className="text-[12px] text-gray-400 font-medium">{images.length}/9</span>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-gray-100 group">
                      <ImageWithFallback src={img} alt="Uploaded" className="w-full h-full object-cover" />
                      <button 
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center text-white backdrop-blur-sm"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  
                  {images.length < 9 && (
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-1 cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <ImagePlus className="w-6 h-6 text-gray-400" />
                      <span className="text-[11px] font-bold text-gray-400">上传照片</span>
                    </div>
                  )}
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  multiple 
                  className="hidden" 
                />
              </div>
            </div>
            
            {/* Safe area padding for bottom */}
            <div className="h-safe" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};