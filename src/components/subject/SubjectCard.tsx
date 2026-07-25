import { ChevronRight, BookOpen, Clock, Target } from 'lucide-react';
import type { Subject } from '@/data/types';
import { useNavigate } from 'react-router-dom';

interface SubjectCardProps {
    subject: Subject;
    planCount: number;
    logCount: number;
    totalMinutes: number;
}

export const SubjectCard = ({ subject, planCount, logCount, totalMinutes }: SubjectCardProps) => {
    const navigate = useNavigate();
    
    return (
        <div
            onClick={() => navigate(`/subject/${subject.id}`)}
            className="card cursor-pointer hover:border-accent transition-all duration-300 hover:scale-[1.02] group"
            style={{ borderColor: `${subject.color}40` }}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${subject.color}20` }}
                    >
                        <span
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: subject.color }}
                        />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800">{subject.name}</h3>
                        <p className="text-xs text-gray-500 line-clamp-1">{subject.description}</p>
                    </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-accent transition-colors" />
            </div>
            
            <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                        <Target className="w-4 h-4" style={{ color: subject.color }} />
                        <span className="text-xl font-bold text-gray-800">{planCount}</span>
                    </div>
                    <p className="text-xs text-gray-500">计划</p>
                </div>
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                        <Clock className="w-4 h-4" style={{ color: subject.color }} />
                        <span className="text-xl font-bold text-gray-800">{(totalMinutes / 60).toFixed(1)}</span>
                    </div>
                    <p className="text-xs text-gray-500">小时</p>
                </div>
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                        <BookOpen className="w-4 h-4" style={{ color: subject.color }} />
                        <span className="text-xl font-bold text-gray-800">{logCount}</span>
                    </div>
                    <p className="text-xs text-gray-500">记录</p>
                </div>
            </div>
        </div>
    );
};
