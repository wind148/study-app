import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Chapter } from '@/data/types';
import { useAppStore } from '@/store/useAppStore';

interface ChapterFormProps {
    onClose: () => void;
    subjectId: string;
    chapter?: Chapter | null;
}

export const ChapterForm = ({ onClose, subjectId, chapter }: ChapterFormProps) => {
    const { getChaptersBySubject, addChapter, updateChapter } = useAppStore();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        order: 1
    });
    
    useEffect(() => {
        const chapters = getChaptersBySubject(subjectId);
        setFormData({
            title: chapter?.title || '',
            description: chapter?.description || '',
            order: chapter?.order || chapters.length + 1
        });
    }, [chapter, subjectId, getChaptersBySubject]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (chapter) {
            updateChapter(chapter.id, { ...formData, subjectId });
        } else {
            addChapter({ ...formData, subjectId });
        }
        
        onClose();
    };
    
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md border border-sky-100 shadow-xl">
                <div className="flex items-center justify-between p-4 border-b border-sky-100">
                    <h3 className="text-lg font-semibold text-gray-800">
                        {chapter ? '编辑章节' : '添加章节'}
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-sky-50 text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">章节标题</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="input w-full"
                            placeholder="例如：数据结构"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">章节描述</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="input w-full resize-none"
                            rows={3}
                            placeholder="描述一下这个章节的内容..."
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">排序</label>
                        <input
                            type="number"
                            value={formData.order}
                            onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 1 })}
                            className="input w-full"
                            min="1"
                        />
                    </div>
                    
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn btn-secondary flex-1"
                        >
                            取消
                        </button>
                        <button type="submit" className="btn btn-primary flex-1">
                            {chapter ? '保存修改' : '添加章节'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
