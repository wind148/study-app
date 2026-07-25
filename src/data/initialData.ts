import type { Subject, Chapter, KnowledgePoint, Plan, StudyLog, UserSettings } from './types';

export const initialSubjects: Subject[] = [
    {
        id: '408',
        name: '408统考',
        color: '#00d4ff',
        icon: 'Cpu',
        description: '数据结构、计算机组成原理、操作系统、计算机网络'
    },
    {
        id: 'politics',
        name: '政治',
        color: '#ef4444',
        icon: 'BookOpen',
        description: '马克思主义基本原理、毛泽东思想、中国近现代史纲要、思想道德修养'
    },
    {
        id: 'english',
        name: '英语一',
        color: '#22c55e',
        icon: 'Languages',
        description: '阅读理解、完形填空、翻译、写作'
    },
    {
        id: 'math',
        name: '数学一',
        color: '#f59e0b',
        icon: 'Calculator',
        description: '高等数学、线性代数、概率论与数理统计'
    }
];

export const initialPlans: Plan[] = [
    {
        id: 'plan-1',
        subjectId: '408',
        title: '数据结构基础',
        description: '复习栈、队列、链表、树、图等基本数据结构',
        startDate: '2024-01-01',
        endDate: '2024-02-15',
        progress: 60,
        completed: false
    },
    {
        id: 'plan-2',
        subjectId: 'math',
        title: '高等数学强化',
        description: '重点复习极限、微分、积分等核心内容',
        startDate: '2024-01-01',
        endDate: '2024-03-01',
        progress: 40,
        completed: false
    },
    {
        id: 'plan-3',
        subjectId: 'english',
        title: '词汇积累',
        description: '每天背诵50个考研英语词汇',
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        progress: 25,
        completed: false
    },
    {
        id: 'plan-4',
        subjectId: 'politics',
        title: '马原基础',
        description: '学习马克思主义基本原理概论',
        startDate: '2024-03-01',
        endDate: '2024-05-01',
        progress: 0,
        completed: false
    }
];

export const initialLogs: StudyLog[] = [
    {
        id: 'log-1',
        subjectId: '408',
        date: new Date().toISOString().split('T')[0],
        duration: 120,
        content: '复习二叉树遍历算法',
        images: [],
        type: 'timer'
    },
    {
        id: 'log-2',
        subjectId: 'math',
        date: new Date().toISOString().split('T')[0],
        duration: 90,
        content: '做极限练习题',
        images: [],
        type: 'manual'
    },
    {
        id: 'log-3',
        subjectId: 'english',
        date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
        duration: 60,
        content: '背诵50个单词',
        images: [],
        type: 'timer'
    }
];

export const initialChapters: Chapter[] = [
    {
        id: 'ch-408-1',
        subjectId: '408',
        title: '数据结构',
        description: '线性表、栈、队列、树、图等数据结构',
        order: 1,
        expanded: true
    },
    {
        id: 'ch-408-2',
        subjectId: '408',
        title: '计算机组成原理',
        description: 'CPU、内存、存储、I/O等硬件原理',
        order: 2
    },
    {
        id: 'ch-408-3',
        subjectId: '408',
        title: '操作系统',
        description: '进程管理、内存管理、文件系统等',
        order: 3
    },
    {
        id: 'ch-408-4',
        subjectId: '408',
        title: '计算机网络',
        description: 'TCP/IP协议、HTTP、网络安全等',
        order: 4
    },
    {
        id: 'ch-politics-1',
        subjectId: 'politics',
        title: '马克思主义基本原理',
        description: '唯物论、辩证法、认识论、历史观',
        order: 1,
        expanded: true
    },
    {
        id: 'ch-politics-2',
        subjectId: 'politics',
        title: '毛泽东思想',
        description: '新民主主义革命、社会主义改造',
        order: 2
    },
    {
        id: 'ch-politics-3',
        subjectId: 'politics',
        title: '中国近现代史纲要',
        description: '近代史重大事件、党史',
        order: 3
    },
    {
        id: 'ch-english-1',
        subjectId: 'english',
        title: '阅读理解',
        description: '主旨题、细节题、推断题等',
        order: 1,
        expanded: true
    },
    {
        id: 'ch-english-2',
        subjectId: 'english',
        title: '完形填空',
        description: '词汇辨析、语法填空',
        order: 2
    },
    {
        id: 'ch-english-3',
        subjectId: 'english',
        title: '翻译',
        description: '英译汉技巧',
        order: 3
    },
    {
        id: 'ch-english-4',
        subjectId: 'english',
        title: '写作',
        description: '应用文、短文写作',
        order: 4
    },
    {
        id: 'ch-math-1',
        subjectId: 'math',
        title: '高等数学',
        description: '极限、微分、积分、级数等',
        order: 1,
        expanded: true
    },
    {
        id: 'ch-math-2',
        subjectId: 'math',
        title: '线性代数',
        description: '行列式、矩阵、向量、特征值',
        order: 2
    },
    {
        id: 'ch-math-3',
        subjectId: 'math',
        title: '概率论与数理统计',
        description: '概率分布、统计推断',
        order: 3
    }
];

export const initialKnowledgePoints: KnowledgePoint[] = [
    {
        id: 'kp-408-1-1',
        chapterId: 'ch-408-1',
        subjectId: '408',
        title: '线性表',
        content: '',
        notes: '',
        images: [],
        status: 'not_started',
        order: 1
    },
    {
        id: 'kp-408-1-2',
        chapterId: 'ch-408-1',
        subjectId: '408',
        title: '栈和队列',
        content: '',
        notes: '',
        images: [],
        status: 'learning',
        order: 2
    },
    {
        id: 'kp-408-1-3',
        chapterId: 'ch-408-1',
        subjectId: '408',
        title: '树与二叉树',
        content: '',
        notes: '',
        images: [],
        status: 'not_started',
        order: 3
    },
    {
        id: 'kp-408-1-4',
        chapterId: 'ch-408-1',
        subjectId: '408',
        title: '图',
        content: '',
        notes: '',
        images: [],
        status: 'not_started',
        order: 4
    },
    {
        id: 'kp-politics-1-1',
        chapterId: 'ch-politics-1',
        subjectId: 'politics',
        title: '唯物论',
        content: '',
        notes: '',
        images: [],
        status: 'not_started',
        order: 1
    },
    {
        id: 'kp-politics-1-2',
        chapterId: 'ch-politics-1',
        subjectId: 'politics',
        title: '辩证法',
        content: '',
        notes: '',
        images: [],
        status: 'not_started',
        order: 2
    },
    {
        id: 'kp-english-1-1',
        chapterId: 'ch-english-1',
        subjectId: 'english',
        title: '主旨大意题',
        content: '',
        notes: '',
        images: [],
        status: 'learning',
        order: 1
    },
    {
        id: 'kp-english-1-2',
        chapterId: 'ch-english-1',
        subjectId: 'english',
        title: '细节理解题',
        content: '',
        notes: '',
        images: [],
        status: 'not_started',
        order: 2
    },
    {
        id: 'kp-math-1-1',
        chapterId: 'ch-math-1',
        subjectId: 'math',
        title: '极限',
        content: '',
        notes: '',
        images: [],
        status: 'mastered',
        order: 1
    },
    {
        id: 'kp-math-1-2',
        chapterId: 'ch-math-1',
        subjectId: 'math',
        title: '导数与微分',
        content: '',
        notes: '',
        images: [],
        status: 'reviewing',
        order: 2
    },
    {
        id: 'kp-math-1-3',
        chapterId: 'ch-math-1',
        subjectId: 'math',
        title: '积分',
        content: '',
        notes: '',
        images: [],
        status: 'not_started',
        order: 3
    }
];

export const initialSettings: UserSettings = {
    examDate: '2025-12-20',
    theme: 'dark'
};
