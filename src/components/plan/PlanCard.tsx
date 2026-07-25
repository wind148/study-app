import { CheckCircle, Edit2, Trash2 } from 'lucide-react';
import type { Plan } from '@/data/types';
import type { Subject } from '@/data/types';

interface PlanCardProps {
    plan: Plan;
    subject: Subject;
    onEdit: (plan: Plan) => void;
    onDelete: (id: string) => void;
    onUpdateProgress: (id: string, progress: number) => void;
}

export const PlanCard = ({ plan, subject, onEdit, onDelete, onUpdateProgress }: PlanCardProps) => {
    return (
        <div className={`card ${plan.completed ? 'opacity-60' : ''}`}>
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                    <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: subject.color }}
                    />
                    <span className="text-sm font-medium" style={{ color: subject.color }}>
                        {subject.name}
                    </span>
                    {plan.completed && (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onEdit(plan)}
                        className="p-1.5 rounded-lg hover:bg-sky-50 text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onDelete(plan.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-500 transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
            
            <h4 className="font-semibold text-gray-800 mb-1">{plan.title}</h4>
            <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
            
            <div className="mb-3">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">进度</span>
                    <span className="text-sm font-medium" style={{ color: subject.color }}>
                        {plan.progress}%
                    </span>
                </div>
                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{
                            width: `${plan.progress}%`,
                            backgroundColor: subject.color
                        }}
                    />
                </div>
            </div>
            
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div>
                        <p className="text-xs text-gray-500">开始</p>
                        <p className="text-sm text-gray-700">{plan.startDate}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">结束</p>
                        <p className="text-sm text-gray-700">{plan.endDate}</p>
                    </div>
                </div>
                
                <div className="flex items-center gap-2">
                    {[25, 50, 75, 100].map((p) => (
                        <button
                            key={p}
                            onClick={() => onUpdateProgress(plan.id, p)}
                            className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${
                                plan.progress >= p
                                    ? 'bg-accent text-white'
                                    : 'bg-sky-50 text-gray-600 hover:bg-sky-100'
                            }`}
                        >
                            {p}%
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
