# 🚀 GameCode Lab - 三步启动

## 第一次使用？从这里开始！

---

## 📌 前置要求

- ✅ Node.js 18+ 已安装
- ✅ npm 或 pnpm 已安装
- ✅ Supabase 账号已创建

---

## 🎯 快速启动三步走

### 第 1 步：初始化数据库 (⏱️ 5 分钟)

**重要：** 这是最关键的一步！

1. **打开 Supabase**

   - 访问：https://app.supabase.com
   - 找到项目：`zzyueuweeoakopuuwfau`

2. **执行 SQL 脚本**

   **方式 A：在 Supabase Dashboard**

   ```
   进入 SQL Editor → New Query

   第一个查询：
   - 复制 supabase/schema.sql 的内容
   - 粘贴并运行
   - 等待 "Success"

   第二个查询：
   - 复制 scripts/init-database.sql 的内容
   - 粘贴并运行
   - 等待 "Success"
   ```

   **方式 B：使用 Supabase CLI（如果已安装）**

   ```bash
   supabase db push
   ```

3. **验证数据**
   - 进入 Table Editor
   - 确认表已创建：users, course_modules, lessons, achievements
   - achievements 表应该有 12 条记录

---

### 第 2 步：启动开发服务器 (⏱️ 1 分钟)

```bash
npm install    # 如果还没安装依赖
npm run dev    # 启动服务器
```

**期望输出：**

```
🚀 astro  v5.5.3 started in 234ms

  ┃ Local    http://localhost:4321/
  ┃ Network  use --host to expose
```

---

### 第 3 步：打开浏览器 (⏱️ 1 分钟)

访问：**http://localhost:4321**

你应该看到：

- ✅ 精美的首页
- ✅ 导航栏
- ✅ "免费试用 30 天"按钮

---

## 🎮 第一次体验

### 1. 创建游客账号

1. 点击"免费试用 30 天"
2. 在弹窗中点击"游客体验（免费试用 30 天）"
3. 系统自动创建账号并登录

### 2. 开始学习

1. 点击"学习路径"
2. 选择"HTML5 基础"
3. 点击"开始学习"
4. 进入第一个编程关卡

### 3. 编写代码

1. 在左侧阅读任务说明
2. 在右侧代码编辑器输入代码
3. 实时预览在右下方显示
4. 点击"提交答案"获得 AI 评分

### 4. 与 AI 对话

1. 点击"AI 助教"按钮
2. 输入问题，如："如何创建一个标题？"
3. AI 会给你详细的解答

---

## ❓ 遇到问题？

### 问题：页面空白

**原因：** 数据库未初始化

**解决：** 返回第 1 步，执行 SQL 脚本

---

### 问题：AI 不响应

**原因：** API Key 可能无效

**解决：**

1. 检查控制台错误（按 F12）
2. 查看 `src/config/env.ts` 中的 API Keys
3. 至少确保一个 AI 提供商的 Key 有效

**测试 DeepSeek API：**

```bash
curl -X POST https://api.deepseek.com/v1/chat/completions \
  -H "Authorization: Bearer sk-6d326d3e272045868de050be8ddd698f" \
  -H "Content-Type: application/json" \
  -d '{"model":"deepseek-chat","messages":[{"role":"user","content":"Hello"}]}'
```

---

### 问题：端口被占用

**错误：** `Port 4321 is already in use`

**解决：**

```bash
# Windows
netstat -ano | findstr :4321
taskkill /PID <进程ID> /F

# Mac/Linux
lsof -ti:4321 | xargs kill -9

# 或使用其他端口
npm run dev -- --port 3000
```

---

## 📚 更多信息

详细文档：

- 📖 **README.md** - 完整项目文档
- ⚡ **QUICKSTART.md** - 快速启动指南
- ✅ **CHECKLIST.md** - 功能测试清单
- 📊 **PROJECT_SUMMARY.md** - 项目总结
- 🚀 **DEPLOYMENT.md** - 部署指南

---

## 🎯 接下来做什么？

完成启动后，你可以：

1. **学习课程** - 完成所有 HTML5 课程
2. **创建作品** - 编写自己的网页项目
3. **查看排行榜** - 与其他学习者竞技
4. **自定义课程** - 编辑 `src/data/courses.ts`
5. **部署上线** - 参考 `DEPLOYMENT.md`

---

## 💡 小贴士

- 使用 Chrome 或 Edge 浏览器获得最佳体验
- 保持浏览器控制台打开（F12）以便调试
- 游客账号有 30 天试用期
- 完成关卡可以获得经验值和金币
- AI 助教全天候为你服务

---

## 🎉 开始你的编程之旅！

**准备好了吗？**

```bash
npm run dev
```

然后访问：**http://localhost:4321**

**祝你学习愉快！** 🚀

---

**需要帮助？** 查看 `README.md` 或在项目中搜索相关文档。
