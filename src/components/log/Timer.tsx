import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

interface TimerProps {
    onComplete: (duration: number) => void;
}

export const Timer = ({ onComplete }: TimerProps) => {
    const { subjects } = useAppStore();
    const [isRunning, setIsRunning] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [selectedSubject, setSelectedSubject] = useState(subjects[0]?.id || '');
    const [note, setNote] = useState('');
    
    useEffect(() => {
        let interval: number | undefined;
        
        if (isRunning) {
            interval = window.setInterval(() => {
                setSeconds((prev) => prev + 1);
            }, 1000);
        }
        
        return () => {
            if (interval) {
                clearInterval(interval);
            }
        };
    }, [isRunning]);
    
    const formatTime = useCallback((totalSeconds: number) => {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;
        
        if (hours > 0) {
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, []);
    
    const handleStart = () => {
        setIsRunning(true);
    };
    
    const handlePause = () => {
        setIsRunning(false);
    };
    
    const handleStop = () => {
        setIsRunning(false);
        onComplete(seconds);
        setSeconds(0);
        setNote('');
    };
    
    const handleReset = () => {
        setIsRunning(false);
        setSeconds(0);
        setNote('');
    };
    
    return (
        <div className="card bg-gradient-to-br from-accent/10 to-sky-100 border-accent/30">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">专注计时器</h3>
            
            <div className="flex flex-col items-center mb-6">
                <div className="text-5xl font-mono font-bold text-gray-800 mb-2">
                    {formatTime(seconds)}
                </div>
                <p className="text-sm text-gray-500">
                    {seconds >= 60 ? `${Math.floor(seconds / 60)}分钟` : `${seconds}秒`}
                </p>
            </div>
            
            <div className="space-y-4 mb-6">
                <div>
                    <label className="block text-sm text-gray-500 mb-2">选择科目</label>
                    <select
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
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
                    <label className="block text-sm text-gray-500 mb-2">学习内容（可选）</label>
                    <input
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="input w-full"
                        placeholder="记录你正在学习什么..."
                    />
                </div>
            </div>
            
            <div className="flex items-center justify-center gap-4">
                {!isRunning && seconds === 0 && (
                    <button
                        onClick={handleStart}
                        className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center hover:bg-green-400 transition-all hover:scale-105 shadow-lg shadow-green-500/30"
                    >
                        <Play className="w-8 h-8 text-white ml-1" />
                    </button>
                )}
                
                {isRunning && (
                    <button
                        onClick={handlePause}
                        className="w-16 h-16 rounded-full bg-warning flex items-center justify-center hover:bg-warning/90 transition-all hover:scale-105 shadow-lg shadow-warning/30"
                    >
                        <Pause className="w-8 h-8 text-white" />
                    </button>
                )}
                
                {!isRunning && seconds > 0 && (
                    <>
                        <button
                            onClick={handleStart}
                            className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center hover:bg-green-500/30 transition-all"
                        >
                            <Play className="w-6 h-6 text-green-400 ml-0.5" />
                        </button>
                        <button
                            onClick={handleStop}
                            className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center hover:bg-red-400 transition-all hover:scale-105 shadow-lg shadow-red-500/30"
                        >
                            <Square className="w-7 h-7 text-white" />
                        </button>
                        <button
                            onClick={handleReset}
                            className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center hover:bg-sky-200 transition-all"
                        >
                            <RotateCcw className="w-6 h-6 text-gray-500" />
                        </button>
                    </>
                )}
            </div>
            
            <div className="mt-6 pt-4 border-t border-sky-200">
                <p className="text-xs text-gray-500 text-center">
                    提示：学习完成后会自动记录到学习日志中
                </p>
            </div>
        </div>
    );
};
