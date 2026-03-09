# Redis Learning Website - Từ Cơ Bản Đến Nâng Cao

Website dạy kiến thức Redis toàn diện, có roadmap trực quan 2D, ví dụ code cụ thể cho từng bài, thiết kế hiện đại premium.
**UI Design Project**: [Stitch Workspace (13016591338750617585)](https://stitch.google.com/project/13016591338750617585)

## Proposed Changes

### Project Setup

#### [NEW] Vite + React project (Migrated to Next.js App Router)
- Initialize with `npx -y create-next-app@latest ./`
- Install dependencies: `react-router-dom` (replaced by Next routing), `prismjs` (syntax highlighting), `react-icons`
- Cấu hình đa ngôn ngữ (i18n): Hỗ trợ Tiếng Việt (vi) và Tiếng Anh (en)
- Dark mode by default, premium aesthetic

---

### Core Layout & Navigation

#### [NEW] `src/App.jsx`
- React Router setup with routes: Home, Roadmap, Lessons (by category/slug)

#### [NEW] `src/components/Navbar.jsx`
- Sticky navbar with logo, navigation links (Trang chủ, Lộ trình, Bài học), search icon
- Glassmorphism effect, smooth transitions

#### [NEW] `src/components/Footer.jsx`
- Footer with links and credits

#### [NEW] `src/components/Layout.jsx`
- Shared layout wrapper with Navbar + Footer

---

### Pages

#### [NEW] `src/pages/Home.jsx`
- Hero section with animated Redis logo, tagline
- Feature cards (Tốc độ, Data Structures, Caching, Pub/Sub...)
- Roadmap preview with call-to-action
- Statistics section

#### [NEW] `src/pages/Roadmap.jsx`
- Interactive visual roadmap with 3 levels (Beginner → Intermediate → Advanced)
- Each node links to its lesson
- **2D roadmap image generated via `generate_image`**
- Clickable cards per topic

#### [NEW] `src/pages/Lessons.jsx`
- Lesson listing page grouped by level

#### [NEW] `src/pages/LessonDetail.jsx`
- Individual lesson page with:
  - Theory explanation
  - Code examples with syntax highlighting (PrismJS)
  - Practice tips
  - Navigation to prev/next lesson

---

### Lesson Content (Data)

#### [NEW] `src/data/lessons.js`
Comprehensive lesson data organized into 3 levels:

**Beginner (8 bài):**
1. Giới thiệu Redis - Redis là gì, tại sao nhanh
2. Cài đặt & Thiết lập - Docker, CLI
3. Strings - SET, GET, INCR, TTL
4. Lists - LPUSH, RPUSH, LRANGE
5. Sets - SADD, SMEMBERS, SINTER
6. Hashes - HSET, HGET, HGETALL
7. Sorted Sets - ZADD, ZRANGE, ZRANGEBYSCORE
8. Persistence - RDB & AOF

**Intermediate (6 bài):**
1. Advanced Data Types - Bitmaps, HyperLogLog, Streams
2. Transactions & Lua - MULTI/EXEC, Lua scripting
3. Pub/Sub - Publish, Subscribe patterns
4. Pipelining - Batch operations
5. Memory Management - Eviction policies, optimization
6. Client Libraries - Node.js, Python integration

**Advanced (6 bài):**
1. Redis Sentinel - High availability
2. Redis Cluster - Horizontal scaling
3. Performance Tuning - Monitoring, optimization
4. Redis Modules - RediSearch, RedisJSON, RedisBloom
5. Security - ACLs, TLS, authentication
6. Deployment & System Design - Docker, K8s, real-world patterns

---

### Styling

#### [NEW] `src/index.css`
- CSS custom properties design system
- Dark mode color palette (deep navy, electric red Redis brand, cyan accents)
- Glassmorphism cards
- Smooth animations and transitions
- Responsive breakpoints
- Code block styling

---

### Generated Assets

#### 2D Roadmap Images
- Generate Redis roadmap overview image (visual map of all topics)
- Generate level-specific icons/illustrations

---

### Ý Tưởng Bổ Sung 💡

1. **Interactive Code Playground** - Embed Redis CLI simulator
2. **Quiz sau mỗi bài** - Trắc nghiệm kiểm tra kiến thức
3. **Progress Tracking** - Đánh dấu bài đã học (localStorage)
4. **Cheat Sheet** - Trang tổng hợp tất cả commands
5. **Use Cases Gallery** - Showcase real-world Redis applications
6. **Compare Page** - So sánh Redis vs Memcached vs MongoDB
7. **Dark/Light Mode Toggle** - Chuyển đổi theme
8. **Bookmark Lessons** - Lưu bài học yêu thích

## Verification Plan

### Browser Testing
- Start dev server with `npm run dev`
- Navigate through all pages: Home → Roadmap → Each lesson
- Verify code examples render with syntax highlighting
- Test responsive layout at mobile/tablet/desktop sizes
- Check all navigation links work correctly
- Verify smooth animations and transitions

### Manual Verification
- Open browser at `http://localhost:5173`
- Click through every lesson in each category
- Resize browser to test responsive design
- Verify dark mode styling is consistent
