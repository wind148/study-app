import { useState } from 'react';
import { Edit2, Trash2, Circle, Clock, RefreshCw, CheckCircle2 } from 'lucide-react';
import type { KnowledgePoint } from '@/data/types';

interface KnowledgePointItemProps {
    knowledgePoint: KnowledgePoint;
    subjectColor: string;
    onEdit: () => void;
    onDelete: () => void;
    onUpdate: (kp: Partial<KnowledgePoint>) => void;
}

const statusConfig = {
    not_started: { icon: Circle, color: 'text-gray-500', bgColor: 'bg-gray-500/20', label: '未开始' },
    learning: { icon: Clock, color: 'text-warning', bgColor: 'bg-warning/20', label: '学习中' },
    reviewing: { icon: RefreshCw, color: 'text-blue-400', bgColor: 'bg-blue-400/20', label: '复习中' },
    mastered: { icon: CheckCircle2, color: 'text-green-400', bgColor: 'bg-green-400/20', label: '已掌握' }
};

export const KnowledgePointItem = ({
    knowledgePoint,
    subjectColor,
    onEdit,
    onDelete,
    onUpdate
}: KnowledgePointItemProps) => {
    const [showActions, setShowActions] = useState(false);
    const StatusIcon = statusConfig[knowledgePoint.status].icon;
    
    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onUpdate({ status: e.target.value as KnowledgePoint['status'] });
    };
    
    return (
        <div
            className="flex items-center gap-4 p-4 hover:bg-sky-50/50 transition-colors"
            onMouseEnter={() => setShowActions(true)}
            onMouseLeave={() => setShowActions(false)}
        >
            <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${subjectColor}20` }}
            >
                <StatusIcon className={`w-5 h-5 ${statusConfig[knowledgePoint.status].color}`} />
            </div>
            
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <h5 className="font-medium text-gray-800 truncate">{knowledgePoint.title}</h5>
                    {knowledgePoint.content && (
                        <span className="text-xs text-gray-400">有内容</span>
                    )}
                    {knowledgePoint.images && knowledgePoint.images.length > 0 && (
                        <span className="text-xs text-gray-400">
                            {knowledgePoint.images.length}张图
                        </span>
                    )}
                </div>
                {knowledgePoint.content && (
                    <p className="text-sm text-gray-500 truncate mt-0.5">{knowledgePoint.content.slice(0, 50)}...</p>
                )}
                {knowledgePoint.images && knowledgePoint.images.length > 0 && (
                    <div className="flex gap-2 mt-2">
                        {knowledgePoint.images.slice(0, 3).map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`图片 ${index + 1}`}
                                className="w-12 h-12 rounded-lg object-cover border border-sky-100"
                            />
                        ))}
                        {knowledgePoint.images.length > 3 && (
                            <div className="w-12 h-12 rounded-lg bg-sky-100 flex items-center justify-center text-xs text-gray-500">
                                +{knowledgePoint.images.length - 3}
                            </div>
                        )}
                    </div>
                )}
            </div>
            
            <select
                value={knowledgePoint.status}
                onChange={handleStatusChange}
                className="input text-xs w-24"
            >
                <option value="not_started">未开始</option>
                <option value="learning">学习中</option>
                <option value="reviewing">复习中</option>
                <option value="mastered">已掌握</option>
            </select>
            
            <div className={`flex items-center gap-1 transition-opacity ${showActions ? 'opacity-100' : 'opacity-0'}`}>
                <button
                    onClick={onEdit}
                    className="p-2 rounded-lg hover:bg-sky-100 text-gray-500 hover:text-gray-700"
                    title="编辑知识点"
                >
                    <Edit2 className="w-4 h-4" />
                </button>
                <button
                    onClick={onDelete}
                    className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-500"
                    title="删除知识点"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};
