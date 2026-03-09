import { Link } from '@/i18n/routing';
import { roadmapData } from '@/data/lessons';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

export default async function LessonCategoryPage({ params }: { params: Promise<{ category: string, locale: string }> }) {
    const resolvedParams = await params;
    const categoryStr = resolvedParams.category;

    // Fetch translations
    const t = await getTranslations({ locale: resolvedParams.locale, namespace: 'LessonCategory' });

    // If user goes to /lessons directly without category, redirect to /roadmap or show all
    if (!categoryStr) {
        return (
            <div className="min-h-screen py-12 text-center text-white">
                <h1>Overview trang bài học...</h1>
            </div>
        );
    }

    const category = roadmapData.find(c => c.slug === categoryStr);
    const categoryIndex = roadmapData.findIndex(c => c.slug === categoryStr);

    if (!category) {
        notFound();
    }

    return (
        <div className="min-h-screen py-12">
            {/* Background decorations */}
            <div className="fixed top-0 left-0 w-full h-[500px] blur-[100px] pointer-events-none -z-10 opacity-20" style={{ backgroundColor: category.color }}></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <div className="mb-12">
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 mb-6 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
                        <Link href="/" className="hover:text-white transition-colors">{t('Home')}</Link>
                        <span>/</span>
                        <Link href="/roadmap" className="hover:text-white transition-colors">{t('LearningRoadmap')}</Link>
                        <span>/</span>
                        <span className="text-white">{category.title}</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
                        Redis <span style={{ color: category.color }}>{category.title}</span>
                    </h1>
                    <p className="text-lg text-slate-400">
                        {t('Level')} {categoryIndex + 1} • {category.lessons.length} {t('Lessons')} • {t('TotalTime')}: {Math.round(category.lessons.reduce((acc, l) => acc + l.estimatedMinutes, 0) / 60 * 10) / 10} giờ
                    </p>
                </div>

                {/* Lesson List */}
                <div className="space-y-4">
                    {category.lessons.map((lesson, index) => (
                        <Link href={`/lessons/${category.slug}/${lesson.slug}`} key={lesson.id} className="block group">
                            <div className="glass-card p-6 rounded-2xl flex flex-col md:flex-row gap-6 md:items-center justify-between border-l-4 transition-all duration-300 hover:scale-[1.01]" style={{ borderLeftColor: category.color }}>

                                <div className="flex items-center gap-6">
                                    {/* Number Badge */}
                                    <div className="w-12 h-12 shrink-0 rounded-full flex items-center justify-center font-bold text-xl border-2" style={{ backgroundColor: `${category.color}15`, borderColor: `${category.color}40`, color: category.color }}>
                                        {index + 1}
                                    </div>

                                    {/* Content */}
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-200 group-hover:text-white transition-colors mb-2">
                                            {lesson.title}
                                        </h3>
                                        <p className="text-slate-400 text-sm line-clamp-2 md:line-clamp-1">
                                            {lesson.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Meta */}
                                <div className="flex items-center gap-4 shrink-0 md:pl-6 md:border-l border-white/10">
                                    <div className="flex flex-col items-end">
                                        <span className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">{t('Duration')}</span>
                                        <span className="text-sm font-medium text-slate-300">{lesson.estimatedMinutes} {t('Minutes')}</span>
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                                        <svg className="w-5 h-5 text-white transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>

                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </div>
    );
}
