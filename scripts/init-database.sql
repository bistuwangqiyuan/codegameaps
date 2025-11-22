-- 数据库初始化脚本 - 插入示例数据
-- 注意：在 Supabase 控制台的 SQL Editor 中运行此脚本
-- 插入示例成就
INSERT INTO achievements (
        title,
        description,
        icon,
        achievement_type,
        xp_reward,
        coin_reward,
        rarity
    )
VALUES (
        '初次尝试',
        '完成第一个编程任务',
        '🎯',
        'first_lesson',
        50,
        10,
        'common'
    ),
    (
        '连续学习者',
        '连续 7 天学习编程',
        '🔥',
        'streak',
        200,
        40,
        'rare'
    ),
    (
        '完美主义',
        '以满分完成 10 个关卡',
        '⭐',
        'perfect_score',
        300,
        60,
        'epic'
    ),
    (
        '闪电侠',
        '在 5 分钟内完成一个关卡',
        '⚡',
        'speed',
        150,
        30,
        'rare'
    ),
    (
        '探索者',
        '完成所有基础课程模块',
        '🗺️',
        'explorer',
        500,
        100,
        'epic'
    ),
    (
        '编程大师',
        '达到 10 级',
        '👑',
        'master',
        1000,
        200,
        'legendary'
    ),
    (
        'HTML 入门',
        '完成所有 HTML5 基础关卡',
        '📄',
        'master',
        200,
        40,
        'rare'
    ),
    (
        'CSS 艺术家',
        '完成所有 CSS 样式关卡',
        '🎨',
        'master',
        250,
        50,
        'rare'
    ),
    (
        'JS 忍者',
        '完成所有 JavaScript 基础关卡',
        '⚡',
        'master',
        300,
        60,
        'epic'
    ),
    (
        '社区之星',
        '获得 100 个点赞',
        '⭐',
        'special',
        500,
        100,
        'epic'
    ),
    (
        '多产作家',
        '创建 10 个公开作品',
        '📝',
        'special',
        400,
        80,
        'rare'
    ),
    (
        '新手上路',
        '注册并完成个人资料',
        '👋',
        'first_lesson',
        20,
        5,
        'common'
    );
-- 插入课程模块（不指定 id，让数据库自动生成 UUID）
INSERT INTO course_modules (
        title,
        description,
        icon,
        category,
        difficulty,
        order_index,
        required_level,
        is_published
    )
VALUES (
        'HTML5 基础',
        '学习 HTML5 的基本标签和结构，构建你的第一个网页',
        '📄',
        'html5',
        'beginner',
        1,
        1,
        true
    ),
    (
        'CSS 样式',
        '用 CSS 美化你的网页，学习颜色、字体和布局',
        '🎨',
        'css',
        'beginner',
        2,
        2,
        true
    ),
    (
        'JavaScript 基础',
        '为网页添加交互性，学习变量、函数和事件',
        '⚡',
        'javascript',
        'intermediate',
        3,
        3,
        true
    ),
    (
        'DOM 操作',
        '动态创建和修改网页元素',
        '🔧',
        'dom',
        'intermediate',
        4,
        5,
        true
    ),
    (
        '迷你项目',
        '综合运用所学知识完成实战项目',
        '🎮',
        'project',
        'advanced',
        5,
        8,
        true
    );
-- 提示：关卡数据可以通过应用程序的管理界面添加，或者参考 src/data/courses.ts 中的数据结构
-- 创建管理员用户（请在实际使用时修改）
-- INSERT INTO users (email, username, display_name, user_type, level, experience, coins)
-- VALUES ('admin@gamecodelab.com', 'admin', 'Administrator', 'admin', 10, 10000, 5000);
COMMIT;