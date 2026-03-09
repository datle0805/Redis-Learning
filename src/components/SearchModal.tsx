"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from '@/i18n/routing';
import { roadmapData } from '@/data/lessons';
import { useTranslations } from 'next-intl';

export default function SearchModal() {
    const t = useTranslations('Common');
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleOpen = () => {
            setIsOpen(true);
            setTimeout(() => inputRef.current?.focus(), 100);
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                handleOpen();
            }
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };

        window.addEventListener('open-search', handleOpen);
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('open-search', handleOpen);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const allLessons = roadmapData.flatMap(cat =>
        cat.lessons.map(lesson => ({
            ...lesson,
            categorySlug: cat.slug,
            categoryTitle: cat.title,
            categoryColor: cat.color
        }))
    );

    const filteredLessons = query.trim() === ''
        ? []
        : allLessons.filter(l =>
            l.title.toLowerCase().includes(query.toLowerCase()) ||
            l.description.toLowerCase().includes(query.toLowerCase())
        );

    const handleLessonSelect = (categorySlug: string, lessonSlug: string) => {
        setIsOpen(false);
        setQuery('');
        router.push(`/lessons/${categorySlug}/${lessonSlug}`);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 sm:pt-32 px-4 backdrop-blur-sm bg-black/40">
            <div
                className="fixed inset-0"
                onClick={() => setIsOpen(false)}
            ></div>
            <div className="relative w-full max-w-2xl bg-[#0f172a] rounded-2xl shadow-2xl border border-white/10 overflow-hidden transform transition-all animate-fade-in flex flex-col max-h-[70vh]">
                <div className="p-4 border-b border-white/5 flex items-center gap-3">
                    <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder={t('Search') + '...'}
                        className="flex-1 bg-transparent border-none outline-none text-white text-lg placeholder-slate-500"
                    />
                    <div className="flex items-center gap-2">
                        <kbd className="hidden sm:inline-flex items-center gap-1 bg-white/5 border border-white/10 rounded px-2 text-xs text-slate-400 font-mono">
                            ESC
                        </kbd>
                        <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-1">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="overflow-y-auto p-4 custom-scrollbar flex-grow">
                    {query.trim() === '' ? (
                        <div className="text-center py-12 text-slate-500">
                            Nhập từ khóa để tìm kiếm bài học (ví dụ: Strings, Caching, Pub/Sub)
                        </div>
                    ) : filteredLessons.length > 0 ? (
                        <div className="space-y-2">
                            {filteredLessons.map(lesson => (
                                <button
                                    key={lesson.id}
                                    onClick={() => handleLessonSelect(lesson.categorySlug, lesson.slug)}
                                    className="w-full text-left p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 flex flex-col sm:flex-row gap-4 sm:items-center justify-between group"
                                >
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ backgroundColor: `${lesson.categoryColor}15`, color: lesson.categoryColor }}>
                                                {lesson.categoryTitle}
                                            </span>
                                        </div>
                                        <h4 className="text-white font-medium group-hover:text-primary transition-colors">{lesson.title}</h4>
                                        <p className="text-xs text-slate-400 line-clamp-1 mt-1">{lesson.description}</p>
                                    </div>
                                    <svg className="w-5 h-5 text-slate-600 group-hover:text-white transform group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-slate-500">
                            Không tìm thấy bài học nào phù hợp với &quot;{query}&quot;
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
