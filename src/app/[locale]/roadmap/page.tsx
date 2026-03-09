import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { roadmapData } from '@/data/lessons';
import Image from 'next/image';

export default function RoadmapPage() {
    const t = useTranslations('Roadmap');

    return (
        <div className="min-h-screen py-12">
            {/* Background decorations */}
            <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none -mt-40 -mr-40 z-0"></div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 mb-4 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
                        <Link href="/" className="hover:text-white transition-colors">{t('Home')}</Link>
                        <span>/</span>
                        <span className="text-white">{t('LearningRoadmap')}</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-6 glow-text-primary">
                        {t('Title')}
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        {t('Subtitle')}
                    </p>
                </div>

                {/* 2D Image Banner */}
                <div className="w-full h-48 md:h-80 rounded-3xl overflow-hidden mb-16 border border-white/10 relative glow-primary shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent z-10"></div>
                    <Image
                        src="/images/redis-roadmap.png"
                        alt="Redis Learning Roadmap 2D Visual"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Progress Tracker (Static for now) */}
                <div className="glass p-6 rounded-2xl mb-16 flex flex-col sm:flex-row items-center justify-between gap-6 border-l-4 border-l-primary/50">
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-1">{t('ProgressTitle')}</h3>
                        <p className="text-slate-400 text-sm">{t('ProgressEmpty')}</p>
                    </div>
                    <div className="flex-grow w-full sm:max-w-xs">
                        <div className="flex justify-between text-xs font-medium mb-2">
                            <span className="text-slate-400">0%</span>
                            <span className="text-slate-400">20 {t('LessonsUnit')}</span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-2.5">
                            <div className="bg-primary h-2.5 rounded-full" style={{ width: '0%' }}></div>
                        </div>
                    </div>
                </div>

                {/* Visual Roadmap Timeline */}
                <div className="relative">
                    {/* Vertical central line */}
                    <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-[#22C55E] via-[#F59E0B] to-[#EF4444] rounded-full opacity-30 transform md:-translate-x-1/2 z-0 hidden lg:block"></div>

                    <div className="space-y-24">
                        {roadmapData.map((category, catIndex) => (
                            <div key={catIndex} className="relative z-10">
                                {/* Category Header */}
                                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
                                    <div className="inline-flex items-center gap-3 glass px-5 py-2.5 rounded-xl border-l-4" style={{ borderLeftColor: category.color }}>
                                        <h2 className="text-2xl font-bold text-white">{category.title}</h2>
                                        <span className="px-2.5 py-1 rounded text-xs font-semibold" style={{ backgroundColor: `${category.color}20`, color: category.color }}>
                                            {t('Level')} {catIndex + 1}
                                        </span>
                                    </div>
                                    <div className="text-slate-400 text-sm font-medium">
                                        {category.lessons.length} {t('Lessons')} • {category.lessons.reduce((acc, l) => acc + l.estimatedMinutes, 0)} phút
                                    </div>
                                </div>

                                {/* Lessons Timeline */}
                                <div className="relative">
                                    {/* Category local line for mobile/tablet */}
                                    <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-800 rounded-full z-0 lg:hidden"></div>

                                    <div className="space-y-6 lg:space-y-0 relative">
                                        {category.lessons.map((lesson, lessonIndex) => {
                                            const isLeft = lessonIndex % 2 === 0;
                                            return (
                                                <div key={lesson.id} className={`relative flex items-center lg:justify-between w-full lg:mb-8 hover:z-20`}>

                                                    {/* Left Spacer for Right-aligned cards */}
                                                    <div className={`hidden lg:block w-[45%] ${!isLeft ? '' : 'invisible'}`}></div>

                                                    {/* Center Node */}
                                                    <div className="absolute left-6 lg:left-1/2 w-4 h-4 rounded-full border-4 border-[#0F172A] transform -translate-x-1/2 z-10 shadow-[0_0_10px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-150" style={{ backgroundColor: category.color, boxShadow: `0 0 15px ${category.color}80` }}></div>

                                                    {/* Lesson Card */}
                                                    <div className={`w-[calc(100%-4rem)] ml-16 lg:ml-0 lg:w-[45%] ${isLeft ? '' : 'lg:ml-auto'}`}>
                                                        <Link href={`/lessons/${category.slug}/${lesson.slug}`} className="block">
                                                            <div className="glass-card p-5 rounded-2xl hover:border-white/20 transition-all duration-300 relative overflow-hidden group">
                                                                <div className="absolute top-0 left-0 w-1 h-full scale-0 group-hover:scale-100 origin-top transition-transform duration-300" style={{ backgroundColor: category.color }}></div>

                                                                <div className="flex justify-between items-start mb-2">
                                                                    <h4 className="text-lg font-bold text-slate-200 group-hover:text-white transition-colors">{lesson.title}</h4>
                                                                    <span className="text-xs font-mono text-slate-500 bg-slate-800/50 px-2 py-1 rounded">{lesson.estimatedMinutes}m</span>
                                                                </div>
                                                                <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">
                                                                    {lesson.description}
                                                                </p>

                                                                <div className="mt-4 flex items-center gap-2 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300" style={{ color: category.color }}>
                                                                    {t('LearnNow')} <span className="text-lg leading-none">→</span>
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    </div>

                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
