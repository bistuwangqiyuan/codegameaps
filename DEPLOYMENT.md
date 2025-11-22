# GameCode Lab - 部署指南

本文档详细说明如何将 GameCode Lab 部署到生产环境。

## 部署前准备

### 1. Supabase 设置

#### 创建项目

1. 访问 [Supabase](https://supabase.com) 并登录
2. 点击 "New Project"
3. 输入项目名称、数据库密码
4. 选择区域（建议选择离用户最近的区域）
5. 等待项目创建完成

#### 运行数据库迁移

1. 进入项目的 SQL Editor
2. 复制 `supabase/schema.sql` 的内容
3. 粘贴并执行 SQL
4. 复制 `scripts/init-database.sql` 的内容
5. 粘贴并执行 SQL 插入初始数据

#### 配置 RLS 策略

数据库 schema 已包含 RLS（Row Level Security）策略，确保：

- 用户只能访问自己的数据
- 公开内容（课程、作品）可被所有人查看
- 敏感操作需要认证

#### 配置认证

1. 进入 Authentication > Providers
2. 启用 Email 认证
3. 可选：配置 Google OAuth
4. 可选：配置 GitHub OAuth
5. 设置重定向 URL：`https://your-domain.com/auth/callback`

#### 获取 API Keys

1. 进入 Settings > API
2. 复制以下信息：
   - Project URL
   - anon/public key
   - service_role key（保密！）

### 2. AI API Keys 准备

确保至少配置一个 AI 提供商的 API Key：

**推荐：DeepSeek**

- 访问 [DeepSeek 平台](https://platform.deepseek.com)
- 注册并创建 API Key
- 性价比高，响应速度快

**备用：智谱 GLM**

- 访问 [智谱 AI 开放平台](https://open.bigmodel.cn)
- 注册并获取 API Key

**其他可选提供商**

- Moonshot (月之暗面)
- 通义千问 (阿里云)
- 腾讯混元

## Netlify 部署步骤

### 1. 准备 GitHub 仓库

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. 连接 Netlify

1. 访问 [Netlify](https://www.netlify.com) 并登录
2. 点击 "Add new site" > "Import an existing project"
3. 选择 GitHub 并授权
4. 选择你的仓库

### 3. 配置构建设置

**Build settings:**

- Base directory: (留空)
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions` (如果有)

### 4. 设置环境变量

在 Netlify Site settings > Environment variables 中添加：

```env
# Supabase
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# AI API Keys (至少配置一个)
DEEPSEEK_API_KEY=your_deepseek_key
GLM_API_KEY=your_glm_key
MOONSHOT_API_KEY=your_moonshot_key
TONGYI_API_KEY=your_tongyi_key
TENCENT_API_KEY=your_tencent_key

# Application
PUBLIC_APP_NAME=GameCode Lab
PUBLIC_GUEST_TRIAL_DAYS=30
```

### 5. 部署

点击 "Deploy site" 开始部署。

### 6. 配置自定义域名（可选）

1. 进入 Site settings > Domain management
2. 点击 "Add custom domain"
3. 输入你的域名
4. 按照说明配置 DNS 记录
5. 等待 SSL 证书自动配置

## 验证部署

### 1. 功能检查清单

- [ ] 首页正常加载
- [ ] 用户注册/登录功能正常
- [ ] 游客账号创建成功
- [ ] 学习路径页面显示课程
- [ ] 代码编辑器正常工作
- [ ] AI 助教响应正常
- [ ] 代码提交和评分功能正常
- [ ] 作品展示页面正常
- [ ] 排行榜显示数据
- [ ] 个人中心页面正常

### 2. 性能优化

**CDN 配置**

- Netlify 自动提供全球 CDN
- 静态资源自动缓存

**图片优化**

- 使用 WebP 格式
- 启用懒加载
- 压缩图片

**代码分割**

- Astro 自动进行代码分割
- React 组件按需加载

### 3. 监控设置

**Netlify Analytics**

- 启用 Netlify Analytics 查看访问统计

**Supabase Dashboard**

- 监控数据库查询性能
- 查看 API 使用情况
- 监控存储使用

**错误监控（可选）**

- 集成 Sentry 进行错误追踪
- 设置邮件告警

## 环境管理

### 开发环境

```bash
npm run dev
```

使用 `.env` 文件配置本地环境变量。

### 预览环境

Netlify 自动为每个 Pull Request 创建预览部署。

### 生产环境

主分支推送时自动触发生产部署。

## 数据库备份

### 自动备份

Supabase 免费计划包含每日自动备份。

### 手动备份

```sql
-- 导出数据
pg_dump -h db.your-project.supabase.co -U postgres -d postgres > backup.sql

-- 恢复数据
psql -h db.your-project.supabase.co -U postgres -d postgres < backup.sql
```

## 更新部署

### 代码更新

```bash
git add .
git commit -m "Update: description"
git push origin main
```

Netlify 会自动检测并重新部署。

### 数据库迁移

1. 创建迁移 SQL 文件
2. 在 Supabase SQL Editor 中执行
3. 确保向后兼容

### 环境变量更新

1. 在 Netlify 更新环境变量
2. 触发重新部署：Site settings > Build & deploy > Trigger deploy

## 故障排查

### 部署失败

**检查构建日志**

- 查看 Netlify 部署日志
- 确认依赖安装成功
- 检查 TypeScript 编译错误

**常见问题**

- Node 版本不匹配：设置 `.nvmrc` 文件
- 依赖缺失：确认 `package.json` 完整
- 环境变量缺失：检查 Netlify 环境变量配置

### 数据库连接问题

**检查项**

- Supabase URL 正确
- API Keys 有效
- RLS 策略配置正确
- 网络连接正常

### AI 服务不响应

**诊断步骤**

1. 检查 API Key 是否有效
2. 确认 API 额度未超限
3. 尝试切换到备用提供商
4. 查看浏览器控制台错误

## 安全最佳实践

### 1. 环境变量保护

- ❌ 不要将 API Keys 提交到 Git
- ✅ 使用 Netlify 环境变量
- ✅ service_role key 仅在服务端使用

### 2. 数据库安全

- ✅ 启用 RLS 策略
- ✅ 使用参数化查询防止 SQL 注入
- ✅ 定期更新数据库密码

### 3. API 安全

- ✅ 限制 API 调用频率
- ✅ 验证用户输入
- ✅ 使用 HTTPS

### 4. 用户认证

- ✅ 启用邮箱验证
- ✅ 实施密码复杂度要求
- ✅ 支持双因素认证（可选）

## 扩展和优化

### 性能优化

**代码层面**

- 使用 React.memo 减少重渲染
- 实施虚拟滚动处理大列表
- 优化图片和资源加载

**数据库层面**

- 添加必要的索引
- 使用数据库缓存
- 优化复杂查询

### 功能扩展

**未来规划**

- 多语言支持（i18n）
- 移动应用（React Native）
- 更多编程语言课程
- 视频教程集成
- 实时协作编程

## 成本估算

### 免费额度

**Netlify 免费版**

- 100 GB 带宽/月
- 300 分钟构建时间/月
- 自动 SSL 证书

**Supabase 免费版**

- 500 MB 数据库
- 1 GB 文件存储
- 50,000 活跃用户/月

**AI API 成本**

- DeepSeek: 按 token 计费（约 ¥0.001/千 tokens）
- 预计每月成本：¥50-200（取决于使用量）

### 升级建议

当用户量增长时考虑：

- Netlify Pro: $19/月
- Supabase Pro: $25/月
- 增加 AI API 额度

## 技术支持

- 📧 Email: support@gamecodelab.com
- 💬 Discord: [社区链接]
- 📚 文档: [文档网站]
- 🐛 Bug 报告: [GitHub Issues]

---

**祝你部署顺利！🚀**
