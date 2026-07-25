import { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { PlanCard } from '@/components/plan/PlanCard';
import { PlanForm } from '@/components/plan/PlanForm';
import { useAppStore } from '@/store/useAppStore';
import type { Plan } from '@/data/types';

export const PlanPage = () => {
    const { plans, subjects, deletePlan, updatePlan } = useAppStore();
    const [showForm, setShowForm] = useState(false);
    const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
    const [filterSubject, setFilterSubject] = useState<string>('all');
    
    const filteredPlans = filterSubject === 'all'
        ? plans
        : plans.filter((p) => p.subjectId === filterSubject);
    
    const groupedPlans = filteredPlans.reduce((acc, plan) => {
        if (!acc[plan.subjectId]) {
            acc[plan.subjectId] = [];
        }
        acc[plan.subjectId].push(plan);
        return acc;
    }, {} as Record<string, Plan[]>);
    
    const handleEdit = (plan: Plan) => {
        setEditingPlan(plan);
        setShowForm(true);
    };
    
    const handleDelete = (id: string) => {
        if (confirm('确定要删除这个计划吗？')) {
            deletePlan(id);
        }
    };
    
    const handleUpdateProgress = (id: string, progress: number) => {
        updatePlan(id, { progress, completed: progress === 100 });
    };
    
    return (
        <div className="min-h-screen">
            <Header title="学习计划" />
            
            <main className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            <select
                                value={filterSubject}
                                onChange={(e) => setFilterSubject(e.target.value)}
                                className="input pl-10"
                            >
                                <option value="all">全部科目</option>
                                {subjects.map((subject) => (
                                    <option key={subject.id} value={subject.id}>
                                        {subject.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <button
                        onClick={() => {
                            setEditingPlan(null);
                            setShowForm(true);
                        }}
                        className="btn btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        添加计划
                    </button>
                </div>
                
                {Object.keys(groupedPlans).length > 0 ? (
                    <div className="space-y-6">
                        {Object.keys(groupedPlans).map((subjectId) => {
                            const subject = subjects.find((s) => s.id === subjectId);
                            const subjectPlans = groupedPlans[subjectId];
                            
                            return (
                                <div key={subjectId}>
                                    <div className="flex items-center gap-3 mb-4">
                                        <span
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: subject?.color }}
                                        />
                                        <h3 className="text-lg font-semibold text-gray-800">
                                            {subject?.name}
                                        </h3>
                                        <span className="text-sm text-gray-500">
                                            ({subjectPlans.length}个计划)
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                        {subjectPlans.map((plan) => (
                                            <PlanCard
                                                key={plan.id}
                                                plan={plan}
                                                subject={subject!}
                                                onEdit={handleEdit}
                                                onDelete={handleDelete}
                                                onUpdateProgress={handleUpdateProgress}
                                            />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="card text-center py-12">
                        <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Plus className="w-10 h-10 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">暂无学习计划</h3>
                    <p className="text-gray-500 mb-6">开始制定你的学习计划吧！</p>
                        <button
                            onClick={() => {
                                setEditingPlan(null);
                                setShowForm(true);
                            }}
                            className="btn btn-primary"
                        >
                            添加计划
                        </button>
                    </div>
                )}
                
                {showForm && (
                    <PlanForm
                        onClose={() => {
                            setShowForm(false);
                            setEditingPlan(null);
                        }}
                        plan={editingPlan}
                    />
                )}
            </main>
        </div>
    );
};
