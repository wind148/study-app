import { Calendar, Settings, Moon, CloudDownload, CloudUpload, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';

export const Header = ({ title }: { title: string }) => {
    const { settings, updateSettings, syncStatus, syncFromCloud, syncToCloud } = useAppStore();
    const [showSettings, setShowSettings] = useState(false);
    
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateSettings({ examDate: e.target.value });
    };
    
    return (
        <header className="bg-white/80 backdrop-blur-sm border-b border-sky-100 px-6 py-4 shadow-sm">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">{title}</h2>
                
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={syncFromCloud}
                            disabled={syncStatus === 'syncing'}
                            className="flex items-center gap-2 px-3 py-2 bg-sky-50 rounded-lg hover:bg-sky-100 transition-colors disabled:opacity-50"
                            title="从云端同步"
                        >
                            {syncStatus === 'syncing' ? (
                                <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                            ) : syncStatus === 'synced' ? (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                            ) : (
                                <CloudDownload className="w-4 h-4 text-accent" />
                            )}
                            <span className="text-sm text-gray-700">同步</span>
                        </button>
                        <button
                            onClick={syncToCloud}
                            disabled={syncStatus === 'syncing'}
                            className="flex items-center gap-2 px-3 py-2 bg-sky-50 rounded-lg hover:bg-sky-100 transition-colors disabled:opacity-50"
                            title="上传到云端"
                        >
                            <CloudUpload className="w-4 h-4 text-accent" />
                        </button>
                    </div>
                    
                    <div className="relative">
                        <button
                            onClick={() => setShowSettings(!showSettings)}
                            className="flex items-center gap-2 px-4 py-2 bg-sky-50 rounded-lg hover:bg-sky-100 transition-colors"
                        >
                            <Calendar className="w-4 h-4 text-accent" />
                            <span className="text-sm text-gray-700">
                                考试日期: {settings.examDate}
                            </span>
                            <Settings className="w-4 h-4 text-gray-500" />
                        </button>
                        
                        {showSettings && (
                            <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl border border-sky-100 shadow-xl p-4 z-50">
                                <div className="flex items-center gap-2 mb-4">
                                    <Moon className="w-5 h-5 text-accent" />
                                    <span className="font-medium text-gray-800">设置</span>
                                </div>
                                
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm text-gray-500 mb-2">
                                            考研日期
                                        </label>
                                        <input
                                            type="date"
                                            value={settings.examDate}
                                            onChange={handleDateChange}
                                            className="input w-full"
                                        />
                                    </div>
                                </div>
                                
                                <button
                                    onClick={() => setShowSettings(false)}
                                    className="btn btn-primary w-full mt-4"
                                >
                                    确定
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};
