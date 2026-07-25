import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Image, Plus, X } from 'lucide-react';

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
}

export const ImageUploader = ({ images, onChange, maxImages = 10 }: ImageUploaderProps) => {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    const newImages = [...images];

    for (let i = 0; i < files.length && newImages.length < maxImages; i++) {
      const file = files[i];
      const fileExtension = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExtension}`;

      const { data, error } = await supabase.storage
        .from('images')
        .upload(`uploads/${fileName}`, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (!error && data) {
        const { data: urlData } = supabase.storage.from('images').getPublicUrl(data.path);
        if (urlData) {
          newImages.push(urlData.publicUrl);
        }
      }
    }

    onChange(newImages);
    setUploading(false);
    e.target.value = '';
  };

  const handleRemove = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onChange(newImages);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        {images.map((image, index) => (
          <div key={index} className="relative w-24 h-24 rounded-lg overflow-hidden border border-sky-200">
            <img
              src={image}
              alt={`上传图片 ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => handleRemove(index)}
              className="absolute top-1 right-1 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        ))}

        {images.length < maxImages && (
          <label className="w-24 h-24 rounded-lg border-2 border-dashed border-sky-300 flex flex-col items-center justify-center cursor-pointer hover:border-accent hover:bg-sky-50 transition-all">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              disabled={uploading}
              className="hidden"
            />
            {uploading ? (
              <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Plus className="w-5 h-5 text-gray-400" />
                <span className="text-xs text-gray-400 mt-1">添加</span>
              </>
            )}
          </label>
        )}
      </div>

      {images.length === 0 && (
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Image className="w-4 h-4" />
          <span>点击上方添加图片（最多{maxImages}张）</span>
        </div>
      )}
    </div>
  );
};
