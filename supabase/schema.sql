-- GameCode Lab Database Schema
-- 游戏化 HTML5 编程教育平台数据库设计
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- ============================================
-- 用户表 (Users)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE,
    username TEXT UNIQUE NOT NULL,
    display_name TEXT,
    avatar_url TEXT,
    user_type TEXT NOT NULL DEFAULT 'student' CHECK (
        user_type IN ('guest', 'student', 'teacher', 'admin')
    ),
    -- 游戏化属性
    level INTEGER DEFAULT 1,
    experience INTEGER DEFAULT 0,
    coins INTEGER DEFAULT 0,
    total_xp INTEGER DEFAULT 0,
    -- 游客相关
    is_guest BOOLEAN DEFAULT false,
    guest_expires_at TIMESTAMPTZ,
    -- 元数据
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    last_active_at TIMESTAMPTZ DEFAULT NOW(),
    -- 设置
    preferred_language TEXT DEFAULT 'zh-CN',
    theme TEXT DEFAULT 'light',
    CONSTRAINT valid_guest CHECK (
        (
            is_guest = true
            AND guest_expires_at IS NOT NULL
        )
        OR (is_guest = false)
    )
);
-- ============================================
-- 课程模块表 (Course Modules)
-- ============================================
CREATE TABLE IF NOT EXISTS course_modules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    order_index INTEGER NOT NULL,
    -- 课程分类
    category TEXT NOT NULL CHECK (
        category IN ('html5', 'css', 'javascript', 'dom', 'project')
    ),
    difficulty TEXT NOT NULL CHECK (
        difficulty IN ('beginner', 'intermediate', 'advanced')
    ),
    -- 解锁条件
    required_level INTEGER DEFAULT 1,
    required_xp INTEGER DEFAULT 0,
    required_module_id UUID REFERENCES course_modules(id),
    -- 元数据
    is_published BOOLEAN DEFAULT true,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
-- ============================================
-- 关卡/任务表 (Lessons/Quests)
-- ============================================
CREATE TABLE IF NOT EXISTS lessons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    module_id UUID NOT NULL REFERENCES course_modules(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL,
    -- 任务内容
    content JSONB,
    -- 包含说明、提示、示例代码等
    task_type TEXT NOT NULL CHECK (
        task_type IN ('code', 'quiz', 'challenge', 'boss')
    ),
    -- 代码相关
    starter_code_html TEXT,
    starter_code_css TEXT,
    starter_code_js TEXT,
    solution_code_html TEXT,
    solution_code_css TEXT,
    solution_code_js TEXT,
    -- 验证规则
    validation_rules JSONB,
    -- AI 验证规则或测试用例
    -- 奖励
    xp_reward INTEGER DEFAULT 10,
    coin_reward INTEGER DEFAULT 5,
    -- 元数据
    estimated_time INTEGER,
    -- 分钟
    is_published BOOLEAN DEFAULT true,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
-- ============================================
-- 用户进度表 (User Progress)
-- ============================================
CREATE TABLE IF NOT EXISTS user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    -- 进度状态
    status TEXT NOT NULL DEFAULT 'not_started' CHECK (
        status IN (
            'not_started',
            'in_progress',
            'completed',
            'failed'
        )
    ),
    -- 代码保存
    saved_code_html TEXT,
    saved_code_css TEXT,
    saved_code_js TEXT,
    -- 完成信息
    attempts INTEGER DEFAULT 0,
    completed_at TIMESTAMPTZ,
    time_spent INTEGER DEFAULT 0,
    -- 秒
    -- AI 反馈
    ai_feedback JSONB,
    score INTEGER,
    -- 0-100
    -- 元数据
    started_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, lesson_id)
);
-- ============================================
-- 成就表 (Achievements)
-- ============================================
CREATE TABLE IF NOT EXISTS achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    badge_color TEXT,
    -- 成就类型
    achievement_type TEXT NOT NULL CHECK (
        achievement_type IN (
            'first_lesson',
            'streak',
            'perfect_score',
            'speed',
            'explorer',
            'master',
            'special'
        )
    ),
    -- 触发条件
    trigger_condition JSONB,
    -- 条件规则
    -- 奖励
    xp_reward INTEGER DEFAULT 0,
    coin_reward INTEGER DEFAULT 0,
    -- 稀有度
    rarity TEXT DEFAULT 'common' CHECK (
        rarity IN ('common', 'rare', 'epic', 'legendary')
    ),
    is_hidden BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
-- ============================================
-- 用户成就表 (User Achievements)
-- ============================================
CREATE TABLE IF NOT EXISTS user_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    achievement_id UUID NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMPTZ DEFAULT NOW(),
    progress INTEGER DEFAULT 0,
    -- 进度百分比
    UNIQUE(user_id, achievement_id)
);
-- ============================================
-- 用户作品表 (User Projects)
-- ============================================
CREATE TABLE IF NOT EXISTS user_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    thumbnail_url TEXT,
    -- 代码
    html_code TEXT NOT NULL,
    css_code TEXT,
    js_code TEXT,
    -- 社区互动
    likes_count INTEGER DEFAULT 0,
    views_count INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT false,
    is_public BOOLEAN DEFAULT true,
    -- AI 评价
    ai_review JSONB,
    ai_score INTEGER,
    -- 0-100
    -- 元数据
    tags TEXT [],
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
-- ============================================
-- 作品点赞表 (Project Likes)
-- ============================================
CREATE TABLE IF NOT EXISTS project_likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES user_projects(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, project_id)
);
-- ============================================
-- 作品评论表 (Project Comments)
-- ============================================
CREATE TABLE IF NOT EXISTS project_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES user_projects(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
-- ============================================
-- 学习统计表 (Learning Stats)
-- ============================================
CREATE TABLE IF NOT EXISTS learning_stats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    lessons_completed INTEGER DEFAULT 0,
    time_spent INTEGER DEFAULT 0,
    -- 秒
    xp_earned INTEGER DEFAULT 0,
    coins_earned INTEGER DEFAULT 0,
    streak_days INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, date)
);
-- ============================================
-- AI 对话历史表 (AI Chat History)
-- ============================================
CREATE TABLE IF NOT EXISTS ai_chat_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id UUID REFERENCES lessons(id) ON DELETE
    SET NULL,
        message TEXT NOT NULL,
        response TEXT NOT NULL,
        -- AI 元数据
        ai_provider TEXT DEFAULT 'deepseek',
        tokens_used INTEGER,
        created_at TIMESTAMPTZ DEFAULT NOW()
);
-- ============================================
-- 排行榜视图 (Leaderboard Views)
-- ============================================
CREATE OR REPLACE VIEW leaderboard_by_xp AS
SELECT u.id,
    u.username,
    u.display_name,
    u.avatar_url,
    u.level,
    u.total_xp,
    RANK() OVER (
        ORDER BY u.total_xp DESC
    ) as rank
FROM users u
WHERE u.is_guest = false
ORDER BY u.total_xp DESC
LIMIT 100;
CREATE OR REPLACE VIEW leaderboard_by_projects AS
SELECT u.id,
    u.username,
    u.display_name,
    u.avatar_url,
    COUNT(p.id) as project_count,
    SUM(p.likes_count) as total_likes,
    RANK() OVER (
        ORDER BY COUNT(p.id) DESC,
            SUM(p.likes_count) DESC
    ) as rank
FROM users u
    LEFT JOIN user_projects p ON u.id = p.user_id
    AND p.is_public = true
WHERE u.is_guest = false
GROUP BY u.id,
    u.username,
    u.display_name,
    u.avatar_url
ORDER BY project_count DESC,
    total_likes DESC
LIMIT 100;
-- ============================================
-- 触发器：更新 updated_at
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column() RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = NOW();
RETURN NEW;
END;
$$ language 'plpgsql';
CREATE TRIGGER update_users_updated_at BEFORE
UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_course_modules_updated_at BEFORE
UPDATE ON course_modules FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_lessons_updated_at BEFORE
UPDATE ON lessons FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_progress_updated_at BEFORE
UPDATE ON user_progress FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_projects_updated_at BEFORE
UPDATE ON user_projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
-- ============================================
-- 索引优化
-- ============================================
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_user_type ON users(user_type);
CREATE INDEX idx_users_is_guest ON users(is_guest);
CREATE INDEX idx_course_modules_category ON course_modules(category);
CREATE INDEX idx_course_modules_order ON course_modules(order_index);
CREATE INDEX idx_lessons_module_id ON lessons(module_id);
CREATE INDEX idx_lessons_order ON lessons(order_index);
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_lesson_id ON user_progress(lesson_id);
CREATE INDEX idx_user_progress_status ON user_progress(status);
CREATE INDEX idx_user_achievements_user_id ON user_achievements(user_id);
CREATE INDEX idx_user_projects_user_id ON user_projects(user_id);
CREATE INDEX idx_user_projects_is_public ON user_projects(is_public);
CREATE INDEX idx_user_projects_is_featured ON user_projects(is_featured);
CREATE INDEX idx_learning_stats_user_id ON learning_stats(user_id);
CREATE INDEX idx_learning_stats_date ON learning_stats(date);
CREATE INDEX idx_ai_chat_history_user_id ON ai_chat_history(user_id);
-- ============================================
-- Row Level Security (RLS) 策略
-- ============================================
-- 启用 RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_chat_history ENABLE ROW LEVEL SECURITY;
-- 用户只能查看和更新自己的数据
CREATE POLICY "Users can view own data" ON users FOR
SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own data" ON users FOR
UPDATE USING (auth.uid() = id);
-- 用户进度策略
CREATE POLICY "Users can view own progress" ON user_progress FOR
SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own progress" ON user_progress FOR
INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own progress" ON user_progress FOR
UPDATE USING (auth.uid() = user_id);
-- 作品策略
CREATE POLICY "Users can view public projects" ON user_projects FOR
SELECT USING (
        is_public = true
        OR auth.uid() = user_id
    );
CREATE POLICY "Users can manage own projects" ON user_projects FOR ALL USING (auth.uid() = user_id);
-- 课程和关卡公开可见
CREATE POLICY "Course modules are publicly readable" ON course_modules FOR
SELECT USING (is_published = true);
CREATE POLICY "Lessons are publicly readable" ON lessons FOR
SELECT USING (is_published = true);