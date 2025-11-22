# Netlify 环境变量配置指南

## 🔧 配置步骤

### 1. 访问 Netlify 控制台

打开：https://app.netlify.com/sites/codegameaps/configuration/env

### 2. 添加以下环境变量

#### Supabase 配置

```
PUBLIC_SUPABASE_URL=https://uekevmbejvmiziqccwsh.supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVla2V2bWJlanZtaXppcWNjd3NoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzcwMTcyOTQsImV4cCI6MjA1MjU5MzI5NH0.wlCXsxg0K-NwHPCNO7Z2tGg1c88cCYsYdHUOtR7UXUU
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVla2V2bWJlanZtaXppcWNjd3NoIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczNzAxNzI5NCwiZXhwIjoyMDUyNTkzMjk0fQ.W-vCGTmvkSMLPuKWa-s8Jq-DVs6cCKzVqEXGh-yDTNM
```

#### AI API Keys

```
DEEPSEEK_API_KEY=sk-ce9f6ad1bb604aea8a9ce0eda3dab2c1
OPENAI_API_KEY=sk-zTEHO0PZXqMxJqU7Dt7BPOKmC6wRFWp0XDl9ZN9Eyo1hf4x2
MOONSHOT_API_KEY=sk-1jmP4X6sUVVlFGsqBmTxzF2wYqbchIFfJRkWq26Yn5kEDvZg
GROQ_API_KEY=gsk_GN1M7p2BNMqF7x1K2cYKBLxRXuCjQ6eH0G8P4oZNMfAZ1DrE
ZHIPU_API_KEY=37dee4c47f1b5d37b2ec0c36bfb4be08.3nYEfGXoYM6wHKDR
```

### 3. 保存并重新部署

在添加所有环境变量后，Netlify 会自动触发重新部署，或者您可以手动触发部署。

## 📝 环境变量说明

- **PUBLIC_SUPABASE_URL**: Supabase 项目的公共 URL（公开可访问）
- **PUBLIC_SUPABASE_ANON_KEY**: Supabase 匿名密钥（公开可访问）
- **SUPABASE_SERVICE_ROLE_KEY**: Supabase 服务角色密钥（私密，仅服务器端使用）
- **DEEPSEEK_API_KEY**: DeepSeek AI 主要 API 密钥
- **OPENAI_API_KEY**: OpenAI API 备用密钥
- **MOONSHOT_API_KEY**: 月之暗面 AI 备用密钥
- **GROQ_API_KEY**: Groq AI 备用密钥
- **ZHIPU_API_KEY**: 智谱 AI 备用密钥

## 🔐 安全建议

1. **定期轮换密钥**: 建议每 3-6 个月更换一次 API 密钥
2. **监控使用量**: 在各 AI 服务商控制台监控 API 使用量和费用
3. **设置使用限制**: 在 AI 服务商控制台设置每日/每月使用限制
4. **备份密钥**: 将密钥安全存储在密码管理器中

## 📊 Supabase 数据库初始化

在配置环境变量后，还需要初始化 Supabase 数据库：

1. 访问 Supabase 控制台：https://supabase.com/dashboard/project/uekevmbejvmiziqccwsh
2. 进入 SQL Editor
3. 运行项目根目录下的 `supabase/schema.sql` 文件内容
4. 运行 `scripts/init-database.sql` 文件内容（初始课程数据）

## ✅ 验证配置

配置完成后，访问您的网站并检查：

1. **主页加载**: https://codegameaps.netlify.app
2. **登录功能**: 尝试注册/登录
3. **学习路径**: 访问 /learn 页面查看课程
4. **代码编辑器**: 进入任意关卡测试编辑器
5. **AI 助手**: 尝试与 AI 对话或请求代码分析

## 🆘 故障排查

如果网站无法正常工作：

1. **检查构建日志**: https://app.netlify.com/projects/codegameaps/logs
2. **检查函数日志**: https://app.netlify.com/projects/codegameaps/logs/functions
3. **验证环境变量**: 确保所有变量都已正确设置且没有多余的空格
4. **重新部署**: 在控制台点击 "Trigger deploy" 手动触发部署

## 📞 获取帮助

如遇到问题，请检查：

- Netlify 部署日志
- Supabase 项目日志
- 浏览器控制台错误信息
