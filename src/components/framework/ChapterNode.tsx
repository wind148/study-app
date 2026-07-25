import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, Edit2, Trash2 } from 'lucide-react';
import type { Chapter, KnowledgePoint } from '@/data/types';
import { KnowledgePointItem } from './KnowledgePointItem';

interface ChapterNodeProps {
    chapter: Chapter;
    knowledgePoints: KnowledgePoint[];
    subjectColor: string;
    onToggle: () => void;
    onAddKP: () => void;
    onEditChapter: () => void;
    onDeleteChapter: () => void;
    onEditKP: (kp: KnowledgePoint) => void;
    onDeleteKP: (id: string) => void;
    onUpdateKP: (id: string, kp: Partial<KnowledgePoint>) => void;
}

export const ChapterNode = ({
    chapter,
    knowledgePoints,
    subjectColor,
    onToggle,
    onAddKP,
    onEditChapter,
    onDeleteChapter,
    onEditKP,
    onDeleteKP,
    onUpdateKP
}: ChapterNodeProps) => {
    const [showActions, setShowActions] = useState(false);
    
    return (
        <div className="border border-sky-100 rounded-xl overflow-hidden bg-white shadow-sm">
            <div
                className="flex items-center gap-3 p-4 bg-sky-50 hover:bg-sky-100 transition-colors cursor-pointer"
                onClick={onToggle}
                onMouseEnter={() => setShowActions(true)}
                onMouseLeave={() => setShowActions(false)}
            >
                <button
                    className="w-6 h-6 flex items-center justify-center text-gray-500"
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggle();
                    }}
                >
                    {chapter.expanded ? (
                        <ChevronDown className="w-5 h-5" />
                    ) : (
                        <ChevronRight className="w-5 h-5" />
                    )}
                </button>
                
                <span
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: subjectColor }}
                />
                
                <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-800 truncate">{chapter.title}</h4>
                    <p className="text-sm text-gray-500 truncate">{chapter.description}</p>
                </div>
                
                <div className="flex items-center gap-1 opacity-0 hover:opacity-100 transition-opacity">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onAddKP();
                        }}
                        className="p-2 rounded-lg hover:bg-white text-accent"
                        title="添加知识点"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onEditChapter();
                        }}
                        className="p-2 rounded-lg hover:bg-white text-gray-500 hover:text-gray-700"
                        title="编辑章节"
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDeleteChapter();
                        }}
                        className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-500"
                        title="删除章节"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
            
            {chapter.expanded && (
                <div className="bg-white">
                    {knowledgePoints.length > 0 ? (
                        <div className="divide-y divide-sky-50">
                            {knowledgePoints.map((kp) => (
                                <KnowledgePointItem
                                    key={kp.id}
                                    knowledgePoint={kp}
                                    subjectColor={subjectColor}
                                    onEdit={() => onEditKP(kp)}
                                    onDelete={() => onDeleteKP(kp.id)}
                                    onUpdate={(updates) => onUpdateKP(kp.id, updates)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="p-4 text-center text-gray-400">
                            <p className="text-sm">暂无知识点，点击上方 + 添加</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
