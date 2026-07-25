import { useAppStore } from '@/store/useAppStore';
import { Clock, AlertCircle } from 'lucide-react';

export const Countdown = () => {
    const { settings } = useAppStore();
    
    const examDate = new Date(settings.examDate);
    const now = new Date();
    const diff = examDate.getTime() - now.getTime();
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    const isUrgent = days <= 30;
    
    return (
        <div className={`card bg-gradient-to-br ${isUrgent ? 'from-warning/20 to-sky-100' : 'from-accent/20 to-sky-100'} border-sky-200`}>
            <div className="flex items-start justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        {isUrgent ? (
                            <AlertCircle className="w-5 h-5 text-warning animate-pulse" />
                        ) : (
                            <Clock className="w-5 h-5 text-accent" />
                        )}
                        <span className="text-sm text-gray-500">距离考研还有</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className={`text-5xl font-bold ${isUrgent ? 'text-warning' : 'text-gradient'}`}>
                            {days}
                        </span>
                        <span className="text-gray-600">天</span>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span>{hours}小时</span>
                        <span>{minutes}分钟</span>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-500">考试日期</p>
                    <p className="text-lg font-medium text-gray-800">{settings.examDate}</p>
                </div>
            </div>
        </div>
    );
};
