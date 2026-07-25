import { create } from 'zustand';
import { loadState, saveState } from '@/utils/storage';
import { supabase } from '@/lib/supabase';
import type { Subject, Chapter, KnowledgePoint, Plan, StudyLog, UserSettings } from '@/data/types';

interface AppStore {
    subjects: Subject[];
    chapters: Chapter[];
    knowledgePoints: KnowledgePoint[];
    plans: Plan[];
    logs: StudyLog[];
    settings: UserSettings;
    syncStatus: 'idle' | 'syncing' | 'synced';
    
    addSubject: (subject: Omit<Subject, 'id'>) => Promise<void>;
    updateSubject: (id: string, subject: Partial<Subject>) => Promise<void>;
    deleteSubject: (id: string) => Promise<void>;
    
    addChapter: (chapter: Omit<Chapter, 'id'>) => Promise<void>;
    updateChapter: (id: string, chapter: Partial<Chapter>) => Promise<void>;
    deleteChapter: (id: string) => Promise<void>;
    toggleChapter: (id: string) => Promise<void>;
    
    addKnowledgePoint: (kp: Omit<KnowledgePoint, 'id'>) => Promise<void>;
    updateKnowledgePoint: (id: string, kp: Partial<KnowledgePoint>) => Promise<void>;
    deleteKnowledgePoint: (id: string) => Promise<void>;
    
    addPlan: (plan: Omit<Plan, 'id'>) => Promise<void>;
    updatePlan: (id: string, plan: Partial<Plan>) => Promise<void>;
    deletePlan: (id: string) => Promise<void>;
    
    addLog: (log: Omit<StudyLog, 'id'>) => Promise<void>;
    updateLog: (id: string, log: Partial<StudyLog>) => Promise<void>;
    deleteLog: (id: string) => Promise<void>;
    
    updateSettings: (settings: Partial<UserSettings>) => Promise<void>;
    
    syncFromCloud: () => Promise<void>;
    syncToCloud: () => Promise<void>;
    
    getSubjectById: (id: string) => Subject | undefined;
    getChaptersBySubject: (subjectId: string) => Chapter[];
    getKnowledgePointsByChapter: (chapterId: string) => KnowledgePoint[];
    getKnowledgePointsBySubject: (subjectId: string) => KnowledgePoint[];
    getPlansBySubject: (subjectId: string) => Plan[];
    getLogsBySubject: (subjectId: string) => StudyLog[];
    getTodayLogs: () => StudyLog[];
    getWeeklyStudyHours: () => number;
    getStudyDays: () => number;
    getStreak: () => number;
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const isSupabaseEnabled = () => {
    return import.meta.env.VITE_SUPABASE_URL && 
           import.meta.env.VITE_SUPABASE_ANON_KEY && 
           import.meta.env.VITE_SUPABASE_URL.startsWith('http');
};

export const useAppStore = create<AppStore>((set, get) => {
    const initialState = loadState();
    
    const persist = () => {
        const state = get();
        saveState({
            subjects: state.subjects,
            chapters: state.chapters,
            knowledgePoints: state.knowledgePoints,
            plans: state.plans,
            logs: state.logs,
            settings: state.settings
        });
    };

    const mapSupabaseSubject = (item: any): Subject => ({
        id: item.id,
        name: item.name,
        color: item.color || '#0284c7',
        icon: '',
        description: item.description || ''
    });

    const mapSupabaseChapter = (item: any): Chapter => ({
        id: item.id,
        subjectId: item.subject_id,
        title: item.title,
        description: item.description || '',
        order: item.order_num || 1,
        expanded: item.expanded !== undefined ? item.expanded : true
    });

    const mapSupabaseKnowledgePoint = (item: any): KnowledgePoint => ({
        id: item.id,
        chapterId: item.chapter_id,
        subjectId: item.subject_id,
        title: item.title,
        content: item.content || '',
        notes: item.notes || '',
        images: item.images || [],
        status: item.status || 'not_started',
        order: item.order_num || 1
    });

    const mapSupabasePlan = (item: any): Plan => ({
        id: item.id,
        subjectId: item.subject_id,
        title: item.title,
        description: item.description || '',
        startDate: item.start_date,
        endDate: item.end_date,
        progress: item.progress || 0,
        completed: item.completed || false
    });

    const mapSupabaseStudyLog = (item: any): StudyLog => ({
        id: item.id,
        subjectId: item.subject_id,
        date: item.date,
        duration: item.duration || 0,
        content: item.content || '',
        images: item.images || [],
        type: item.type || 'manual'
    });

    return {
        ...initialState,
        syncStatus: 'idle',
        
        addSubject: async (subject) => {
            const newSubject: Subject = { ...subject, id: generateId() };
            
            set((state) => ({ subjects: [...state.subjects, newSubject] }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('subjects').insert({
                    id: newSubject.id,
                    name: newSubject.name,
                    description: newSubject.description,
                    color: newSubject.color,
                    user_id: 'local-user'
                });
            }
        },
        
        updateSubject: async (id, subject) => {
            set((state) => ({
                subjects: state.subjects.map((s) =>
                    s.id === id ? { ...s, ...subject } : s
                )
            }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('subjects').update({
                    name: subject.name,
                    description: subject.description,
                    color: subject.color
                }).eq('id', id).eq('user_id', 'local-user');
            }
        },
        
        deleteSubject: async (id) => {
            set((state) => ({
                subjects: state.subjects.filter((s) => s.id !== id),
                chapters: state.chapters.filter((c) => c.subjectId !== id),
                knowledgePoints: state.knowledgePoints.filter((k) => k.subjectId !== id),
                plans: state.plans.filter((p) => p.subjectId !== id),
                logs: state.logs.filter((l) => l.subjectId !== id)
            }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('subjects').delete().eq('id', id).eq('user_id', 'local-user');
            }
        },
        
        addChapter: async (chapter) => {
            const newChapter: Chapter = { ...chapter, id: generateId() };
            
            set((state) => ({ chapters: [...state.chapters, newChapter] }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('chapters').insert({
                    id: newChapter.id,
                    subject_id: newChapter.subjectId,
                    title: newChapter.title,
                    description: newChapter.description,
                    order_num: newChapter.order,
                    expanded: newChapter.expanded,
                    user_id: 'local-user'
                });
            }
        },
        
        updateChapter: async (id, chapter) => {
            set((state) => ({
                chapters: state.chapters.map((c) =>
                    c.id === id ? { ...c, ...chapter } : c
                )
            }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('chapters').update({
                    title: chapter.title,
                    description: chapter.description,
                    order_num: chapter.order,
                    expanded: chapter.expanded
                }).eq('id', id).eq('user_id', 'local-user');
            }
        },
        
        deleteChapter: async (id) => {
            set((state) => ({
                chapters: state.chapters.filter((c) => c.id !== id),
                knowledgePoints: state.knowledgePoints.filter((k) => k.chapterId !== id)
            }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('chapters').delete().eq('id', id).eq('user_id', 'local-user');
            }
        },
        
        toggleChapter: async (id) => {
            set((state) => ({
                chapters: state.chapters.map((c) =>
                    c.id === id ? { ...c, expanded: !c.expanded } : c
                )
            }));
            persist();
            
            if (isSupabaseEnabled()) {
                const chapter = get().chapters.find((c) => c.id === id);
                if (chapter) {
                    await supabase.from('chapters').update({
                        expanded: !chapter.expanded
                    }).eq('id', id).eq('user_id', 'local-user');
                }
            }
        },
        
        addKnowledgePoint: async (kp) => {
            const newKP: KnowledgePoint = { ...kp, id: generateId(), images: kp.images || [] };
            
            set((state) => ({ knowledgePoints: [...state.knowledgePoints, newKP] }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('knowledge_points').insert({
                    id: newKP.id,
                    chapter_id: newKP.chapterId,
                    subject_id: newKP.subjectId,
                    title: newKP.title,
                    content: newKP.content,
                    notes: newKP.notes,
                    images: newKP.images,
                    status: newKP.status,
                    order_num: newKP.order,
                    user_id: 'local-user'
                });
            }
        },
        
        updateKnowledgePoint: async (id, kp) => {
            set((state) => ({
                knowledgePoints: state.knowledgePoints.map((k) =>
                    k.id === id ? { ...k, ...kp } : k
                )
            }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('knowledge_points').update({
                    title: kp.title,
                    content: kp.content,
                    notes: kp.notes,
                    images: kp.images,
                    status: kp.status,
                    order_num: kp.order
                }).eq('id', id).eq('user_id', 'local-user');
            }
        },
        
        deleteKnowledgePoint: async (id) => {
            set((state) => ({ knowledgePoints: state.knowledgePoints.filter((k) => k.id !== id) }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('knowledge_points').delete().eq('id', id).eq('user_id', 'local-user');
            }
        },
        
        addPlan: async (plan) => {
            const newPlan: Plan = { ...plan, id: generateId() };
            
            set((state) => ({ plans: [...state.plans, newPlan] }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('plans').insert({
                    id: newPlan.id,
                    subject_id: newPlan.subjectId,
                    title: newPlan.title,
                    description: newPlan.description,
                    start_date: newPlan.startDate,
                    end_date: newPlan.endDate,
                    progress: newPlan.progress,
                    completed: newPlan.completed,
                    user_id: 'local-user'
                });
            }
        },
        
        updatePlan: async (id, plan) => {
            set((state) => ({
                plans: state.plans.map((p) =>
                    p.id === id ? { ...p, ...plan } : p
                )
            }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('plans').update({
                    title: plan.title,
                    description: plan.description,
                    start_date: plan.startDate,
                    end_date: plan.endDate,
                    progress: plan.progress,
                    completed: plan.completed
                }).eq('id', id).eq('user_id', 'local-user');
            }
        },
        
        deletePlan: async (id) => {
            set((state) => ({ plans: state.plans.filter((p) => p.id !== id) }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('plans').delete().eq('id', id).eq('user_id', 'local-user');
            }
        },
        
        addLog: async (log) => {
            const newLog: StudyLog = { ...log, id: generateId(), images: log.images || [] };
            
            set((state) => ({ logs: [...state.logs, newLog] }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('study_logs').insert({
                    id: newLog.id,
                    subject_id: newLog.subjectId,
                    date: newLog.date,
                    duration: newLog.duration,
                    content: newLog.content,
                    images: newLog.images,
                    type: newLog.type,
                    user_id: 'local-user'
                });
            }
        },
        
        updateLog: async (id, log) => {
            set((state) => ({
                logs: state.logs.map((l) =>
                    l.id === id ? { ...l, ...log } : l
                )
            }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('study_logs').update({
                    content: log.content,
                    images: log.images,
                    duration: log.duration
                }).eq('id', id).eq('user_id', 'local-user');
            }
        },
        
        deleteLog: async (id) => {
            set((state) => ({ logs: state.logs.filter((l) => l.id !== id) }));
            persist();
            
            if (isSupabaseEnabled()) {
                await supabase.from('study_logs').delete().eq('id', id).eq('user_id', 'local-user');
            }
        },
        
        updateSettings: async (settings) => {
            set((state) => ({ settings: { ...state.settings, ...settings } }));
            persist();
        },
        
        syncFromCloud: async () => {
            if (!isSupabaseEnabled()) return;
            
            set({ syncStatus: 'syncing' });
            
            try {
                const [subjectsRes, chaptersRes, kpRes, plansRes, logsRes] = await Promise.all([
                    supabase.from('subjects').select('*').eq('user_id', 'local-user'),
                    supabase.from('chapters').select('*').eq('user_id', 'local-user'),
                    supabase.from('knowledge_points').select('*').eq('user_id', 'local-user'),
                    supabase.from('plans').select('*').eq('user_id', 'local-user'),
                    supabase.from('study_logs').select('*').eq('user_id', 'local-user')
                ]);
                
                const subjects = (subjectsRes.data || []).map(mapSupabaseSubject);
                const chapters = (chaptersRes.data || []).map(mapSupabaseChapter);
                const knowledgePoints = (kpRes.data || []).map(mapSupabaseKnowledgePoint);
                const plans = (plansRes.data || []).map(mapSupabasePlan);
                const logs = (logsRes.data || []).map(mapSupabaseStudyLog);
                
                set({ subjects, chapters, knowledgePoints, plans, logs });
                persist();
            } catch (error) {
                console.error('Sync from cloud failed:', error);
            }
            
            set({ syncStatus: 'synced' });
            setTimeout(() => set({ syncStatus: 'idle' }), 3000);
        },
        
        syncToCloud: async () => {
            if (!isSupabaseEnabled()) return;
            
            set({ syncStatus: 'syncing' });
            
            try {
                const state = get();
                
                for (const subject of state.subjects) {
                    const { data: existing } = await supabase.from('subjects').select('id').eq('id', subject.id).eq('user_id', 'local-user');
                    if (!existing || existing.length === 0) {
                        await supabase.from('subjects').insert({
                            id: subject.id,
                            name: subject.name,
                            description: subject.description,
                            color: subject.color,
                            user_id: 'local-user'
                        });
                    }
                }
                
                for (const chapter of state.chapters) {
                    const { data: existing } = await supabase.from('chapters').select('id').eq('id', chapter.id).eq('user_id', 'local-user');
                    if (!existing || existing.length === 0) {
                        await supabase.from('chapters').insert({
                            id: chapter.id,
                            subject_id: chapter.subjectId,
                            title: chapter.title,
                            description: chapter.description,
                            order_num: chapter.order,
                            expanded: chapter.expanded,
                            user_id: 'local-user'
                        });
                    }
                }
                
                for (const kp of state.knowledgePoints) {
                    const { data: existing } = await supabase.from('knowledge_points').select('id').eq('id', kp.id).eq('user_id', 'local-user');
                    if (!existing || existing.length === 0) {
                        await supabase.from('knowledge_points').insert({
                            id: kp.id,
                            chapter_id: kp.chapterId,
                            subject_id: kp.subjectId,
                            title: kp.title,
                            content: kp.content,
                            notes: kp.notes,
                            images: kp.images,
                            status: kp.status,
                            order_num: kp.order,
                            user_id: 'local-user'
                        });
                    }
                }
                
                for (const plan of state.plans) {
                    const { data: existing } = await supabase.from('plans').select('id').eq('id', plan.id).eq('user_id', 'local-user');
                    if (!existing || existing.length === 0) {
                        await supabase.from('plans').insert({
                            id: plan.id,
                            subject_id: plan.subjectId,
                            title: plan.title,
                            description: plan.description,
                            start_date: plan.startDate,
                            end_date: plan.endDate,
                            progress: plan.progress,
                            completed: plan.completed,
                            user_id: 'local-user'
                        });
                    }
                }
                
                for (const log of state.logs) {
                    const { data: existing } = await supabase.from('study_logs').select('id').eq('id', log.id).eq('user_id', 'local-user');
                    if (!existing || existing.length === 0) {
                        await supabase.from('study_logs').insert({
                            id: log.id,
                            subject_id: log.subjectId,
                            date: log.date,
                            duration: log.duration,
                            content: log.content,
                            images: log.images,
                            type: log.type,
                            user_id: 'local-user'
                        });
                    }
                }
            } catch (error) {
                console.error('Sync to cloud failed:', error);
            }
            
            set({ syncStatus: 'synced' });
            setTimeout(() => set({ syncStatus: 'idle' }), 3000);
        },
        
        getSubjectById: (id) => {
            return get().subjects.find((s) => s.id === id);
        },
        
        getChaptersBySubject: (subjectId) => {
            return get().chapters
                .filter((c) => c.subjectId === subjectId)
                .sort((a, b) => a.order - b.order);
        },
        
        getKnowledgePointsByChapter: (chapterId) => {
            return get().knowledgePoints
                .filter((k) => k.chapterId === chapterId)
                .sort((a, b) => a.order - b.order);
        },
        
        getKnowledgePointsBySubject: (subjectId) => {
            return get().knowledgePoints.filter((k) => k.subjectId === subjectId);
        },
        
        getPlansBySubject: (subjectId) => {
            return get().plans.filter((p) => p.subjectId === subjectId);
        },
        
        getLogsBySubject: (subjectId) => {
            return get().logs.filter((l) => l.subjectId === subjectId);
        },
        
        getTodayLogs: () => {
            const today = new Date().toISOString().split('T')[0];
            return get().logs.filter((l) => l.date === today);
        },
        
        getWeeklyStudyHours: () => {
            const now = new Date();
            const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            return get().logs
                .filter((l) => new Date(l.date) >= oneWeekAgo)
                .reduce((total, log) => total + log.duration, 0) / 60;
        },
        
        getStudyDays: () => {
            const uniqueDays = new Set(get().logs.map((l) => l.date));
            return uniqueDays.size;
        },
        
        getStreak: () => {
            const logs = get().logs;
            if (logs.length === 0) return 0;
            
            const uniqueDays = [...new Set(logs.map((l) => l.date))].sort().reverse();
            const today = new Date().toISOString().split('T')[0];
            const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
            
            if (uniqueDays[0] !== today && uniqueDays[0] !== yesterday) {
                return 0;
            }
            
            let streak = 0;
            let currentDate = uniqueDays[0] === today ? new Date() : new Date(Date.now() - 24 * 60 * 60 * 1000);
            
            for (const day of uniqueDays) {
                const logDate = new Date(day);
                const diffDays = Math.floor((currentDate.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24));
                
                if (diffDays === 0) {
                    streak++;
                    currentDate = new Date(currentDate.getTime() - 24 * 60 * 60 * 1000);
                } else if (diffDays === 1) {
                    streak++;
                    currentDate = logDate;
                } else {
                    break;
                }
            }
            
            return streak;
        }
    };
});