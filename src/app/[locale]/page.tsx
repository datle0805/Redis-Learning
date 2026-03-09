"use client";
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { FaBolt, FaDatabase, FaLayerGroup, FaNetworkWired, FaServer } from 'react-icons/fa';
import { BiCodeAlt } from 'react-icons/bi';
import { HiOutlineChartBar } from 'react-icons/hi';
import { roadmapData } from '@/data/lessons';

export default function Home() {
  const t = useTranslations('Home');
  const tCommon = useTranslations('Common');

  return (
    <div className="relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -mt-40"></div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span>{t('Tagline')}</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
          {t('Title1')}<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-primary to-blue-600 drop-shadow-sm glow-text-primary">
            {t('Title2')}
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-3xl mb-12 leading-relaxed">
          {t('Subtitle')}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
          <Link href="/roadmap" className="px-8 py-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold text-lg transition-all glow-primary hover:scale-105 active:scale-95 text-center">
            {tCommon('StartLearning')}
          </Link>
          <button
            onClick={() => window.dispatchEvent(new Event('open-search'))}
            className="px-8 py-4 rounded-xl glass-card text-white font-medium text-lg hover:bg-white/5 transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
            {tCommon('Search')}
          </button>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 bg-[#0a0f1c]/50 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">{t('WhyRedis')}</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">{t('WhyRedisSub')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl group cursor-pointer h-full flex flex-col">
                <div className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center bg-gray-800/50 group-hover:bg-opacity-80 transition-colors ${feature.colorClass}`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-grow">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path Preview */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-4">{t('LearningPath')}</h2>
              <p className="text-slate-400 max-w-2xl">{t('LearningPathSub')}</p>
            </div>
            <Link href="/roadmap" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors group">
              {t('ViewRoadmap')}
              <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {roadmapData.map((category, i) => (
              <Link href={`/lessons/${category.slug}`} key={i} className="glass-card rounded-2xl overflow-hidden flex flex-col group h-full">
                <div className="h-2 w-full" style={{ backgroundColor: category.color }}></div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                    <span className="px-3 py-1 rounded-full text-xs font-medium border"
                      style={{ borderColor: `${category.color}40`, color: category.color, backgroundColor: `${category.color}10` }}>
                      {category.lessons.length} Bài học
                    </span>
                  </div>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {category.lessons.slice(0, 4).map((lesson, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <svg className="h-5 w-5 shrink-0 mt-0.5" style={{ color: category.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-slate-300 text-sm group-hover:text-white transition-colors">{lesson.title}</span>
                      </li>
                    ))}
                    {category.lessons.length > 4 && (
                      <li className="text-slate-500 text-sm italic pl-8">
                        + {category.lessons.length - 4} bài khác...
                      </li>
                    )}
                  </ul>
                  <div className="mt-auto inline-flex items-center gap-2 text-sm font-medium" style={{ color: category.color }}>
                    Khám phá {category.title} <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-b from-transparent to-[#0a0f1c] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass p-8 md:p-12 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10 relative overflow-hidden">
            {/* Subtle highlight inside the stats container */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent"></div>

            <div className="flex flex-col items-center justify-center pt-8 md:pt-0 pb-8 md:pb-0 relative z-10">
              <HiOutlineChartBar className="text-4xl text-primary mb-4 opacity-80" />
              <div className="text-5xl font-extrabold text-white mb-2 glow-text-primary">20+</div>
              <div className="text-slate-400 font-medium uppercase tracking-wider text-sm">{t('StatsLessons')}</div>
            </div>

            <div className="flex flex-col items-center justify-center py-8 md:py-0 relative z-10">
              <BiCodeAlt className="text-4xl text-emerald-400 mb-4 opacity-80" />
              <div className="text-5xl font-extrabold text-white mb-2" style={{ textShadow: "0 0 10px rgba(52, 211, 153, 0.4)" }}>50+</div>
              <div className="text-slate-400 font-medium uppercase tracking-wider text-sm">{t('StatsExamples')}</div>
            </div>

            <div className="flex flex-col items-center justify-center pt-8 md:pt-0 relative z-10">
              <FaLayerGroup className="text-4xl text-amber-400 mb-4 opacity-80" />
              <div className="text-5xl font-extrabold text-white mb-2" style={{ textShadow: "0 0 10px rgba(251, 191, 36, 0.4)" }}>3</div>
              <div className="text-slate-400 font-medium uppercase tracking-wider text-sm">{t('StatsLevels')}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    title: "Tốc độ chớp nhoáng",
    description: "Bộ nhớ In-memory cho phép Redis đạt trễ sub-millisecond, có thể xử lý hàng triệu request mỗi giây.",
    icon: <FaBolt className="text-2xl" />,
    colorClass: "text-yellow-400 border border-yellow-400/20"
  },
  {
    title: "Cấu trúc dữ liệu đa dạng",
    description: "Hỗ trợ Strings, Hashes, Lists, Sets, Sorted Sets, Bitmaps, HyperLogLogs và Streams cho từng bài toán cụ thể.",
    icon: <FaDatabase className="text-2xl" />,
    colorClass: "text-blue-400 border border-blue-400/20"
  },
  {
    title: "Advanced Caching",
    description: "Giảm tải cho database chính của bạn với các chiến lược caching cực kỳ hiệu quả kèm theo cơ chế TTL.",
    icon: <FaLayerGroup className="text-2xl" />,
    colorClass: "text-purple-400 border border-purple-400/20"
  },
  {
    title: "Pub/Sub Messaging",
    description: "Xây dựng các hệ thống chat realtime, notifications và streaming data với mô hình Publish-Subscribe.",
    icon: <FaNetworkWired className="text-2xl" />,
    colorClass: "text-emerald-400 border border-emerald-400/20"
  },
  {
    title: "Clustering & HA",
    description: "Mở rộng hệ thống tự động qua nhiều server và đảm bảo Data luôn an toàn nhờ Redis Sentinel & Redis Cluster.",
    icon: <FaServer className="text-2xl" />,
    colorClass: "text-orange-400 border border-orange-400/20"
  }
];
