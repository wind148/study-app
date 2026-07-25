import { LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAppStore } from '@/store/useAppStore';
import logoImg from '@/assets/images/b5e0746072b2bd6fdaafed3dc1fec4a2.jpg';
import bgImg from '@/assets/images/74e2b67b82413610408955e3bbe5fbd0.jpg';
import iconDashboard from '@/assets/images/185c0a84df60aad48bf15df9186c48f4.jpg';
import iconFramework from '@/assets/images/3fdce3c8d9c2cffa3b05d52909dd55dd.jpg';
import iconPlan from '@/assets/images/5c6bb71a51f440fd177db28dc11cdbbc.jpg';
import iconLog from '@/assets/images/7a680eac1f18e3f9566ab8fbfc893be6.jpg';
import iconSubjects from '@/assets/images/dd8808decf203dc523e196417a8291e8.jpg';

const navItems = [
    { id: 'dashboard', label: '学习概览', icon: iconDashboard, path: '/' },
    { id: 'framework', label: '知识框架', icon: iconFramework, path: '/framework' },
    { id: 'plan', label: '学习计划', icon: iconPlan, path: '/plan' },
    { id: 'log', label: '学习记录', icon: iconLog, path: '/log' },
    { id: 'subjects', label: '科目管理', icon: iconSubjects, path: '/subjects' }
];

export const Sidebar = () => {
    const location = useLocation();
    const { user, logout } = useAuth();
    const { settings } = useAppStore();

    const getDaysUntilExam = () => {
        const examDate = new Date(settings.examDate);
        const today = new Date();
        const diffTime = examDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const daysUntilExam = getDaysUntilExam();
    const examYear = settings.examDate.split('-')[0];
    
    return (
        <aside className="w-64 h-screen fixed left-0 top-0 flex flex-col shadow-lg overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <img 
                    src={bgImg} 
                    alt="Background" 
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="relative p-6 border-b border-white/20 bg-white/80 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden shadow-md border-2 border-white">
                        <img 
                            src={logoImg} 
                            alt="Logo" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-800">阿瑶的学习日常</h1>
                        <p className="text-xs text-gray-500">距离{examYear}考研还有{daysUntilExam}天</p>
                    </div>
                </div>
            </div>
            
            <nav className="relative flex-1 p-4 space-y-2">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    
                    return (
                        <Link
                            key={item.id}
                            to={item.path}
                            className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                                isActive
                                    ? 'bg-accent/20 text-accent shadow-glow backdrop-blur-sm'
                                    : 'text-gray-600 hover:bg-white/60 hover:text-gray-800 backdrop-blur-sm'
                            }`}
                        >
                            <div className="w-5 h-5 rounded-lg overflow-hidden">
                                <img 
                                    src={item.icon} 
                                    alt={item.label} 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
            
            <div className="relative p-4 border-t border-white/20 space-y-3 bg-white/60 backdrop-blur-sm">
                <div className="card bg-gradient-to-br from-white/80 to-white/40 border-white/40 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-accent">
                                {user?.email?.charAt(0).toUpperCase()}
                            </span>
                        </div>
                        <div>
                            <p className="text-sm text-gray-700 font-medium">{user?.email}</p>
                            <p className="text-xs text-gray-500">已登录</p>
                        </div>
                    </div>
                </div>
                
                <button
                    onClick={logout}
                    className="relative w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-white/80 rounded-xl transition-colors"
                >
                    <LogOut className="w-4 h-4" />
                    退出登录
                </button>
            </div>
        </aside>
    );
};