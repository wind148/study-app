import { useState } from 'react';
import { Plus, FolderTree } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { ChapterNode } from '@/components/framework/ChapterNode';
import { ChapterForm } from '@/components/framework/ChapterForm';
import { KnowledgePointForm } from '@/components/framework/KnowledgePointForm';
import { useAppStore } from '@/store/useAppStore';
import type { Chapter, KnowledgePoint } from '@/data/types';

export const FrameworkPage = () => {
    const { subjects, getChaptersBySubject, getKnowledgePointsByChapter, addChapter, deleteChapter, toggleChapter, addKnowledgePoint, deleteKnowledgePoint, updateKnowledgePoint } = useAppStore();
    
    const [selectedSubject, setSelectedSubject] = useState(subjects[0]?.id || '');
    const [showChapterForm, setShowChapterForm] = useState(false);
    const [editingChapter, setEditingChapter] = useState<Chapter | null>(null);
    const [showKPForm, setShowKPForm] = useState(false);
    const [editingKP, setEditingKP] = useState<KnowledgePoint | null>(null);
    const [currentChapterId, setCurrentChapterId] = useState<string>('');
    
    const subject = subjects.find((s) => s.id === selectedSubject);
    const chapters = getChaptersBySubject(selectedSubject);
    
    const handleAddChapter = () => {
        setEditingChapter(null);
        setShowChapterForm(true);
    };
    
    const handleEditChapter = (chapter: Chapter) => {
        setEditingChapter(chapter);
        setShowChapterForm(true);
    };
    
    const handleDeleteChapter = (chapterId: string) => {
        if (confirm('确定要删除这个章节吗？所有相关的知识点也会被删除。')) {
            deleteChapter(chapterId);
        }
    };
    
    const handleAddKP = (chapterId: string) => {
        setCurrentChapterId(chapterId);
        setEditingKP(null);
        setShowKPForm(true);
    };
    
    const handleEditKP = (kp: KnowledgePoint) => {
        setCurrentChapterId(kp.chapterId);
        setEditingKP(kp);
        setShowKPForm(true);
    };
    
    const handleDeleteKP = (kpId: string) => {
        if (confirm('确定要删除这个知识点吗？')) {
            deleteKnowledgePoint(kpId);
        }
    };
    
    const handleToggleChapter = (chapterId: string) => {
        toggleChapter(chapterId);
    };
    
    const allKPs = subjects.flatMap((s) => getKnowledgePointsByChapter('')).filter(() => true);
    const masteredCount = allKPs.filter((k) => k.status === 'mastered').length;
    const learningCount = allKPs.filter((k) => k.status === 'learning').length;
    const reviewingCount = allKPs.filter((k) => k.status === 'reviewing').length;
    const totalCount = allKPs.length;
    const progress = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;
    
    return (
        <div className="min-h-screen">
            <Header title="知识框架" />
            
            <main className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-1 space-y-4">
                        <div className="card">
                            <div className="flex items-center gap-3 mb-4">
                                <FolderTree className="w-5 h-5 text-accent" />
                                <h3 className="font-semibold text-gray-800">选择科目</h3>
                            </div>
                            <div className="space-y-2">
                                {subjects.map((s) => (
                                    <button
                                        key={s.id}
                                        onClick={() => setSelectedSubject(s.id)}
                                        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                                            selectedSubject === s.id
                                                ? 'bg-sky-100 border-l-2'
                                                : 'bg-white hover:bg-sky-50 border-l-0'
                                        }`}
                                        style={{ borderLeftColor: selectedSubject === s.id ? s.color : 'transparent' }}
                                    >
                                        <span
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: s.color }}
                                        />
                                        <span className="text-left text-gray-800">{s.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                        
                        <div className="card">
                            <h3 className="font-semibold text-gray-800 mb-4">学习进度</h3>
                            <div className="text-center mb-4">
                                <div className="text-4xl font-bold text-gradient">{progress}%</div>
                                <p className="text-sm text-gray-500">整体掌握度</p>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">已掌握</span>
                                    <span className="text-sm text-green-400">{masteredCount}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">学习中</span>
                                    <span className="text-sm text-warning">{learningCount}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">复习中</span>
                                    <span className="text-sm text-blue-400">{reviewingCount}</span>
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-sky-100">
                                    <span className="text-sm text-gray-500">总计</span>
                                    <span className="text-sm text-gray-800">{totalCount}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="lg:col-span-3">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {subject?.name} 知识框架
                                </h3>
                                <span className="text-sm text-gray-500">
                                    ({chapters.length}个章节)
                                </span>
                            </div>
                            <button
                                onClick={handleAddChapter}
                                className="btn btn-primary flex items-center gap-2"
                            >
                                <Plus className="w-4 h-4" />
                                添加章节
                            </button>
                        </div>
                        
                        {chapters.length > 0 ? (
                            <div className="space-y-3">
                                {chapters.map((chapter) => {
                                    const kps = getKnowledgePointsByChapter(chapter.id);
                                    return (
                                        <ChapterNode
                                            key={chapter.id}
                                            chapter={chapter}
                                            knowledgePoints={kps}
                                            subjectColor={subject?.color || '#00d4ff'}
                                            onToggle={() => handleToggleChapter(chapter.id)}
                                            onAddKP={() => handleAddKP(chapter.id)}
                                            onEditChapter={() => handleEditChapter(chapter)}
                                            onDeleteChapter={() => handleDeleteChapter(chapter.id)}
                                            onEditKP={handleEditKP}
                                            onDeleteKP={handleDeleteKP}
                                            onUpdateKP={updateKnowledgePoint}
                                        />
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="card text-center py-12">
                                <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Plus className="w-10 h-10 text-accent" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">暂无章节</h3>
                                <p className="text-gray-500 mb-6">开始构建你的知识框架吧！</p>
                                <button
                                    onClick={handleAddChapter}
                                    className="btn btn-primary"
                                >
                                    添加章节
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                
                {showChapterForm && (
                    <ChapterForm
                        onClose={() => {
                            setShowChapterForm(false);
                            setEditingChapter(null);
                        }}
                        subjectId={selectedSubject}
                        chapter={editingChapter}
                    />
                )}
                
                {showKPForm && (
                    <KnowledgePointForm
                        onClose={() => {
                            setShowKPForm(false);
                            setEditingKP(null);
                        }}
                        chapterId={currentChapterId}
                        subjectId={selectedSubject}
                        knowledgePoint={editingKP}
                    />
                )}
            </main>
        </div>
    );
};
