export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Lesson {
    id: string;
    categorySlug: string;
    slug: string;
    title: string;
    level: DifficultyLevel;
    description: string;
    estimatedMinutes: number;
}

export interface LessonCategory {
    title: string;
    slug: string;
    level: DifficultyLevel;
    color: string;
    lessons: Lesson[];
}

export const roadmapData: LessonCategory[] = [
    {
        title: 'Beginner',
        slug: 'beginner',
        level: 'Beginner',
        color: '#22C55E', // Green
        lessons: [
            {
                id: '1',
                categorySlug: 'beginner',
                slug: 'introduction',
                title: 'Giới thiệu Redis',
                level: 'Beginner',
                description: 'Redis là gì? Tại sao Redis lại nhanh đến vậy và các use cases phổ biến.',
                estimatedMinutes: 5,
            },
            {
                id: '2',
                categorySlug: 'beginner',
                slug: 'installation',
                title: 'Cài đặt & Thiết lập',
                level: 'Beginner',
                description: 'Cách chạy Redis local, qua Docker và làm quen với redis-cli.',
                estimatedMinutes: 10,
            },
            {
                id: '3',
                categorySlug: 'beginner',
                slug: 'strings',
                title: 'Strings',
                level: 'Beginner',
                description: 'Kiểu dữ liệu cơ bản nhất. Các lệnh SET, GET, INCR, DECR, TTL.',
                estimatedMinutes: 10,
            },
            {
                id: '4',
                categorySlug: 'beginner',
                slug: 'lists',
                title: 'Lists',
                level: 'Beginner',
                description: 'Xử lý danh sách với LPUSH, RPUSH, LPOP, RPOP và LRANGE.',
                estimatedMinutes: 15,
            },
            {
                id: '5',
                categorySlug: 'beginner',
                slug: 'sets',
                title: 'Sets',
                level: 'Beginner',
                description: 'Tập hợp các phần tử duy nhất. SADD, SMEMBERS, SISMEMBER.',
                estimatedMinutes: 10,
            },
            {
                id: '6',
                categorySlug: 'beginner',
                slug: 'hashes',
                title: 'Hashes',
                level: 'Beginner',
                description: 'Lưu trữ object với HSET, HGET, HGETALL.',
                estimatedMinutes: 10,
            },
            {
                id: '7',
                categorySlug: 'beginner',
                slug: 'sorted-sets',
                title: 'Sorted Sets',
                level: 'Beginner',
                description: 'Tập hợp có sắp xếp theo score. ZADD, ZRANGE, ZREVRANGE.',
                estimatedMinutes: 15,
            },
            {
                id: '8',
                categorySlug: 'beginner',
                slug: 'persistence',
                title: 'Persistence',
                level: 'Beginner',
                description: 'Cách Redis lưu dữ liệu xuống đĩa: RDB snapshots & AOF logs.',
                estimatedMinutes: 15,
            },
        ],
    },
    {
        title: 'Intermediate',
        slug: 'intermediate',
        level: 'Intermediate',
        color: '#F59E0B', // Amber
        lessons: [
            {
                id: '9',
                categorySlug: 'intermediate',
                slug: 'advanced-data-types',
                title: 'Advanced Data Types',
                level: 'Intermediate',
                description: 'Bitmaps, HyperLogLog và Geospatial indexes.',
                estimatedMinutes: 20,
            },
            {
                id: '10',
                categorySlug: 'intermediate',
                slug: 'transactions-lua',
                title: 'Transactions & Lua',
                level: 'Intermediate',
                description: 'Đảm bảo tính atomic với MULTI/EXEC và Lua scripting.',
                estimatedMinutes: 25,
            },
            {
                id: '11',
                categorySlug: 'intermediate',
                slug: 'pub-sub',
                title: 'Pub/Sub',
                level: 'Intermediate',
                description: 'Mô hình Publish/Subscribe cho real-time messaging.',
                estimatedMinutes: 15,
            },
            {
                id: '12',
                categorySlug: 'intermediate',
                slug: 'streams',
                title: 'Redis Streams',
                level: 'Intermediate',
                description: 'Cấu trúc dữ liệu log-like cho message broker phức tạp.',
                estimatedMinutes: 25,
            },
            {
                id: '13',
                categorySlug: 'intermediate',
                slug: 'pipelining',
                title: 'Pipelining',
                level: 'Intermediate',
                description: 'Tối ưu network latency bằng cách gửi batch commands.',
                estimatedMinutes: 10,
            },
            {
                id: '14',
                categorySlug: 'intermediate',
                slug: 'memory-management',
                title: 'Memory Management',
                level: 'Intermediate',
                description: 'Cơ chế giải phóng bộ nhớ (Eviction policies: LRU, LFU).',
                estimatedMinutes: 20,
            },
        ],
    },
    {
        title: 'Advanced',
        slug: 'advanced',
        level: 'Advanced',
        color: '#EF4444', // Red
        lessons: [
            {
                id: '15',
                categorySlug: 'advanced',
                slug: 'sentinel',
                title: 'Redis Sentinel',
                level: 'Advanced',
                description: 'Thiết lập High Availability (HA) và automatic failover.',
                estimatedMinutes: 30,
            },
            {
                id: '16',
                categorySlug: 'advanced',
                slug: 'cluster',
                title: 'Redis Cluster',
                level: 'Advanced',
                description: 'Data sharding và horizontal scaling cho the massive datasets.',
                estimatedMinutes: 35,
            },
            {
                id: '17',
                categorySlug: 'advanced',
                slug: 'performance-tuning',
                title: 'Performance Tuning',
                level: 'Advanced',
                description: 'Monitoring (INFO command), profiling và tối ưu performance.',
                estimatedMinutes: 25,
            },
            {
                id: '18',
                categorySlug: 'advanced',
                slug: 'modules',
                title: 'Redis Modules',
                level: 'Advanced',
                description: 'Mở rộng Redis với RediSearch, RedisJSON, RedisBloom.',
                estimatedMinutes: 25,
            },
            {
                id: '19',
                categorySlug: 'advanced',
                slug: 'security',
                title: 'Security',
                level: 'Advanced',
                description: 'Thiết lập ACLs, TLS/SSL và best practices bảo mật.',
                estimatedMinutes: 20,
            },
            {
                id: '20',
                categorySlug: 'advanced',
                slug: 'system-design',
                title: 'Real-world System Design',
                level: 'Advanced',
                description: 'Các design pattern phổ biến dùng Redis: Rate Limiting, Leaderboard, Caching Strategies.',
                estimatedMinutes: 40,
            },
        ],
    },
];

// Helper functions for easy access
export const getAllLessons = (): Lesson[] => {
    return roadmapData.flatMap((category) => category.lessons);
};

export const getLessonBySlug = (slug: string): Lesson | undefined => {
    return getAllLessons().find((lesson) => lesson.slug === slug);
};

export const getLessonsByCategory = (categorySlug: string): Lesson[] => {
    const category = roadmapData.find((c) => c.slug === categorySlug);
    return category ? category.lessons : [];
};
