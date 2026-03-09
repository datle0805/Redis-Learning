import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function Footer() {
    const t = useTranslations('Footer');

    return (
        <footer className="border-t border-white/5 bg-[#0a0f1c] mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
                                <span className="text-primary font-bold text-sm">R</span>
                            </div>
                            <span className="font-bold text-lg tracking-tight">Redis<span className="text-primary">Academy</span></span>
                        </Link>
                        <p className="text-gray-400 text-sm max-w-md leading-relaxed">
                            {t('Description')}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{t('Learning')}</h3>
                        <ul className="space-y-3">
                            <li><Link href="/roadmap" className="text-gray-400 hover:text-white text-sm transition-colors">{t('LearningRoadmap')}</Link></li>
                            <li><Link href="/lessons/beginner" className="text-gray-400 hover:text-white text-sm transition-colors">{t('RedisBeginner')}</Link></li>
                            <li><Link href="/lessons/intermediate" className="text-gray-400 hover:text-white text-sm transition-colors">{t('RedisIntermediate')}</Link></li>
                            <li><Link href="/lessons/advanced" className="text-gray-400 hover:text-white text-sm transition-colors">{t('RedisAdvanced')}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{t('Resources')}</h3>
                        <ul className="space-y-3">
                            <li><Link href="/playground" className="text-gray-400 hover:text-white text-sm transition-colors">{t('CLIPractice')}</Link></li>
                            <li><Link href="/cheatsheet" className="text-gray-400 hover:text-white text-sm transition-colors">{t('Cheatsheet')}</Link></li>
                            <li><a href="https://redis.io/docs" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-1">{t('OfficialDocs')} <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} {t('Copyright')}
                    </p>
                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors">
                            <span className="sr-only">GitHub</span>
                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
