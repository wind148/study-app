import { Plus, Timer, FileText, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const QuickActions = () => {
    const navigate = useNavigate();
    
    const actions = [
        { id: 'timer', label: '开始计时', icon: Timer, path: '/log', color: 'text-accent' },
        { id: 'add-log', label: '添加记录', icon: FileText, path: '/log', color: 'text-green-400' },
        { id: 'add-plan', label: '添加计划', icon: Target, path: '/plan', color: 'text-warning' }
    ];
    
    return (
        <div className="flex items-center gap-3">
            {actions.map((action) => {
                const Icon = action.icon;
                return (
                    <button
                        key={action.id}
                        onClick={() => navigate(action.path)}
                        className="flex items-center gap-2 px-4 py-2 bg-sky-100 rounded-xl hover:bg-sky-200 transition-all duration-200 hover:scale-105"
                    >
                        <Icon className={`w-4 h-4 ${action.color}`} />
                        <span className="text-sm text-gray-700">{action.label}</span>
                    </button>
                );
            })}
            <button className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center hover:bg-accent/90 transition-all duration-200 hover:scale-110 shadow-glow">
                <Plus className="w-5 h-5 text-white" />
            </button>
        </div>
    );
};
