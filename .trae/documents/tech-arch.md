## 1. Architecture Design
```mermaid
flowchart LR
    subgraph Frontend
        A[React Components] --> B[Zustand Store]
        B --> C[LocalStorage]
    end
    
    style Frontend fill:#1e3a5f,color:#fff
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + TailwindCSS@3 + Vite
- State Management: Zustand
- Storage: LocalStorage (本地数据持久化)
- Icons: lucide-react
- Initialization Tool: vite-init

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Dashboard 首页，学习概览 |
| /plan | Study Plan 学习计划页面 |
| /log | Study Log 学习记录页面 |
| /subjects | Subject Management 科目管理页面 |
| /subject/:id | Subject Detail 特定科目详情页面 |

## 4. API Definitions
- 无后端API，数据使用LocalStorage存储

## 5. Server Architecture Diagram
- 无后端服务器，纯前端应用

## 6. Data Model

### 6.1 Data Model Definition
```mermaid
erDiagram
    SUBJECT ||--o{ PLAN : has
    SUBJECT ||--o{ STUDY_LOG : has
    
    SUBJECT {
        string id PK
        string name
        string color
        string icon
        string description
    }
    
    PLAN {
        string id PK
        string subjectId FK
        string title
        string description
        date startDate
        date endDate
        number progress
        boolean completed
    }
    
    STUDY_LOG {
        string id PK
        string subjectId FK
        date date
        number duration
        string content
        string type
    }
    
    USER_SETTINGS {
        string examDate
        string theme
    }
```

### 6.2 Data Structure
```typescript
interface Subject {
    id: string;
    name: string;
    color: string;
    icon: string;
    description: string;
}

interface Plan {
    id: string;
    subjectId: string;
    title: string;
    description: string;
    startDate: string;
    endDate: string;
    progress: number;
    completed: boolean;
}

interface StudyLog {
    id: string;
    subjectId: string;
    date: string;
    duration: number;
    content: string;
    type: 'timer' | 'manual';
}

interface UserSettings {
    examDate: string;
    theme: 'dark' | 'light';
}

interface AppState {
    subjects: Subject[];
    plans: Plan[];
    logs: StudyLog[];
    settings: UserSettings;
}
```

### 6.3 Initial Data
预设四个考研科目：
1. 408统考（数据结构、计算机组成原理、操作系统、计算机网络）
2. 政治
3. 英语一
4. 数学一

## 7. Project Structure
```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   ├── dashboard/
│   │   ├── Countdown.tsx
│   │   ├── ProgressRing.tsx
│   │   ├── StatsCard.tsx
│   │   └── QuickActions.tsx
│   ├── plan/
│   │   ├── PlanList.tsx
│   │   ├── PlanCard.tsx
│   │   └── PlanForm.tsx
│   ├── log/
│   │   ├── LogList.tsx
│   │   ├── Timer.tsx
│   │   └── LogForm.tsx
│   └── subject/
│       ├── SubjectCard.tsx
│       └── SubjectDetail.tsx
├── pages/
│   ├── Dashboard.tsx
│   ├── Plan.tsx
│   ├── Log.tsx
│   ├── Subjects.tsx
│   └── SubjectDetail.tsx
├── store/
│   └── useAppStore.ts
├── utils/
│   ├── storage.ts
│   └── helpers.ts
├── data/
│   └── initialData.ts
├── App.tsx
├── main.tsx
└── index.css
```