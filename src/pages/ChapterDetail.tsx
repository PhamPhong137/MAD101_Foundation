import { useParams, Link } from 'react-router-dom';
import { chapterSummaries as chapters } from '../data/chapterCatalog';
import { chapterLoaders } from '../data/chapterLoaders';
import type { Chapter } from '../types';
import { LoadingContent } from '../components/AsyncContent';
import ContentRenderer from '../components/ContentRenderer';
import Quiz from '../components/Quiz';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, BookMarked } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';

// Declared outside render so loaded chapters and their component identities stay cached.
const chapterPages = Object.fromEntries(Object.entries(chapterLoaders).map(([id, load]) => [
    id,
    lazy(async () => {
        const chapter = await load();
        return { default: function LoadedChapter() { return <ChapterContent chapter={chapter} />; } };
    }),
]));

const ChapterDetail = () => {
    const { chapterId } = useParams<{ chapterId: string }>();
    const ChapterPage = chapterId && Object.hasOwn(chapterPages, chapterId) ? chapterPages[chapterId] : undefined;

    if (!ChapterPage) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Không tìm thấy chương này</p>
                    <Link to="/chapters" className="btn-primary">
                        Quay lại danh sách
                    </Link>
                </div>
            </div>
        );
    }

    return <Suspense fallback={<LoadingContent />}><ChapterPage /></Suspense>;
};

const ChapterContent = ({ chapter }: { chapter: Chapter }) => {
    const [expandedTopics, setExpandedTopics] = useState<string[]>([]);

    const currentIndex = chapters.findIndex((c) => c.id === chapter.id);
    const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : null;
    const nextChapter = currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null;

    const toggleTopic = (topicId: string) => {
        setExpandedTopics((prev) =>
            prev.includes(topicId)
                ? prev.filter((id) => id !== topicId)
                : [...prev, topicId]
        );
    };

    const expandAll = () => {
        setExpandedTopics(chapter.topics.map((t) => t.id));
    };

    const collapseAll = () => {
        setExpandedTopics([]);
    };

    return (
        <div className="min-h-screen py-6 sm:py-10 lg:py-12">
            <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
                    <Link to="/" className="hover:text-gray-900 dark:hover:text-white transition-colors">Trang chủ</Link>
                    <span>/</span>
                    <Link to="/chapters" className="hover:text-gray-900 dark:hover:text-white transition-colors">Các chương</Link>
                    <span>/</span>
                    <span className="text-gray-900 dark:text-white">Chương {chapter.number}</span>
                </div>

                {/* Chapter Header */}
                <div className="glass-card p-4 sm:p-8 mb-6 sm:mb-8">
                    <div className="flex items-start gap-3 sm:gap-6">
                        <div className={`w-12 h-12 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${chapter.color} flex items-center justify-center text-2xl sm:text-4xl shadow-lg flex-shrink-0`}>
                            {chapter.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                            <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">Chương {chapter.number}</span>
                            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-1 mb-2">{chapter.titleVi}</h1>
                            <p className="text-xl text-gray-600 dark:text-gray-400 mb-4" lang="en">({chapter.title})</p>
                            <p className="text-gray-500">{chapter.description}</p>
                        </div>
                    </div>
                </div>

                {/* Topics Navigation */}
                <div className="glass-card p-4 mb-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center space-x-2">
                            <BookMarked className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                            <span className="text-gray-900 dark:text-white font-medium">{chapter.topics.length} Chủ đề</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={expandAll}
                                className="px-3 py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-all"
                            >
                                Mở tất cả
                            </button>
                            <button
                                onClick={collapseAll}
                                className="px-3 py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-all"
                            >
                                Đóng tất cả
                            </button>
                        </div>
                    </div>
                </div>

                {/* Topics */}
                <div className="space-y-4">
                    {chapter.topics.map((topic, index) => (
                        <div
                            key={topic.id}
                            className="glass-card overflow-hidden animate-fade-in"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <button
                                onClick={() => toggleTopic(topic.id)}
                                aria-expanded={expandedTopics.includes(topic.id)}
                                aria-controls={`topic-${topic.id}`}
                                className="w-full flex items-center justify-between gap-3 p-4 sm:p-6 text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                            >
                                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                                    <span className="w-8 h-8 shrink-0 rounded-lg bg-primary-500/15 flex items-center justify-center text-sm font-mono text-primary-700 dark:text-primary-400">
                                        {index + 1}
                                    </span>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{topic.title}</h3>
                                </div>
                                {expandedTopics.includes(topic.id) ? (
                                    <ChevronUp className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                                )}
                            </button>

                            {expandedTopics.includes(topic.id) && (
                                <div id={`topic-${topic.id}`} className="px-3 sm:px-6 pb-4 sm:pb-6 border-t border-gray-200 dark:border-white/5 pt-4">
                                    <ContentRenderer content={topic.content} />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Quiz Section */}
                {chapter.quiz && chapter.quiz.length > 0 && (
                    <Quiz key={chapter.id} questions={chapter.quiz} chapterNumber={chapter.number} />
                )}

                {/* Navigation */}
                <div className="flex items-center justify-between mt-12 pt-8 border-t border-gray-200 dark:border-white/10">
                    {prevChapter ? (
                        <Link
                            to={`/chapter/${prevChapter.id}`}
                            className="flex items-center space-x-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <div>
                                <div className="text-xs text-gray-500">Chương trước</div>
                                <div className="font-medium">Chương {prevChapter.number}: {prevChapter.titleVi}</div>
                            </div>
                        </Link>
                    ) : (
                        <div />
                    )}

                    {nextChapter ? (
                        <Link
                            to={`/chapter/${nextChapter.id}`}
                            className="flex items-center space-x-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group text-right"
                        >
                            <div>
                                <div className="text-xs text-gray-500">Chương tiếp</div>
                                <div className="font-medium">Chương {nextChapter.number}: {nextChapter.titleVi}</div>
                            </div>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    ) : (
                        <div />
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChapterDetail;
