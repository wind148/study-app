import { Countdown } from '@/components/dashboard/Countdown';
import { WeeklyHoursCard, StudyDaysCard, StreakCard } from '@/components/dashboard/StatsCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { ProgressRing } from '@/components/dashboard/ProgressRing';
import { Header } from '@/components/layout/Header';
import { useAppStore } from '@/store/useAppStore';
import { BookOpen, ChevronRight, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
    const { plans, logs, getWeeklyStudyHours, getStudyDays, getStreak, subjects } = useAppStore();
    const navigate = useNavigate();
    
    const weeklyHours = getWeeklyStudyHours();
    const studyDays = getStudyDays();
    const streak = getStreak();
    
    const todayLogs = logs.filter((l) => {
        const today = new Date().toISOString().split('T')[0];
        return l.date === today;
    });
    
    const todayMinutes = todayLogs.reduce((total, log) => total + log.duration, 0);
    const todayHours = (todayMinutes / 60).toFixed(1);
    
    const avgDailyGoal = 8;
    const progress = Math.min((parseFloat(todayHours) / avgDailyGoal) * 100, 100);
    
    const recentPlans = plans.slice(0, 3);
    
    return (
        <div className="min-h-screen">
            <Header title="学习概览" />
            
            <main className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    <div className="lg:col-span-2">
                        <Countdown />
                    </div>
                    <div className="card">
                        <div className="flex flex-col items-center justify-center h-full">
                            <div className="relative">
                                <ProgressRing progress={progress} size={140} strokeWidth={10} />
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-bold text-gray-800">{todayHours}</span>
                                <span className="text-sm text-gray-500">小时</span>
                                </div>
                            </div>
                            <p className="mt-4 text-sm text-gray-500">今日学习进度</p>
                        </div>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <WeeklyHoursCard hours={weeklyHours} />
                    <StudyDaysCard days={studyDays} />
                    <StreakCard streak={streak} />
                </div>
                
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">快速操作</h3>
                </div>
                <div className="card mb-6">
                    <QuickActions />
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">近期计划</h3>
                            <button
                                onClick={() => navigate('/plan')}
                                className="flex items-center gap-1 text-sm text-accent hover:text-accent/80"
                            >
                                查看全部 <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {recentPlans.length > 0 ? (
                                recentPlans.map((plan) => {
                                    const subject = subjects.find((s) => s.id === plan.subjectId);
                                    return (
                                        <div key={plan.id} className="card">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span
                                                            className="w-2 h-2 rounded-full"
                                                            style={{ backgroundColor: subject?.color || '#00d4ff' }}
                                                        />
                                                        <span className="text-sm text-gray-500">{subject?.name}</span>
                                                    </div>
                                                    <h4 className="font-medium text-gray-800">{plan.title}</h4>
                                                    <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-2xl font-bold" style={{ color: subject?.color }}>
                                                        {plan.progress}%
                                                    </span>
                                                    <div className="progress-bar mt-2 w-24">
                                                        <div
                                                            className="progress-fill"
                                                            style={{
                                                                width: `${plan.progress}%`,
                                                                backgroundColor: subject?.color
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="card text-center py-8">
                                    <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                                    <p className="text-gray-500">暂无计划，点击上方添加</p>
                                </div>
                            )}
                        </div>
                    </div>
                    
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">今日记录</h3>
                            <button
                                onClick={() => navigate('/log')}
                                className="flex items-center gap-1 text-sm text-accent hover:text-accent/80"
                            >
                                查看全部 <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {todayLogs.length > 0 ? (
                                todayLogs.map((log) => {
                                    const subject = subjects.find((s) => s.id === log.subjectId);
                                    return (
                                        <div key={log.id} className="card">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                                                    style={{ backgroundColor: `${subject?.color}20` }}
                                                >
                                                    <span
                                                        className="w-3 h-3 rounded-full"
                                                        style={{ backgroundColor: subject?.color }}
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between">
                                                        <span className="font-medium text-gray-800">{log.content}</span>
                                                        <span className="text-sm" style={{ color: subject?.color }}>
                                                            {log.duration}分钟
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-gray-500">{subject?.name}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="card text-center py-8">
                                    <Clock className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                                    <p className="text-gray-500">今天还没有学习记录</p>
                                    <button
                                        onClick={() => navigate('/log')}
                                        className="btn btn-primary mt-3"
                                    >
                                        开始学习
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
