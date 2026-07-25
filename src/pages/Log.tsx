import { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Timer } from '@/components/log/Timer';
import { LogForm } from '@/components/log/LogForm';
import { LogList } from '@/components/log/LogList';
import { useAppStore } from '@/store/useAppStore';

export const LogPage = () => {
    const { logs, subjects, deleteLog, addLog } = useAppStore();
    const [showForm, setShowForm] = useState(false);
    const [filterSubject, setFilterSubject] = useState<string>('all');
    const [showTimerComplete, setShowTimerComplete] = useState(false);
    const [timerResult, setTimerResult] = useState({ duration: 0, subjectId: '' });
    
    const filteredLogs = filterSubject === 'all'
        ? logs
        : logs.filter((l) => l.subjectId === filterSubject);
    
    const handleTimerComplete = (seconds: number) => {
        const minutes = Math.round(seconds / 60);
        if (minutes > 0) {
            setTimerResult({ duration: minutes, subjectId: filterSubject === 'all' ? '' : filterSubject });
            setShowTimerComplete(true);
        }
    };
    
    const handleAddManual = () => {
        setShowTimerComplete(false);
        setShowForm(true);
    };
    
    const handleCloseForm = () => {
        setShowForm(false);
        setShowTimerComplete(false);
    };
    
    const handleDelete = (id: string) => {
        if (confirm('确定要删除这条学习记录吗？')) {
            deleteLog(id);
        }
    };
    
    const handleAddTimerLog = () => {
        addLog({
            subjectId: timerResult.subjectId || subjects[0]?.id || '',
            date: new Date().toISOString().split('T')[0],
            duration: timerResult.duration,
            content: '专注学习',
            images: [],
            type: 'timer'
        });
        setShowTimerComplete(false);
        setTimerResult({ duration: 0, subjectId: '' });
    };
    
    return (
        <div className="min-h-screen">
            <Header title="学习记录" />
            
            <main className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4">
                        <Timer onComplete={handleTimerComplete} />
                        
                        <div className="card">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-800">筛选记录</h3>
                            </div>
                            <div className="relative">
                                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                <select
                                    value={filterSubject}
                                    onChange={(e) => setFilterSubject(e.target.value)}
                                    className="input pl-10 w-full"
                                >
                                    <option value="all">全部科目</option>
                                    {subjects.map((subject) => (
                                        <option key={subject.id} value={subject.id}>
                                            {subject.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            
                            <button
                                onClick={handleAddManual}
                                className="btn btn-secondary w-full mt-4 flex items-center justify-center gap-2"
                            >
                                <Plus className="w-4 h-4" />
                                手动添加记录
                            </button>
                        </div>
                    </div>
                    
                    <div className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">
                                学习日志
                                <span className="text-gray-500 font-normal ml-2">
                                    ({filteredLogs.length}条记录)
                                </span>
                            </h3>
                        </div>
                        
                        {filteredLogs.length > 0 ? (
                            <LogList logs={filteredLogs} subjects={subjects} onDelete={handleDelete} />
                        ) : (
                            <div className="card text-center py-12">
                                <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Plus className="w-10 h-10 text-accent" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">暂无学习记录</h3>
                            <p className="text-gray-500 mb-6">开始记录你的学习历程吧！</p>
                                <div className="flex gap-3 justify-center">
                                    <button
                                        onClick={() => setShowForm(true)}
                                        className="btn btn-primary"
                                    >
                                        添加记录
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                
                {showForm && !showTimerComplete && (
                    <LogForm
                        onClose={handleCloseForm}
                        prefilledSubject={timerResult.subjectId || undefined}
                    />
                )}
                
                {showTimerComplete && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-2xl w-full max-w-md border border-sky-100 shadow-xl p-6">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-green-500">
                                    {timerResult.duration}
                                </span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">学习完成！</h3>
                            <p className="text-gray-500 mb-6">你已专注学习 {timerResult.duration} 分钟</p>
                                
                                <div className="flex gap-3">
                                    <button
                                        onClick={handleCloseForm}
                                        className="btn btn-secondary flex-1"
                                    >
                                        取消
                                    </button>
                                    <button
                                        onClick={handleAddTimerLog}
                                        className="btn btn-primary flex-1"
                                    >
                                        保存记录
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};
