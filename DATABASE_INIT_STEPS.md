# 🗄️ 数据库初始化 - 快速指南

## ✅ 环境变量已配置完成

所有 8 个环境变量已成功添加到 Netlify！

## 🚀 现在只需完成数据库初始化

### 方法 1：使用 Supabase SQL Editor（推荐）

#### 步骤 1: 打开 Supabase SQL Editor

访问：https://supabase.com/dashboard/project/uekevmbejvmiziqccwsh/sql/new

#### 步骤 2: 执行架构 SQL

1. 在项目中打开 `supabase/schema.sql` 文件
2. 复制全部内容（373 行）
3. 粘贴到 SQL Editor 中
4. 点击 "Run" 或按 Ctrl+Enter 执行

这将创建：

- ✅ 所有数据库表
- ✅ 索引
- ✅ 触发器
- ✅ 视图
- ✅ RLS 安全策略

#### 步骤 3: 执行初始数据 SQL

1. 在项目中打开 `scripts/init-database.sql` 文件
2. 复制全部内容（192 行）
3. 粘贴到 SQL Editor 中
4. 点击 "Run" 或按 Ctrl+Enter 执行

这将插入：

- ✅ 12 个预设成就
- ✅ 5 个课程模块（HTML5、CSS、JavaScript、DOM、项目）

### 方法 2：使用命令行（如果您有 psql）

如果您的电脑上安装了 PostgreSQL 客户端工具 psql：

```bash
# 执行架构
psql "postgresql://postgres.uekevmbejvmiziqccwsh:Zlf6a.MK,xPD6nz@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres" -f supabase/schema.sql

# 执行初始数据
psql "postgresql://postgres.uekevmbejvmiziqccwsh:Zlf6a.MK,xPD6nz@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres" -f scripts/init-database.sql
```

## ✨ 初始化完成后

访问您的网站测试功能：

### 1. 主页

https://codegameaps.netlify.app

### 2. 测试注册/登录

- 尝试注册新账号
- 或者使用游客模式试用

### 3. 查看学习路径

https://codegameaps.netlify.app/learn

- 应该显示 5 个课程模块

### 4. 进入任意关卡

- 测试代码编辑器
- 尝试与 AI 助手对话

### 5. 查看排行榜

https://codegameaps.netlify.app/leaderboard

### 6. 查看个人中心

https://codegameaps.netlify.app/profile

## 📊 数据库结构概览

初始化后，您将拥有以下数据库表：

### 核心表

- `users` - 用户信息（含游客支持）
- `course_modules` - 课程模块
- `lessons` - 关卡/任务
- `user_progress` - 用户学习进度

### 游戏化

- `achievements` - 成就定义
- `user_achievements` - 用户成就
- `learning_stats` - 学习统计

### 社区

- `user_projects` - 用户作品
- `project_likes` - 作品点赞
- `project_comments` - 作品评论

### AI

- `ai_chat_history` - AI 对话历史

### 视图

- `leaderboard_by_xp` - XP 排行榜
- `leaderboard_by_projects` - 作品排行榜

## 🔐 安全性

所有敏感表都已启用 Row Level Security (RLS)：

- 用户只能查看和修改自己的数据
- 公开内容对所有人可见
- 课程和关卡对所有人只读

## 🆘 遇到问题？

### SQL 执行错误

- 确保按顺序执行（先 schema.sql，再 init-database.sql）
- 检查 Supabase 项目 URL 是否正确
- 确认您有项目的管理员权限

### 网站无法访问数据库

- 检查 Netlify 环境变量是否正确设置
- 重新部署 Netlify 项目以使环境变量生效

### 表已存在错误

如果遇到 "table already exists" 错误，说明数据库已初始化，无需重复执行。

---

## 🎉 完成后

恭喜！您的 GameCode Lab 平台已完全配置完成！

**下一步：**

1. 创建您的第一个账号
2. 体验学习路径
3. 尝试编写代码并获得 AI 反馈
4. 创建并分享您的作品

**平台功能：**

- ✅ 完整的用户认证系统
- ✅ 游戏化学习体验
- ✅ AI 辅助编程教学
- ✅ 社区作品分享
- ✅ 成就和排行榜系统

祝您使用愉快！🚀
