import { Clock, Trash2 } from 'lucide-react';
import type { StudyLog } from '@/data/types';
import type { Subject } from '@/data/types';

interface LogListProps {
    logs: StudyLog[];
    subjects: Subject[];
    onDelete: (id: string) => void;
}

export const LogList = ({ logs, subjects, onDelete }: LogListProps) => {
    const sortedLogs = [...logs].sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    
    const groupedLogs = sortedLogs.reduce((acc, log) => {
        if (!acc[log.date]) {
            acc[log.date] = [];
        }
        acc[log.date].push(log);
        return acc;
    }, {} as Record<string, StudyLog[]>);
    
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const today = new Date();
        const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
        
        if (dateStr === today.toISOString().split('T')[0]) {
            return '今天';
        }
        if (dateStr === yesterday.toISOString().split('T')[0]) {
            return '昨天';
        }
        
        return `${date.getMonth() + 1}月${date.getDate()}日`;
    };
    
    const getDayOfWeek = (dateStr: string) => {
        const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        const date = new Date(dateStr);
        return days[date.getDay()];
    };
    
    return (
        <div className="space-y-6">
            {Object.keys(groupedLogs).map((date) => {
                const dayLogs = groupedLogs[date];
                const dayTotalMinutes = dayLogs.reduce((total, log) => total + log.duration, 0);
                
                return (
                    <div key={date}>
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {formatDate(date)}
                                </h3>
                                <span className="text-sm text-gray-500">
                                    {getDayOfWeek(date)}
                                </span>
                            </div>
                            <span className="text-sm text-accent">
                                {dayTotalMinutes}分钟
                            </span>
                        </div>
                        
                        <div className="space-y-3">
                            {dayLogs.map((log) => {
                                const subject = subjects.find((s) => s.id === log.subjectId);
                                
                                return (
                                    <div key={log.id} className="card">
                                        <div className="flex items-center gap-4">
                                            <div
                                                className="w-12 h-12 rounded-xl flex flex-col items-center justify-center"
                                                style={{ backgroundColor: `${subject?.color}20` }}
                                            >
                                                <Clock className="w-5 h-5 mb-1" style={{ color: subject?.color }} />
                                                <span className="text-xs" style={{ color: subject?.color }}>
                                                    {log.duration}分
                                                </span>
                                            </div>
                                            
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span
                                                        className="w-2 h-2 rounded-full"
                                                        style={{ backgroundColor: subject?.color }}
                                                    />
                                                    <span className="text-sm font-medium" style={{ color: subject?.color }}>
                                                        {subject?.name}
                                                    </span>
                                                    {log.type === 'timer' && (
                                                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                                                            计时
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-gray-700">{log.content}</p>
                                                {log.images && log.images.length > 0 && (
                                                    <div className="flex gap-2 mt-2">
                                                        {log.images.slice(0, 3).map((image, index) => (
                                                            <img
                                                                key={index}
                                                                src={image}
                                                                alt={`图片 ${index + 1}`}
                                                                className="w-16 h-16 rounded-lg object-cover border border-sky-100"
                                                            />
                                                        ))}
                                                        {log.images.length > 3 && (
                                                            <div className="w-16 h-16 rounded-lg bg-sky-100 flex items-center justify-center text-sm text-gray-500">
                                                                +{log.images.length - 3}
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                            
                                            <button
                                                onClick={() => onDelete(log.id)}
                                                className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
