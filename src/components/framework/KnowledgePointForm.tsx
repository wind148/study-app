import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { KnowledgePoint } from '@/data/types';
import { useAppStore } from '@/store/useAppStore';
import { ImageUploader } from '@/components/common/ImageUploader';

interface KnowledgePointFormProps {
    onClose: () => void;
    chapterId: string;
    subjectId: string;
    knowledgePoint?: KnowledgePoint | null;
}

export const KnowledgePointForm = ({ onClose, chapterId, subjectId, knowledgePoint }: KnowledgePointFormProps) => {
    const { getKnowledgePointsByChapter, addKnowledgePoint, updateKnowledgePoint } = useAppStore();
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        notes: '',
        images: [] as string[],
        status: 'not_started' as KnowledgePoint['status'],
        order: 1
    });
    
    useEffect(() => {
        const kps = getKnowledgePointsByChapter(chapterId);
        setFormData({
            title: knowledgePoint?.title || '',
            content: knowledgePoint?.content || '',
            notes: knowledgePoint?.notes || '',
            images: knowledgePoint?.images || [],
            status: knowledgePoint?.status || 'not_started',
            order: knowledgePoint?.order || kps.length + 1
        });
    }, [knowledgePoint, chapterId, getKnowledgePointsByChapter]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (knowledgePoint) {
            updateKnowledgePoint(knowledgePoint.id, { ...formData });
        } else {
            addKnowledgePoint({ ...formData, chapterId, subjectId });
        }
        
        onClose();
    };
    
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg border border-sky-100 shadow-xl">
                <div className="flex items-center justify-between p-4 border-b border-sky-100">
                    <h3 className="text-lg font-semibold text-gray-800">
                        {knowledgePoint ? '编辑知识点' : '添加知识点'}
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
                        <label className="block text-sm text-gray-500 mb-2">知识点标题</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="input w-full"
                            placeholder="例如：线性表"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">知识点内容</label>
                        <textarea
                            value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            className="input w-full resize-none"
                            rows={6}
                            placeholder="在这里输入知识点的详细内容..."
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">笔记</label>
                        <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            className="input w-full resize-none"
                            rows={3}
                            placeholder="记录你的学习笔记..."
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">图片</label>
                        <ImageUploader
                            images={formData.images}
                            onChange={(images) => setFormData({ ...formData, images })}
                        />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-500 mb-2">学习状态</label>
                            <select
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value as KnowledgePoint['status'] })}
                                className="input w-full"
                            >
                                <option value="not_started">未开始</option>
                                <option value="learning">学习中</option>
                                <option value="reviewing">复习中</option>
                                <option value="mastered">已掌握</option>
                            </select>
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
                            {knowledgePoint ? '保存修改' : '添加知识点'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
