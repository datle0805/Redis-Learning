"use client";

import { Link, usePathname, useRouter } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function Navbar() {
    const t = useTranslations('Common');
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                                <span className="text-primary font-bold text-xl glow-text-primary">R</span>
                            </div>
                            <span className="font-bold text-xl tracking-tight hidden sm:block">Redis<span className="text-primary">Academy</span></span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                                {t('Home')}
                            </Link>
                            <Link href="/roadmap" className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                                {t('Roadmap')}
                            </Link>
                            <Link href="/lessons" className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                                {t('Lessons')}
                            </Link>
                            <Link href="/playground" className="px-3 py-2 rounded-md text-sm font-medium text-primary hover:text-primary-hover hover:bg-primary/10 transition-colors">
                                {t('Practice')}
                            </Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => window.dispatchEvent(new Event('open-search'))}
                            className="text-gray-400 hover:text-white transition-colors cursor-pointer p-2 rounded-full hover:bg-white/5"
                            aria-label="Search"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                        <div className="hidden md:flex items-center gap-3 text-sm font-medium">
                            <Link href={pathname} locale="en" className="text-gray-400 hover:text-white transition-colors">EN</Link>
                            <span className="w-px h-3 bg-white/20"></span>
                            <Link href={pathname} locale="vi" className="text-gray-400 hover:text-white transition-colors">VI</Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
