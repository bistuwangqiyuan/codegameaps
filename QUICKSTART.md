# GameCode Lab - 快速启动指南 🚀

## 🎯 项目状态

✅ **项目已完成！** 所有核心功能已实现并可运行。

## 📋 第一次使用必读

### 步骤 1: 初始化 Supabase 数据库

这是**最重要**的步骤！必须先完成数据库设置。

1. **访问你的 Supabase 项目**

   - URL: https://zzyueuweeoakopuuwfau.supabase.co
   - 登录 [Supabase Dashboard](https://app.supabase.com)

2. **执行数据库 Schema**

   - 进入 `SQL Editor`
   - 点击 `New Query`
   - 复制 `supabase/schema.sql` 的全部内容
   - 粘贴并点击 `Run` 执行
   - 等待显示 "Success"

3. **插入初始数据**
   - 再次点击 `New Query`
   - 复制 `scripts/init-database.sql` 的全部内容
   - 粘贴并点击 `Run` 执行
   - 这将创建课程、成就等初始数据

### 步骤 2: 启动开发服务器

```bash
# 如果已经在运行，跳过此步骤
npm run dev
```

服务器将在 `http://localhost:4321` 启动

### 步骤 3: 开始体验

打开浏览器访问: **http://localhost:4321**

## 🎮 功能测试清单

### 1. 首页体验

- [ ] 首页加载成功
- [ ] 导航栏显示正常
- [ ] 点击"免费试用 30 天"按钮

### 2. 游客注册

- [ ] 登录弹窗出现
- [ ] 点击"游客体验（免费试用 30 天）"
- [ ] 自动创建游客账号
- [ ] 跳转到学习路径页面

### 3. 学习路径

- [ ] 显示 5 个课程模块
- [ ] 查看等级和经验值进度条
- [ ] 点击"开始学习"进入第一个关卡

### 4. 编程关卡

- [ ] 代码编辑器加载成功
- [ ] HTML/CSS/JS 三个标签切换正常
- [ ] 右侧预览窗口显示
- [ ] 输入代码可以实时预览
- [ ] 点击"提交答案"按钮
- [ ] AI 评分反馈显示

### 5. AI 助教

- [ ] 点击"AI 助教"按钮
- [ ] 输入框出现
- [ ] 发送问题给 AI
- [ ] AI 回复显示（需要有效的 API Key）

### 6. 其他功能

- [ ] 访问"作品展示"页面
- [ ] 访问"排行榜"页面
- [ ] 访问"个人中心"页面

## ⚠️ 常见问题解决

### 问题 1: 开发服务器无法启动

**错误**: `Port 4321 is already in use`

**解决**:

```bash
# Windows
netstat -ano | findstr :4321
taskkill /PID <进程ID> /F

# 或者换个端口
npm run dev -- --port 3000
```

### 问题 2: 数据库连接失败

**错误**: `Failed to connect to Supabase`

**检查**:

1. 确认已执行 `supabase/schema.sql`
2. 检查 `src/config/env.ts` 中的 Supabase URL 和 API Key
3. 确认 Supabase 项目在线

### 问题 3: AI 不响应

**错误**: `AI service failed`

**解决**:

1. 检查至少一个 AI API Key 是否有效
2. 打开浏览器控制台查看详细错误
3. 尝试切换到其他 AI 提供商
4. 检查网络连接

**验证 API Key**:

```bash
# 测试 DeepSeek API
curl -X POST https://api.deepseek.com/v1/chat/completions \
  -H "Authorization: Bearer sk-6d326d3e272045868de050be8ddd698f" \
  -H "Content-Type: application/json" \
  -d '{"model":"deepseek-chat","messages":[{"role":"user","content":"Hello"}]}'
```

### 问题 4: 页面空白

**解决**:

1. 打开浏览器开发者工具（F12）
2. 查看 Console 标签的错误信息
3. 确认所有依赖已安装：`npm install`
4. 清除缓存后刷新

### 问题 5: TypeScript 编译错误

**解决**:

```bash
# 检查类型错误
npx tsc --noEmit

# 如果有错误，查看具体文件和行号
# 通常可以先忽略继续开发
```

## 🔧 开发命令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 检查代码
npx tsc --noEmit
```

## 📊 项目结构速览

```
src/
├── components/          # React 组件
│   ├── Auth/           # 登录注册
│   ├── CodeEditor/     # 代码编辑器
│   ├── GameUI/         # 游戏化组件
│   └── Pages/          # 页面组件
├── config/
│   └── env.ts          # 环境配置（已含API Keys）
├── data/
│   └── courses.ts      # 课程数据
├── lib/
│   ├── ai/            # AI 服务
│   ├── auth.ts        # 认证逻辑
│   └── supabase.ts    # 数据库客户端
├── pages/              # Astro 路由
│   ├── api/           # API 端点
│   ├── index.astro    # 首页
│   ├── learn.astro    # 学习路径
│   └── lesson/[id].astro  # 关卡页面
└── store/              # 状态管理
    ├── userStore.ts   # 用户状态
    ├── gameStore.ts   # 游戏化数据
    └── editorStore.ts # 编辑器状态
```

## 🎨 自定义配置

### 修改 AI 提示词

编辑 `src/lib/ai/index.ts` 中的 system prompt：

```typescript
{
  role: 'system',
  content: `你是 CodeMentor DS，一个专业的编程教育 AI 助手...`
}
```

### 添加新课程

编辑 `src/data/courses.ts`：

```typescript
{
  id: 'new-course',
  title: '新课程',
  description: '课程描述',
  lessons: [
    {
      id: 'lesson-1',
      title: '第一课',
      starter_code_html: '起始代码',
      solution_code_html: '参考答案',
      xp_reward: 100,
      coin_reward: 20
    }
  ]
}
```

### 修改主题颜色

编辑 `src/styles/globals.css` 或直接在组件中使用 Tailwind 类名。

## 📱 访问地址

- **开发环境**: http://localhost:4321
- **Supabase Dashboard**: https://app.supabase.com/project/zzyueuweeoakopuuwfau
- **部署后**: 你的 Netlify 域名

## 🚀 部署到生产环境

### 快速部署到 Netlify

1. **推送到 GitHub**

```bash
git add .
git commit -m "feat: GameCode Lab v1.0"
git push origin main
```

2. **在 Netlify 导入项目**

   - 访问 https://app.netlify.com
   - 点击 "Add new site" → "Import an existing project"
   - 选择 GitHub 仓库
   - 构建命令: `npm run build`
   - 发布目录: `dist`

3. **配置环境变量**
   在 Netlify 中添加以下环境变量（参考 `src/config/env.ts`）

4. **部署完成**
   获得免费 HTTPS 域名

详细步骤请查看 `DEPLOYMENT.md`

## 💡 使用技巧

### 1. 快速测试 AI 功能

直接在浏览器控制台：

```javascript
fetch('/api/ai/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: 'Hello AI!',
    conversationHistory: []
  })
})
  .then((r) => r.json())
  .then(console.log);
```

### 2. 查看数据库数据

在 Supabase Dashboard 的 Table Editor 中直接查看和编辑数据。

### 3. 调试代码编辑器

打开关卡页面，按 F12 查看 iframe 中的预览页面。

### 4. 测试不同用户角色

在数据库中手动修改 `users.user_type` 字段为 'student'、'teacher' 或 'admin'。

## 📚 相关文档

- **完整文档**: `README.md`
- **部署指南**: `DEPLOYMENT.md`
- **数据库 Schema**: `supabase/schema.sql`
- **初始化数据**: `scripts/init-database.sql`

## 🆘 需要帮助？

如果遇到问题：

1. 检查浏览器控制台的错误信息
2. 查看终端的错误日志
3. 确认数据库已正确初始化
4. 验证 API Keys 是否有效
5. 查阅 `README.md` 的故障排查部分

## ✨ 下一步

1. ✅ 完成数据库初始化
2. ✅ 启动开发服务器
3. 🎮 体验游客注册和学习流程
4. 🎨 自定义 UI 和课程内容
5. 🚀 部署到 Netlify

---

**开始你的编程教育之旅！** 🎓

如有任何问题，随时询问！
