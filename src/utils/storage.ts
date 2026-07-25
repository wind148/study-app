import type { AppState } from '@/data/types';
import { initialSubjects, initialChapters, initialKnowledgePoints, initialPlans, initialLogs, initialSettings } from '@/data/initialData';

const STORAGE_KEY = 'kaoyan-study-app';

export const loadState = (): AppState => {
    try {
        const serialized = localStorage.getItem(STORAGE_KEY);
        if (serialized) {
            const parsed = JSON.parse(serialized);
            return {
                subjects: parsed.subjects || initialSubjects,
                chapters: parsed.chapters || initialChapters,
                knowledgePoints: parsed.knowledgePoints || initialKnowledgePoints,
                plans: parsed.plans || initialPlans,
                logs: parsed.logs || initialLogs,
                settings: parsed.settings || initialSettings
            };
        }
    } catch (e) {
        console.error('Failed to load state from localStorage:', e);
    }
    return {
        subjects: initialSubjects,
        chapters: initialChapters,
        knowledgePoints: initialKnowledgePoints,
        plans: initialPlans,
        logs: initialLogs,
        settings: initialSettings
    };
};

export const saveState = (state: AppState): void => {
    try {
        const serialized = JSON.stringify(state);
        localStorage.setItem(STORAGE_KEY, serialized);
    } catch (e) {
        console.error('Failed to save state to localStorage:', e);
    }
};
