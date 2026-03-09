export interface LessonReference {
    title: string;
    url: string;
    type: 'docs' | 'article' | 'video';
}

export interface LessonCommandData {
    command: string;
    description: Record<string, string>;
    codeSnippet: string;
}

export interface LessonContentData {
    slug: string;
    introduction: Record<string, string>;
    keyConcepts: Record<string, string[]>;
    commands?: LessonCommandData[];
    proTips?: Record<string, string[]>;
    references?: LessonReference[];
}

export const lessonContents: Record<string, LessonContentData> = {
    'introduction': {
        slug: 'introduction',
        introduction: {
            'vi': 'Redis (Remote Dictionary Server) là một open-source in-memory data structure store, được sử dụng như một database, cache, message broker, và streaming engine. Điểm khác biệt lớn nhất là tốc độ cực cao do mọi dữ liệu đều nằm trên RAM.',
            'en': 'Redis (Remote Dictionary Server) is an open-source in-memory data structure store, used as a database, cache, message broker, and streaming engine. Its biggest differentiator is blistering speed since all data resides in RAM.'
        },
        keyConcepts: {
            'vi': ['In-memory: Tốc độ đọc/ghi tính bằng microsecond.', 'Single-threaded: Đơn luồng xử lý commands, tránh race conditions.', 'Key-Value: Dữ liệu được lưu trữ dạng Key-Value cực kỳ linh hoạt.'],
            'en': ['In-memory: Read/write speed in microseconds.', 'Single-threaded: Single thread processes commands, avoiding race conditions.', 'Key-Value: Extremely flexible Key-Value data storage.']
        },
        proTips: {
            'vi': ['Redis không thay thế hoàn toàn RDBMS (như MySQL/PostgreSQL), mà thường hoạt động song song để gánh tải read-heavy hoặc session management.'],
            'en': ['Redis does not completely replace RDBMS, but often works in parallel to offload read-heavy operations or handle session management.']
        },
        references: [
            { title: 'Official Redis Documentation', url: 'https://redis.io/docs/', type: 'docs' },
            { title: 'What is Redis? (AWS)', url: 'https://aws.amazon.com/redis/', type: 'article' },
            { title: 'Redis Crash Course', url: 'https://www.youtube.com/watch?v=jgpVdJB2sKQ', type: 'video' }
        ]
    },
    'installation': {
        slug: 'installation',
        introduction: {
            'vi': 'Việc cài đặt Redis rất đơn giản, đặc biệt là khi sử dụng Docker cho môi trường local development hoặc dùng các dịch vụ Cloud như Redis Cloud / Upstash.',
            'en': 'Installing Redis is very simple, especially when using Docker for local development or using Cloud services like Redis Cloud / Upstash.'
        },
        keyConcepts: {
            'vi': ['Docker là cách nhanh nhất để khởi chạy Redis mà không lo rác system.', 'redis-cli là công cụ dòng lệnh đi kèm để giao tiếp với Redis server.'],
            'en': ['Docker is the fastest way to spin up Redis without polluting your system.', 'redis-cli is the built-in command line tool to communicate with Redis server.']
        },
        commands: [
            {
                command: 'Run via Docker',
                description: {
                    'vi': 'Chạy image Redis mới nhất cực kỳ nhanh chóng.',
                    'en': 'Run the latest Redis image extremely quickly.'
                },
                codeSnippet: 'docker run -d --name redis-stack -p 6379:6379 redis/redis-stack-server:latest'
            },
            {
                command: 'Redis CLI',
                description: {
                    'vi': 'Truy cập vào shell của redis.',
                    'en': 'Access the redis shell.'
                },
                codeSnippet: 'docker exec -it redis-stack redis-cli\n> PING\nPONG'
            }
        ],
        references: [
            { title: 'Install Redis', url: 'https://redis.io/docs/install/', type: 'docs' },
            { title: 'Redis Docker Hub', url: 'https://hub.docker.com/_/redis', type: 'article' }
        ]
    },
    'strings': {
        slug: 'strings',
        introduction: {
            'vi': 'Strings là kiểu dữ liệu cơ bản nhất trong Redis. Gần như mọi thao tác cache đơn giản đều sử dụng cấu trúc này. Giới hạn tối đa là 512MB mỗi key.',
            'en': 'Strings are the most basic data type in Redis. Almost all simple cache operations use this structure. The maximum limit is 512MB per key.'
        },
        keyConcepts: {
            'vi': ['Có thể lưu JSON string, HTML fragment, hoặc integer/float để đếm.', 'Thao tác atomic (nguyên tử) giúp INCR/DECR an toàn trong môi trường multi-user.'],
            'en': ['Can store JSON strings, HTML fragments, or integers/floats for counting.', 'Atomic operations make INCR/DECR safe in multi-user environments.']
        },
        commands: [
            {
                command: 'SET / GET',
                description: { 'vi': 'Gán và lấy giá trị cơ bản.', 'en': 'Basic set and get values.' },
                codeSnippet: '> SET mykey "Hello World"\n"OK"\n> GET mykey\n"Hello World"'
            },
            {
                command: 'INCR / DECR',
                description: { 'vi': 'Tăng/giảm biến đếm một cách an toàn.', 'en': 'Safely increment/decrement counters.' },
                codeSnippet: '> SET page_views 100\n"OK"\n> INCR page_views\n(integer) 101'
            },
            {
                command: 'SET EX (TTL)',
                description: { 'vi': 'Gán giá trị kèm thời gian sống (giây).', 'en': 'Set value with Time-To-Live (seconds).' },
                codeSnippet: '> SET token "xyz" EX 60\n"OK"'
            }
        ],
        references: [
            { title: 'Redis Strings Documentation', url: 'https://redis.io/docs/data-types/strings/', type: 'docs' },
            { title: 'How to Manage Strings in Redis', url: 'https://www.digitalocean.com/community/tutorials/how-to-manage-strings-in-redis', type: 'article' }
        ]
    },
    'lists': {
        slug: 'lists',
        introduction: {
            'vi': 'Lists mảng các chuỗi, được hiện thực dưới dạng Linked Lists (danh sách liên kết). Rất phù hợp để làm Queue (hàng đợi) hoặc luồng thời gian (timeline).',
            'en': 'Lists are collections of strings, implemented as Linked Lists. Very suitable for Queues or timelines.'
        },
        keyConcepts: {
            'vi': ['Thêm phần tử vào hai đầu (Head/Tail) cực nhanh (O(1)).', 'Truy cập phần tử ở giữa chậm hơn (O(N)).'],
            'en': ['Adding elements to ends (Head/Tail) is very fast O(1).', 'Accessing elements in the middle is slower O(N).']
        },
        commands: [
            {
                command: 'LPUSH / RPUSH',
                description: { 'vi': 'Đẩy vào bên trái hoặc bên phải của list.', 'en': 'Push to the left or right of a list.' },
                codeSnippet: '> LPUSH mylist "apple"\n(integer) 1\n> RPUSH mylist "banana"\n(integer) 2'
            },
            {
                command: 'LRANGE',
                description: { 'vi': 'Lấy phần tử trong khoảng index cụ thể.', 'en': 'Get elements within a specific index range.' },
                codeSnippet: '> LRANGE mylist 0 -1\n1) "apple"\n2) "banana"'
            }
        ],
        references: [
            { title: 'Redis Lists Documentation', url: 'https://redis.io/docs/data-types/lists/', type: 'docs' },
            { title: 'Using Redis as a Message Queue', url: 'https://redislabs.com/redis-best-practices/communication-patterns/message-queue/', type: 'article' }
        ]
    },
    'sets': {
        slug: 'sets',
        introduction: {
            'vi': 'Sets là tập hợp các strings DUY NHẤT (không trùng lặp) và KHÔNG CÓ THỨ TỰ. Phù hợp cho việc lưu trữ user tags, IP truy cập, friend relationships.',
            'en': 'Sets are collections of UNIQUE strings that are UNORDERED. Fast for operations like storing user tags, visited IPs, friend relationships.'
        },
        keyConcepts: {
            'vi': ['Kiểm tra 1 phần tử có tồn tại trong set hay không cực nhanh O(1).', 'Hỗ trợ phép toán tập hợp: Union, Intersection, Difference.'],
            'en': ['Checking existence is O(1).', 'Supports set operations: Union, Intersection, Difference.']
        },
        commands: [
            {
                command: 'SADD / SMEMBERS',
                description: { 'vi': 'Thêm và liệt kê phần tử.', 'en': 'Add and list members.' },
                codeSnippet: '> SADD tags "redis" "database"\n(integer) 2\n> SMEMBERS tags\n1) "redis"\n2) "database"'
            },
            {
                command: 'SISMEMBER',
                description: { 'vi': 'Kiểm tra phần tử có trong set hay không.', 'en': 'Check if an element exists.' },
                codeSnippet: '> SISMEMBER tags "redis"\n(integer) 1'
            }
        ],
        references: [
            { title: 'Redis Sets Documentation', url: 'https://redis.io/docs/data-types/sets/', type: 'docs' },
            { title: 'Set Operations in Redis', url: 'https://www.tutorialspoint.com/redis/redis_sets.htm', type: 'article' }
        ]
    },
    'hashes': {
        slug: 'hashes',
        introduction: {
            'vi': 'Hashes lưu trữ Map (Key-Value) lồng trong 1 Key lớn. Cực kỳ tối ưu để đại diện cho một Object (như User).',
            'en': 'Hashes map string fields to string values. Perfect for representing an Object (like a User).'
        },
        keyConcepts: {
            'vi': ['Tiết kiệm bộ nhớ hơn so với việc lưu JSON string nếu chỉ cần update / đọc 1 trường đơn lẻ.', 'Không hỗ trợ query phức tạp hay nested object cấp sâu.'],
            'en': ['More memory efficient than JSON strings if you frequently read/update single fields.', 'Does not support complex nested objects locally.']
        },
        commands: [
            {
                command: 'HSET / HGET',
                description: { 'vi': 'Gán và lấy giá trị của thuộc tính.', 'en': 'Set and get specific field values.' },
                codeSnippet: '> HSET user:1 name "Dat" age 25\n(integer) 2\n> HGET user:1 name\n"Dat"'
            },
            {
                command: 'HGETALL',
                description: { 'vi': 'Lấy toàn bộ thuộc tính và giá trị.', 'en': 'Get all fields and values.' },
                codeSnippet: '> HGETALL user:1\n1) "name"\n2) "Dat"\n3) "age"\n4) "25"'
            }
        ],
        references: [
            { title: 'Redis Hashes Documentation', url: 'https://redis.io/docs/data-types/hashes/', type: 'docs' }
        ]
    },
    'sorted-sets': {
        slug: 'sorted-sets',
        introduction: {
            'vi': 'Sorted Sets (ZSet) giống như Set nhưng mỗi phần tử đi kèm một "score" (điểm số float). Redis tự động sắp xếp các phần tử dựa trên score này.',
            'en': 'Sorted Sets (ZSet) are like Sets but every element is associated with a floating-point "score". Redis automatically orders elements by this score.'
        },
        keyConcepts: {
            'vi': ['Perfect cho Leaderboard (Bảng xếp hạng game), Rate Limiter theo thời gian.', 'Độ phức tạp O(log(N)) khi thêm phần tử mới.'],
            'en': ['Perfect for Leaderboards, or Time-series Rate Limiters.', 'Time complexity O(log(N)) for adding elements.']
        },
        commands: [
            {
                command: 'ZADD',
                description: { 'vi': 'Thêm với score cố định.', 'en': 'Add element with score.' },
                codeSnippet: '> ZADD leaderboard 100 "player1" 250 "player2"\n(integer) 2'
            },
            {
                command: 'ZREVRANGE',
                description: { 'vi': 'Lấy top elements (từ cao xuống thấp).', 'en': 'Get top elements ordered highest to lowest.' },
                codeSnippet: '> ZREVRANGE leaderboard 0 2 WITHSCORES\n1) "player2"\n2) "250"\n3) "player1"\n4) "100"'
            }
        ],
        references: [
            { title: 'Redis Sorted Sets Documentation', url: 'https://redis.io/docs/data-types/sorted-sets/', type: 'docs' },
            { title: 'Building a Leaderboard with Redis', url: 'https://redislabs.com/redis-best-practices/gaming/leaderboards/', type: 'article' }
        ]
    },
    'persistence': {
        slug: 'persistence',
        introduction: {
            'vi': 'Persistence giúp dữ liệu trong RAM được lưu xuống đĩa cứng để không bị mất khi restart server.',
            'en': 'Persistence ensures data in RAM is saved to disk so it survives server restarts.'
        },
        keyConcepts: {
            'vi': ['RDB (Redis Database): Snapshots định kỳ. Rất nhanh, file nhỏ, nhưng dễ mất data giữa 2 lần snapshot.', 'AOF (Append Only File): Ghi log mọi thao tác thay đổi. An toàn hơn nhưng file lớn và phục hồi chậm hơn.'],
            'en': ['RDB: Periodic snapshots. Fast and compact, but risks data loss between snapshots.', 'AOF: Logs every write command. Safer but larger files and slower recovery.']
        },
        proTips: {
            'vi': ['Trong production thường kết hợp cả RDB và AOF để tận dụng thế mạnh của cả hai.'],
            'en': ['In production, mixing RDB and AOF is common to leverage the strengths of both.']
        },
        references: [
            { title: 'Redis Persistence Demystified', url: 'https://redis.io/docs/management/persistence/', type: 'docs' }
        ]
    },
    'advanced-data-types': {
        slug: 'advanced-data-types',
        introduction: {
            'vi': 'Phiên bản Redis về sau có thêm Bitmaps, HyperLogLog, Geospatial để tối ưu cực gắt cho các bài toán đặc thù.',
            'en': 'Later Redis versions introduced Bitmaps, HyperLogLog, Geospatial optimized for highly specific problems.'
        },
        keyConcepts: {
            'vi': ['HyperLogLog: Đếm số lượng distinct elements (tương đối) tốn tối đa chỉ 12KB.', 'Geospatial: Tìm kiếm khoảng cách địa lý longitude/latitude.', 'Bitmaps: Lưu boolean theo index siêu tiết kiệm.'],
            'en': ['HyperLogLog: Count distinct elements using max 12KB memory.', 'Geospatial: Search elements by lat/long radius.', 'Bitmaps: Super compact boolean storage per index.']
        },
        references: [
            { title: 'Redis Probabilistic Data Types', url: 'https://redis.io/docs/data-types/probabilistic/', type: 'docs' },
            { title: 'Understanding HyperLogLog', url: 'https://redislabs.com/redis-best-practices/counting/hyperloglog/', type: 'article' }
        ]
    },
    'transactions-lua': {
        slug: 'transactions-lua',
        introduction: {
            'vi': 'Gộp nhiều lệnh chạy cùng nhau để đảm bảo tính toàn vẹn (atomicity).',
            'en': 'Group commands together to execute atomically.'
        },
        keyConcepts: {
            'vi': ['MULTI, EXEC, DISCARD để bọc transaction đơn giản.', 'Lua Script giúp thực thi logic tùy chỉnh trên server với độ trễ tối thiểu và an toàn 100% atomicity.'],
            'en': ['MULTI, EXEC, DISCARD for basic transactions.', 'Lua Scripts run entirely on server side providing custom atomicity without round-trips.']
        },
        references: [
            { title: 'Transactions in Redis', url: 'https://redis.io/docs/manual/transactions/', type: 'docs' },
            { title: 'Redis Lua Scripting', url: 'https://redis.io/docs/manual/programmability/eval-intro/', type: 'docs' }
        ]
    },
    'pub-sub': {
        slug: 'pub-sub',
        introduction: {
            'vi': 'Mô hình phát và đăng ký bản tin (Publish / Subscribe) siêu tốc. Không lưu trữ lại message như MQ thông thường (Fire and forget).',
            'en': 'Blazing fast Publish / Subscribe messaging. It is "fire-and-forget", meaning messages are not stored if no one is listening.'
        },
        keyConcepts: {
            'vi': ['Publish/Subscribe dùng cho ứng dụng realtime', 'Không giữ lại data, không đảm bảo persistence'],
            'en': ['Publish/Subscribe is used for realtime applications', 'Fire-and-forget, data is not persisted']
        },
        commands: [
            {
                command: 'SUBSCRIBE / PUBLISH',
                description: { 'vi': 'Đăng ký và gửi tin.', 'en': 'Subscribe and send.' },
                codeSnippet: '# Client 1:\n> SUBSCRIBE news.tech\n...\n# Client 2:\n> PUBLISH news.tech "AI takes over the world"'
            }
        ],
        references: [
            { title: 'Redis Pub/Sub', url: 'https://redis.io/docs/manual/pubsub/', type: 'docs' }
        ]
    },
    'pipelining': {
        slug: 'pipelining',
        introduction: {
            'vi': 'Kỹ thuật gom nhiều commands lại gửi đi trong 1 request network thay vì chờ phản hồi từng cái một. Tăng throughput lên gấp hàng chục lần.',
            'en': 'Technique to batch commands in a single network request instead of waiting for individual round trips. Dramatically increases throughput.'
        },
        keyConcepts: {
            'vi': ['Chỉ giải quyết vấn đề Round Trip Time (RTT), không phải transaction nguyên tử.', 'Được apply phía Redis Client của các ngôn ngữ lập trình.'],
            'en': ['Only solves Round Trip Time (RTT), not transaction atomicity.', 'Applied mostly in Redis Clients on application side.']
        },
        references: [
            { title: 'Redis Pipelining', url: 'https://redis.io/docs/manual/pipelining/', type: 'docs' }
        ]
    },
    'memory-management': {
        slug: 'memory-management',
        introduction: {
            'vi': 'Khi đầy RAM, Redis sẽ xử lý như thế nào? Đây là lúc Policies cấu hình Eviction vào cuộc.',
            'en': 'What happens when RAM is full? Eviction policies come into play.'
        },
        keyConcepts: {
            'vi': ['noeviction (mặc định): Báo lỗi OOM (Out Of Memory) khi full.', 'allkeys-lru: Xóa key ít được sử dụng nhất gần đây.', 'volatile-ttl: Xóa các keys sắp hết hạn (TTL) nhất.'],
            'en': ['noeviction (default): Returns Errors when full.', 'allkeys-lru: Evicts least recently used keys.', 'volatile-ttl: Evicts keys closest to expiration.']
        },
        references: [
            { title: 'Key Eviction Policies', url: 'https://redis.io/docs/reference/eviction/', type: 'docs' }
        ]
    },
    'cluster': {
        slug: 'cluster',
        introduction: {
            'vi': 'Khi một máy chủ (Node) không đủ RAM hoặc bị giới hạn Network/CPU, Redis Cluster giúp chia nhỏ data (Sharding) ra nhiều master nodes tự động.',
            'en': 'When a single node lacks RAM/CPU/Network, Redis Cluster automatically shards the dataset across multiple master nodes.'
        },
        keyConcepts: {
            'vi': ['Sử dụng thuật toán Hash Slot (16384 slots) để phân bổ key.', 'Client cluster-aware tự định tuyến request đến đích.'],
            'en': ['Uses Hash Slots (16384) to distribute keys.', 'Cluster-aware clients auto-route requests.']
        },
        references: [
            { title: 'Redis Cluster Specification', url: 'https://redis.io/docs/reference/cluster-spec/', type: 'docs' },
            { title: 'Scaling Redis', url: 'https://redis.io/docs/management/scaling/', type: 'docs' }
        ]
    },
    'streams': {
        slug: 'streams',
        introduction: {
            'vi': 'Cấu trúc dữ liệu dạng Log cực mạnh, tương tự Kafka. Lưu trữ lịch sử message kèm vạch thời gian.',
            'en': 'Log data structure similar to Kafka. Stores message history with timestamps.'
        },
        keyConcepts: {
            'vi': ['Hỗ trợ Consumer Groups để phân phối job.', 'Không lo mất data nếu consumer disconnect.'],
            'en': ['Supports Consumer Groups for job distribution.', 'No data loss on consumer disconnect.']
        },
        references: [
            { title: 'Redis Streams Introduction', url: 'https://redis.io/docs/data-types/streams/', type: 'docs' }
        ]
    },
    'sentinel': {
        slug: 'sentinel',
        introduction: {
            'vi': 'Redis Sentinel cung cấp High Availability (HA) cho Redis thông qua việc giám sát và tự động Failover.',
            'en': 'Redis Sentinel provides High Availability (HA) for Redis via monitoring and automatic failover.'
        },
        keyConcepts: {
            'vi': ['Giám sát Master/Slave liên tục.', 'Tự động promote một Slave lên Master nếu Master hiện tại sập.'],
            'en': ['Continuously monitors Master/Slaves.', 'Automatically promotes a Slave to Master if current Master fails.']
        },
        references: [
            { title: 'High Availability with Sentinel', url: 'https://redis.io/docs/management/sentinel/', type: 'docs' }
        ]
    },
    'performance-tuning': {
        slug: 'performance-tuning',
        introduction: {
            'vi': 'Monitoring và profiling là yếu tố cốt lõi để duy trì tốc độ của Redis trong môi trường production.',
            'en': 'Monitoring and profiling are core elements to maintain Redis speed in production.'
        },
        keyConcepts: {
            'vi': ['Sử dụng lệnh INFO để check cache hit/miss ratio.', 'Cẩn thận với SLOWLOG để tìm các command gây nghẽn.'],
            'en': ['Use INFO command to check cache hit/miss ratio.', 'Carefully use SLOWLOG to find blocking commands.']
        },
        references: [
            { title: 'Redis Optimization', url: 'https://redis.io/docs/management/optimization/', type: 'docs' }
        ]
    },
    'modules': {
        slug: 'modules',
        introduction: {
            'vi': 'Redis Modules là một hệ thống plugin cho phép load thêm các tính năng nâng cao vào Redis engine core.',
            'en': 'Redis Modules is a plugin system that allows loading advanced features into the Redis engine core.'
        },
        keyConcepts: {
            'vi': ['RediSearch: Tìm kiếm full-text search siêu tốc.', 'RedisJSON: Quản lý native JSON object mượt mà.', 'RedisBloom: Cấu trúc dữ liệu xác suất (Bloom Filter).'],
            'en': ['RediSearch: Blazing fast full-text search.', 'RedisJSON: Smooth native JSON object management.', 'RedisBloom: Probabilistic data structures.']
        },
        references: [
            { title: 'Redis Modules', url: 'https://redis.io/docs/modules/', type: 'docs' }
        ]
    },
    'security': {
        slug: 'security',
        introduction: {
            'vi': 'Redis được thiết kế để ở trong mạng nội bộ (trusted network). Đưa Redis ra internet mà không có bảo mật là một ý tồi.',
            'en': 'Redis is designed to be in a trusted network. Exposing it to the internet without security is a bad idea.'
        },
        keyConcepts: {
            'vi': ['Sử dụng ACLs (Access Control Lists) bản Redis 6+ để giới hạn quyền người dùng.', 'Luôn rename hoặc disable những command nguy hiểm như FLUSHALL / KEYS *.'],
            'en': ['Use ACLs (Redis 6+) to restrict user permissions.', 'Always rename or disable dangerous commands like FLUSHALL / KEYS *.']
        },
        references: [
            { title: 'Redis Security Details', url: 'https://redis.io/docs/management/security/', type: 'docs' }
        ]
    },
    'system-design': {
        slug: 'system-design',
        introduction: {
            'vi': 'Vận dụng những cấu trúc trên vào các hệ thống thực tế chuẩn Enterprise.',
            'en': 'Apply the above structures to real-world Enterprise systems.'
        },
        keyConcepts: {
            'vi': ['Biến Set thành Rate Limiter.', 'Thiết kế Game Leaderboard siêu scalable với zsets.'],
            'en': ['Turn Sets into Rate Limiters.', 'Design highly scalable Game Leaderboards with zsets.']
        },
        references: [
            { title: 'Redis Patterns & Best Practices', url: 'https://redis.com/redis-best-practices/', type: 'article' },
            { title: 'System Design: Caching strategies', url: 'https://aws.amazon.com/caching/best-practices/', type: 'article' }
        ]
    }
};
