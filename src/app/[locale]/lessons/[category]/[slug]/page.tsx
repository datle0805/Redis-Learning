"use client";

import { useEffect, useState } from 'react';
import { Link } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import { getLessonBySlug, getLessonsByCategory, roadmapData } from '@/data/lessons';
import { lessonContents } from '@/data/lessonContentData';
import Prism from 'prismjs';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';

export default function LessonDetailPage({ params }: { params: Promise<{ category: string, slug: string }> }) {
    const t = useTranslations('LessonDetail');
    const locale = useLocale();
    const [resolvedParams, setResolvedParams] = useState<{ category: string, slug: string } | null>(null);

    useEffect(() => {
        params.then(setResolvedParams);
    }, [params]);

    useEffect(() => {
        // Highlight code blocks
        Prism.highlightAll();
    }, [resolvedParams]);

    if (!resolvedParams) return <div className="min-h-screen py-24 text-center">{t('Loading')}</div>;

    const { category: categoryStr, slug } = resolvedParams;
    const lesson = getLessonBySlug(slug);
    const categoryLessons = getLessonsByCategory(categoryStr);
    const category = roadmapData.find(c => c.slug === categoryStr);

    if (!lesson || !category) {
        return <div className="min-h-screen py-24 text-center text-white">{t('NotFound')}</div>;
    }

    const currentIndex = categoryLessons.findIndex(l => l.id === lesson.id);
    const nextLesson = currentIndex < categoryLessons.length - 1 ? categoryLessons[currentIndex + 1] : null;
    const prevLesson = currentIndex > 0 ? categoryLessons[currentIndex - 1] : null;

    // Placeholder content based on the lesson slug for demo purposes
    const renderLessonContent = () => {
        const contentData = lessonContents[slug];

        if (!contentData) {
            return (
                <div className="py-12 text-center border-2 border-dashed border-white/10 rounded-2xl">
                    <p className="text-slate-400">{t('ContentUpdating')}</p>
                </div>
            );
        }

        const localeStr = locale as 'vi' | 'en';

        return (
            <div className="prose prose-invert prose-blue max-w-none">
                {contentData.introduction[localeStr] && (
                    <p className="text-slate-300 text-lg leading-relaxed mb-6">
                        {contentData.introduction[localeStr]}
                    </p>
                )}

                {contentData.keyConcepts && contentData.keyConcepts[localeStr] && contentData.keyConcepts[localeStr].length > 0 && (
                    <>
                        <h3 className="text-xl font-bold text-white mt-8 mb-4">{localeStr === 'vi' ? 'Khái niệm chính' : 'Key Concepts'}</h3>
                        <ul className="text-slate-300 list-disc pl-5 mb-6 space-y-2">
                            {contentData.keyConcepts[localeStr].map((concept: string, idx: number) => (
                                <li key={idx}>{concept}</li>
                            ))}
                        </ul>
                    </>
                )}

                {contentData.commands && contentData.commands.length > 0 && (
                    <>
                        {contentData.commands.map((cmd: any, index: number) => (
                            <div key={index} className="mb-8">
                                <h3 className="text-xl font-bold text-white mt-8 mb-4">
                                    {index + 1}. {cmd.command}
                                </h3>
                                <p className="text-slate-300 mb-4">{cmd.description[localeStr]}</p>
                                <div className="relative group">
                                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="bg-white/10 hover:bg-white/20 text-xs px-2 py-1 rounded border border-white/20 text-white">Copy</button>
                                    </div>
                                    <pre><code className="language-bash">{cmd.codeSnippet}</code></pre>
                                </div>
                            </div>
                        ))}
                    </>
                )}

                {contentData.proTips && contentData.proTips[localeStr] && contentData.proTips[localeStr].length > 0 && (
                    <div className="mt-8 p-6 bg-amber-500/10 border-l-4 border-amber-500 rounded-r-xl">
                        <h4 className="text-amber-500 font-bold mb-2 flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Pro Tip
                        </h4>
                        <ul className="text-amber-200/80 list-disc pl-5 space-y-1 text-sm">
                            {contentData.proTips[localeStr].map((tip: string, idx: number) => (
                                <li key={idx}>{tip}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {contentData.references && contentData.references.length > 0 && (
                    <div className="mt-12 pt-8 border-t border-white/10">
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                            {t('References')}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {contentData.references.map((ref: any, idx: number) => (
                                <a
                                    key={idx}
                                    href={ref.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-3 p-4 rounded-xl glass-card hover:border-primary/40 transition-all group no-underline"
                                >
                                    <div className="mt-0.5 shrink-0 text-slate-400 group-hover:text-primary transition-colors">
                                        {ref.type === 'docs' && (
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                        )}
                                        {ref.type === 'article' && (
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                                            </svg>
                                        )}
                                        {ref.type === 'video' && (
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        )}
                                    </div>
                                    <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors line-clamp-2">
                                        {ref.title}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="bg-[#0F172A] min-h-[calc(100vh-64px)] flex flex-col md:flex-row relative">

            {/* Sidebar Navigation */}
            <aside className="w-full md:w-80 shrink-0 border-r border-white/5 bg-[#0a0f1c]/50 hidden md:block overflow-y-auto no-scrollbar fixed h-[calc(100vh-64px)]">
                <div className="p-6">
                    <Link href={`/lessons/${category.slug}`} className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-white mb-8 transition-colors">
                        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        {t('BackTo')} {category.title}
                    </Link>

                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
                        {t('LessonList')}
                    </h3>

                    <nav className="space-y-1">
                        {categoryLessons.map((l, idx) => {
                            const isActive = l.id === lesson.id;
                            return (
                                <Link
                                    key={l.id}
                                    href={`/lessons/${category.slug}/${l.slug}`}
                                    className={`flex items-start gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive
                                        ? 'bg-primary/10 text-primary border border-primary/20'
                                        : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                                        }`}
                                >
                                    <span className={`shrink-0 w-5 h-5 flex items-center justify-center rounded-full text-[10px] ${isActive ? 'bg-primary/20 text-primary' : 'bg-white/5 text-slate-500'}`}>
                                        {idx + 1}
                                    </span>
                                    <span className="line-clamp-2">{l.title}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-grow w-full md:ml-80">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

                    {/* Breadcrumbs for Mobile */}
                    <div className="md:hidden flex items-center text-xs text-slate-400 mb-6 gap-2">
                        <Link href="/roadmap">{t('LearningRoadmap')}</Link>
                        <span>/</span>
                        <Link href={`/lessons/${category.slug}`}>{category.title}</Link>
                    </div>

                    {/* Lesson Header */}
                    <header className="mb-10 pb-10 border-b border-white/5">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border"
                                style={{ backgroundColor: `${category.color}15`, borderColor: `${category.color}40`, color: category.color }}>
                                {category.title}
                            </span>
                            <span className="text-slate-500 text-sm flex items-center gap-1">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {lesson.estimatedMinutes} {t('ReadTime')}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                            {lesson.title}
                        </h1>
                        <p className="text-xl text-slate-400">
                            {lesson.description}
                        </p>
                    </header>

                    {/* Lesson Content Body */}
                    <div className="mb-16">
                        {renderLessonContent()}
                    </div>

                    <div className="glass p-8 rounded-2xl mb-12 border border-primary/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] -mt-10 -mr-10"></div>
                        <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                            <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {t('PracticeNow')}
                        </h3>
                        <p className="text-slate-400 mb-6">{t('PracticeDesc')}</p>
                        <button className="px-6 py-3 rounded-xl bg-white text-slate-900 font-bold hover:bg-slate-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                            {t('OpenTerminal')}
                        </button>
                    </div>

                    {/* Bottom Navigation */}
                    <div className="flex flex-col sm:flex-row justify-between items-stretch gap-4 border-t border-white/5 pt-8">
                        {prevLesson ? (
                            <Link href={`/lessons/${category.slug}/${prevLesson.slug}`} className="flex-1 glass-card p-4 rounded-xl flex items-center group hover:border-primary/30 transition-all">
                                <svg className="w-6 h-6 text-slate-500 mr-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                <div>
                                    <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">{t('PreviousLesson')}</div>
                                    <div className="text-slate-300 font-medium group-hover:text-white transition-colors line-clamp-1">{prevLesson.title}</div>
                                </div>
                            </Link>
                        ) : <div className="flex-1"></div>}

                        {nextLesson ? (
                            <Link href={`/lessons/${category.slug}/${nextLesson.slug}`} className="flex-1 glass-card p-4 rounded-xl flex items-center justify-end text-right group hover:border-primary/30 transition-all">
                                <div>
                                    <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">{t('NextLesson')}</div>
                                    <div className="text-slate-300 font-medium group-hover:text-white transition-colors line-clamp-1">{nextLesson.title}</div>
                                </div>
                                <svg className="w-6 h-6 text-slate-500 ml-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        ) : <div className="flex-1"></div>}
                    </div>

                </div>
            </main>

        </div>
    );
}
