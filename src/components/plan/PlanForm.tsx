import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Plan } from '@/data/types';
import { useAppStore } from '@/store/useAppStore';

interface PlanFormProps {
    onClose: () => void;
    plan?: Plan | null;
}

export const PlanForm = ({ onClose, plan }: PlanFormProps) => {
    const { subjects, addPlan, updatePlan } = useAppStore();
    
    const [formData, setFormData] = useState({
        subjectId: subjects[0]?.id || '',
        title: '',
        description: '',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        progress: 0,
        completed: false
    });
    
    useEffect(() => {
        if (plan) {
            setFormData({
                subjectId: plan.subjectId,
                title: plan.title,
                description: plan.description,
                startDate: plan.startDate,
                endDate: plan.endDate,
                progress: plan.progress,
                completed: plan.completed
            });
        }
    }, [plan]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (plan) {
            updatePlan(plan.id, formData);
        } else {
            addPlan(formData);
        }
        
        onClose();
    };
    
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg border border-sky-100 shadow-xl">
                <div className="flex items-center justify-between p-4 border-b border-sky-100">
                    <h3 className="text-lg font-semibold text-gray-800">
                        {plan ? '编辑计划' : '添加学习计划'}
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
                        <label className="block text-sm text-gray-500 mb-2">计划标题</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="input w-full"
                            placeholder="例如：数据结构基础复习"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm text-gray-500 mb-2">计划描述</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="input w-full resize-none"
                            rows={3}
                            placeholder="描述一下这个计划的内容..."
                        />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-500 mb-2">开始日期</label>
                            <input
                                type="date"
                                value={formData.startDate}
                                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                className="input w-full"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-500 mb-2">结束日期</label>
                            <input
                                type="date"
                                value={formData.endDate}
                                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                className="input w-full"
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={formData.completed}
                                onChange={(e) => setFormData({ ...formData, completed: e.target.checked })}
                                className="w-4 h-4 rounded border-sky-200 bg-white text-accent focus:ring-accent"
                            />
                            <span className="text-sm text-gray-700">已完成</span>
                        </label>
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
                            {plan ? '保存修改' : '添加计划'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
