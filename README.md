# GameCode Lab - 游戏化 HTML5 编程教育平台

🎮 基于 **Astro + Supabase + DeepSeek AI** 的智能编程学习系统

## 项目简介

GameCode Lab 是一个完全游戏化的在线编程学习平台，让零基础用户通过任务闯关、AI 实时反馈、积分与成就机制，系统掌握 HTML5、CSS、JavaScript 等 Web 开发技能。

### 核心特性

- 🎯 **游戏化学习体验** - 等级系统、经验值、金币、成就徽章
- 🤖 **AI 智能助教** - DeepSeek 驱动的代码讲解、纠错和学习建议
- 💻 **实时代码环境** - 浏览器内置 Monaco 编辑器，即时预览
- 🏆 **排行榜竞技** - 全球学习者实时排名
- 🎨 **作品展示社区** - 分享创作，互相学习
- 🆓 **游客试用** - 30 天免费体验所有功能

## 技术栈

- **前端框架**: Astro 5 + React 18 + TypeScript
- **UI 库**: Tailwind CSS + Framer Motion + Lucide Icons
- **状态管理**: Zustand
- **数据库**: Supabase (PostgreSQL)
- **AI 引擎**: DeepSeek API (支持多个 AI 提供商备用)
- **代码编辑器**: Monaco Editor
- **部署**: Netlify

## 快速开始

### 1. 环境要求

- Node.js 18+
- npm 或 pnpm

### 2. 克隆项目

```bash
git clone <repository-url>
cd codegameaps
```

### 3. 安装依赖

```bash
npm install
```

### 4. 配置环境变量

创建 `.env` 文件（可参考 `.env.example`）：

```env
# Supabase Configuration
PUBLIC_SUPABASE_URL=your_supabase_url
PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# AI API Keys (至少配置一个)
DEEPSEEK_API_KEY=your_deepseek_key
GLM_API_KEY=your_glm_key
MOONSHOT_API_KEY=your_moonshot_key
```

或者直接使用 `src/config/env.ts` 中的默认配置（已包含提供的 API keys）。

### 5. 初始化数据库

1. 在 Supabase 控制台创建新项目
2. 在 SQL Editor 中运行 `supabase/schema.sql`
3. 运行 `scripts/init-database.sql` 插入初始数据

### 6. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:4321`

## 项目结构

```
codegameaps/
├── src/
│   ├── components/          # React 组件
│   │   ├── Auth/           # 认证相关组件
│   │   ├── CodeEditor/     # 代码编辑器
│   │   ├── GameUI/         # 游戏化 UI 组件
│   │   └── Pages/          # 页面组件
│   ├── config/             # 配置文件
│   │   └── env.ts          # 环境变量配置
│   ├── data/               # 静态数据
│   │   └── courses.ts      # 课程数据
│   ├── layouts/            # Astro 布局
│   ├── lib/                # 工具库
│   │   ├── ai/            # AI 服务
│   │   ├── auth.ts        # 认证逻辑
│   │   ├── supabase.ts    # Supabase 客户端
│   │   └── database.types.ts  # 数据库类型
│   ├── pages/              # Astro 页面路由
│   │   ├── api/           # API 路由
│   │   ├── index.astro    # 首页
│   │   ├── learn.astro    # 学习路径
│   │   ├── lesson/[id].astro  # 关卡页面
│   │   ├── projects.astro # 作品展示
│   │   ├── leaderboard.astro  # 排行榜
│   │   └── profile.astro  # 个人中心
│   ├── store/              # Zustand 状态管理
│   │   ├── userStore.ts   # 用户状态
│   │   ├── gameStore.ts   # 游戏化系统
│   │   └── editorStore.ts # 编辑器状态
│   └── styles/             # 全局样式
├── supabase/
│   └── schema.sql          # 数据库 Schema
├── scripts/
│   └── init-database.sql   # 初始化数据
├── astro.config.mjs        # Astro 配置
├── package.json
└── README.md
```

## 主要功能模块

### 1. 用户系统

- ✅ 游客试用（30 天免费体验）
- ✅ 邮箱注册/登录
- ✅ OAuth 第三方登录（Google、GitHub）
- ✅ 游客转正式用户

### 2. 课程系统

- ✅ HTML5 基础课程
- ✅ CSS 样式课程
- ✅ JavaScript 基础课程
- ✅ DOM 操作课程
- ✅ 实战项目课程

### 3. 游戏化系统

- ✅ 等级和经验值
- ✅ 金币系统
- ✅ 成就徽章（普通、稀有、史诗、传说）
- ✅ 连续学习记录
- ✅ 排行榜

### 4. AI 助教

- ✅ 代码分析和评分
- ✅ 实时代码讲解
- ✅ 错误检测和修复建议
- ✅ 自然语言对话
- ✅ 自动切换 AI 提供商

### 5. 在线编辑器

- ✅ Monaco Editor 集成
- ✅ HTML/CSS/JS 三栏编辑
- ✅ 实时预览
- ✅ 控制台输出捕获

### 6. 社区功能

- ✅ 作品发布和展示
- ✅ 作品点赞和浏览
- ✅ 作品评论
- ✅ AI 作品评分

## 数据库设计

### 核心表

- `users` - 用户信息（包含游戏化属性）
- `course_modules` - 课程模块
- `lessons` - 关卡/任务
- `user_progress` - 用户学习进度
- `achievements` - 成就定义
- `user_achievements` - 用户解锁的成就
- `user_projects` - 用户作品
- `project_likes` - 作品点赞
- `project_comments` - 作品评论
- `learning_stats` - 学习统计
- `ai_chat_history` - AI 对话历史

## API 端点

### AI 相关

- `POST /api/ai/chat` - AI 对话
- `POST /api/ai/analyze-code` - 代码分析
- `POST /api/ai/explain-code` - 代码讲解

### 项目相关

- `GET /api/projects/[id]` - 获取项目详情
- `POST /api/projects/like` - 点赞/取消点赞
- `POST /api/projects/save` - 保存项目

## 部署

### Netlify 部署

1. 连接 GitHub 仓库
2. 设置构建命令：`npm run build`
3. 设置发布目录：`dist`
4. 添加环境变量
5. 部署

### Supabase 设置

1. 创建 Supabase 项目
2. 运行数据库迁移脚本
3. 配置 RLS 策略
4. 获取 API Keys

## AI 提供商配置

系统支持多个 AI 提供商自动切换：

1. **DeepSeek** (主要)
2. **GLM (智谱)**
3. **Moonshot (月之暗面)**
4. **Tongyi (通义千问)**
5. **Tencent (腾讯混元)**
6. **其他**

当一个提供商失败时，系统会自动切换到下一个可用的提供商。

## 开发指南

### 添加新课程

1. 在 `src/data/courses.ts` 中添加课程数据
2. 定义关卡的起始代码和解决方案
3. 设置奖励（XP 和金币）

### 添加新成就

1. 在数据库 `achievements` 表中添加记录
2. 在相应的业务逻辑中触发成就解锁

### 自定义 AI 提示词

修改 `src/lib/ai/index.ts` 中的 system prompt 来调整 AI 行为。

## 常见问题

### Q: 如何重置数据库？

A: 在 Supabase SQL Editor 中删除所有表，然后重新运行 schema.sql。

### Q: AI 响应很慢怎么办？

A: 检查网络连接，或尝试切换到其他 AI 提供商。

### Q: 游客账号过期后数据会丢失吗？

A: 不会。游客可以随时升级为正式用户，数据会保留。

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 联系方式

- 项目主页: [GitHub Repository]
- 问题反馈: [Issues]

---

**© 2025 GameCode Lab** | Powered by Astro + Supabase + DeepSeek AI
