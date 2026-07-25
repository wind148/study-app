import { useState } from 'react';
import { X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { ImageUploader } from '@/components/common/ImageUploader';

interface LogFormProps {
    onClose: () => void;
    prefilledSubject?: string;
    prefilledDuration?: number;
}

export const LogForm = ({ onClose, prefilledSubject, prefilledDuration }: LogFormProps) => {
    const { subjects, addLog } = useAppStore();
    
    const [formData, setFormData] = useState({
        subjectId: prefilledSubject || subjects[0]?.id || '',
        date: new Date().toISOString().split('T')[0],
        duration: prefilledDuration || 60,
        content: '',
        images: [] as string[]
    });
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        addLog({
            ...formData,
            type: 'manual' as const
        });
        
        onClose();
    };
    
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md border border-sky-100 shadow-xl">
                <div className="flex items-center justify-between p-4 border-b border-sky-100">
                    <h3 className="text-lg font-semibold text-gray-800">添加学习记录</h3>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-sky-50 text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">科目</label>
                        <select
                            value={formData.subjectId}
                            onChange={(e) => setFormData({ ...formData, subjectId: e.target.value })}
                            className="input w-full"
                        >
                            {subjects.map((subject) => (
                                <option key={subject.id} value={subject.id}>
                                    {subject.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">日期</label>
                        <input
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className="input w-full"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">学习时长（分钟）</label>
                        <input
                            type="number"
                            value={formData.duration}
                            onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
                            className="input w-full"
                            min="1"
                            max="480"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">学习内容</label>
                        <textarea
                            value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            className="input w-full resize-none"
                            rows={3}
                            placeholder="记录你学习了什么..."
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">图片</label>
                        <ImageUploader
                            images={formData.images}
                            onChange={(images) => setFormData({ ...formData, images })}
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
                            添加记录
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
