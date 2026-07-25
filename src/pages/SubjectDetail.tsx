import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Target, Clock, BookOpen, Plus } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { useAppStore } from '@/store/useAppStore';
import { ProgressRing } from '@/components/dashboard/ProgressRing';

export const SubjectDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { subjects, plans, logs } = useAppStore();
    
    const subject = subjects.find((s) => s.id === id);
    
    if (!subject) {
        return (
            <div className="min-h-screen">
                <Header title="科目详情" />
                <main className="p-6">
                    <div className="card text-center py-12">
                        <p className="text-gray-400">科目不存在</p>
                        <button onClick={() => navigate('/subjects')} className="btn btn-primary mt-4">
                            返回科目列表
                        </button>
                    </div>
                </main>
            </div>
        );
    }
    
    const subjectPlans = plans.filter((p) => p.subjectId === subject.id);
    const subjectLogs = logs.filter((l) => l.subjectId === subject.id);
    const totalMinutes = subjectLogs.reduce((total, log) => total + log.duration, 0);
    const totalHours = (totalMinutes / 60).toFixed(1);
    
    const completedPlans = subjectPlans.filter((p) => p.completed).length;
    const planProgress = subjectPlans.length > 0 
        ? Math.round((completedPlans / subjectPlans.length) * 100)
        : 0;
    
    const recentLogs = subjectLogs.slice(-5).reverse();
    
    return (
        <div className="min-h-screen">
            <Header title={subject.name} />
            
            <main className="p-6">
                <button
                    onClick={() => navigate('/subjects')}
                    className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                    返回科目列表
                </button>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1">
                        <div className="card bg-gradient-to-br from-sky-50 to-white">
                            <div className="flex items-center gap-4 mb-6">
                                <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                                    style={{ backgroundColor: `${subject.color}20` }}
                                >
                                    <span
                                        className="w-6 h-6 rounded-full"
                                        style={{ backgroundColor: subject.color }}
                                    />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">{subject.name}</h2>
                                <p className="text-sm text-gray-500">{subject.description}</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-center mb-6">
                                <div className="relative">
                                    <ProgressRing progress={planProgress} size={140} strokeWidth={10} color={subject.color} />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-3xl font-bold text-gray-800">{planProgress}%</span>
                                        <span className="text-xs text-gray-500">计划完成</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white rounded-xl p-4 border border-sky-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Target className="w-5 h-5" style={{ color: subject.color }} />
                                        <span className="text-sm text-gray-500">学习计划</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-800">{subjectPlans.length}</span>
                                </div>
                                <div className="bg-white rounded-xl p-4 border border-sky-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock className="w-5 h-5" style={{ color: subject.color }} />
                                        <span className="text-sm text-gray-500">学习时长</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-800">{totalHours}</span>
                                    <span className="text-sm text-gray-500">小时</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="lg:col-span-2 space-y-6">
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-800">学习计划</h3>
                                <button
                                    onClick={() => navigate('/plan')}
                                    className="flex items-center gap-1 text-sm text-accent hover:text-accent/80"
                                >
                                    <Plus className="w-4 h-4" />
                                    添加计划
                                </button>
                            </div>
                            
                            {subjectPlans.length > 0 ? (
                                <div className="space-y-3">
                                    {subjectPlans.map((plan) => (
                                        <div key={plan.id} className="card">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h4 className="font-medium text-gray-800">{plan.title}</h4>
                                                    <p className="text-sm text-gray-500">{plan.description}</p>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-xl font-bold" style={{ color: subject.color }}>
                                                        {plan.progress}%
                                                    </span>
                                                    <div className="progress-bar mt-2 w-24">
                                                        <div
                                                            className="progress-fill"
                                                            style={{
                                                                width: `${plan.progress}%`,
                                                                backgroundColor: subject.color
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="card text-center py-8">
                                    <Target className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                                    <p className="text-gray-500">暂无学习计划</p>
                                </div>
                            )}
                        </div>
                        
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-800">最近记录</h3>
                                <button
                                    onClick={() => navigate('/log')}
                                    className="flex items-center gap-1 text-sm text-accent hover:text-accent/80"
                                >
                                    查看全部 <BookOpen className="w-4 h-4" />
                                </button>
                            </div>
                            
                            {recentLogs.length > 0 ? (
                                <div className="space-y-3">
                                    {recentLogs.map((log) => (
                                        <div key={log.id} className="card">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                                                    style={{ backgroundColor: `${subject.color}20` }}
                                                >
                                                    <Clock className="w-5 h-5" style={{ color: subject.color }} />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between">
                                                        <span className="font-medium text-gray-800">{log.content}</span>
                                                        <span className="text-sm" style={{ color: subject.color }}>
                                                            {log.duration}分钟
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-gray-500">{log.date}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="card text-center py-8">
                                    <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                                    <p className="text-gray-500">暂无学习记录</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
