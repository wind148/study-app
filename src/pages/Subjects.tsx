import { Header } from '@/components/layout/Header';
import { SubjectCard } from '@/components/subject/SubjectCard';
import { useAppStore } from '@/store/useAppStore';

export const SubjectsPage = () => {
    const { subjects, plans, logs } = useAppStore();
    
    const getSubjectStats = (subjectId: string) => {
        const subjectPlans = plans.filter((p) => p.subjectId === subjectId);
        const subjectLogs = logs.filter((l) => l.subjectId === subjectId);
        const totalMinutes = subjectLogs.reduce((total, log) => total + log.duration, 0);
        
        return {
            planCount: subjectPlans.length,
            logCount: subjectLogs.length,
            totalMinutes
        };
    };
    
    return (
        <div className="min-h-screen">
            <Header title="科目管理" />
            
            <main className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {subjects.map((subject) => {
                        const stats = getSubjectStats(subject.id);
                        return (
                            <SubjectCard
                                key={subject.id}
                                subject={subject}
                                planCount={stats.planCount}
                                logCount={stats.logCount}
                                totalMinutes={stats.totalMinutes}
                            />
                        );
                    })}
                </div>
            </main>
        </div>
    );
};
