export interface Subject {
    id: string;
    name: string;
    color: string;
    icon: string;
    description: string;
}

export interface Chapter {
    id: string;
    subjectId: string;
    title: string;
    description: string;
    order: number;
    expanded?: boolean;
}

export interface KnowledgePoint {
    id: string;
    chapterId: string;
    subjectId: string;
    title: string;
    content: string;
    notes: string;
    images: string[];
    status: 'not_started' | 'learning' | 'reviewing' | 'mastered';
    order: number;
}

export interface Plan {
    id: string;
    subjectId: string;
    title: string;
    description: string;
    startDate: string;
    endDate: string;
    progress: number;
    completed: boolean;
}

export interface StudyLog {
    id: string;
    subjectId: string;
    date: string;
    duration: number;
    content: string;
    images: string[];
    type: 'timer' | 'manual';
}

export interface UserSettings {
    examDate: string;
    theme: 'dark' | 'light';
}

export interface AppState {
    subjects: Subject[];
    chapters: Chapter[];
    knowledgePoints: KnowledgePoint[];
    plans: Plan[];
    logs: StudyLog[];
    settings: UserSettings;
}
