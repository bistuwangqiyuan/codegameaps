// AI Service - 统一的 AI 接口
import { ENV, AI_PROVIDERS, type AIProvider } from '../../config/env';

export interface AIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIResponse {
  content: string;
  provider: AIProvider;
  tokensUsed?: number;
  finishReason?: string;
}

export interface CodeAnalysisResult {
  isCorrect: boolean;
  score: number; // 0-100
  feedback: string;
  suggestions: string[];
  errors: string[];
}

// AI 提供商配置
const providerConfigs = {
  deepseek: {
    url: 'https://api.deepseek.com/v1/chat/completions',
    apiKey: ENV.DEEPSEEK_API_KEY,
    model: 'deepseek-chat',
  },
  glm: {
    url: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
    apiKey: ENV.GLM_API_KEY,
    model: 'glm-4-flash',
  },
  moonshot: {
    url: 'https://api.moonshot.cn/v1/chat/completions',
    apiKey: ENV.MOONSHOT_API_KEY,
    model: 'moonshot-v1-8k',
  },
  tongyi: {
    url: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    apiKey: ENV.TONGYI_API_KEY,
    model: 'qwen-turbo',
  },
  tencent: {
    url: 'https://api.hunyuan.cloud.tencent.com/v1/chat/completions',
    apiKey: ENV.TENCENT_API_KEY,
    model: 'hunyuan-lite',
  },
  spark: {
    url: 'https://spark-api-open.xf-yun.com/v1/chat/completions',
    apiKey: ENV.SPARK_API_KEY,
    model: 'spark-lite',
  },
  doubao: {
    url: 'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
    apiKey: ENV.DOUBAO_API_KEY,
    model: 'doubao-lite-4k',
  },
};

// 主 AI 服务类
export class AIService {
  private currentProviderIndex = 0;

  /**
   * 发送聊天请求到 AI (带自动切换功能)
   */
  async chat(messages: AIMessage[], temperature: number = 0.7): Promise<AIResponse> {
    const providers = AI_PROVIDERS;
    
    for (let i = 0; i < providers.length; i++) {
      const providerIndex = (this.currentProviderIndex + i) % providers.length;
      const provider = providers[providerIndex];
      const config = providerConfigs[provider];

      if (!config || !config.apiKey) {
        console.warn(`Provider ${provider} not configured, skipping...`);
        continue;
      }

      try {
        console.log(`Trying AI provider: ${provider}`);
        const response = await this.callAI(provider, config, messages, temperature);
        
        // 成功后更新当前提供商
        this.currentProviderIndex = providerIndex;
        return response;
      } catch (error) {
        console.error(`Provider ${provider} failed:`, error);
        
        // 如果是最后一个提供商，抛出错误
        if (i === providers.length - 1) {
          throw new Error(`All AI providers failed. Last error: ${error}`);
        }
      }
    }

    throw new Error('No AI provider available');
  }

  /**
   * 调用具体的 AI API
   */
  private async callAI(
    provider: AIProvider,
    config: typeof providerConfigs[AIProvider],
    messages: AIMessage[],
    temperature: number
  ): Promise<AIResponse> {
    const response = await fetch(config.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages,
        temperature,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`AI API error (${provider}): ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    
    return {
      content: data.choices[0].message.content,
      provider,
      tokensUsed: data.usage?.total_tokens,
      finishReason: data.choices[0].finish_reason,
    };
  }

  /**
   * 代码分析和评分
   */
  async analyzeCode(
    htmlCode: string,
    cssCode: string,
    jsCode: string,
    requirements: string,
    solutionHint?: string
  ): Promise<CodeAnalysisResult> {
    const messages: AIMessage[] = [
      {
        role: 'system',
        content: `你是 CodeMentor DS，一个专业的编程教育 AI 助手。你的任务是分析学生的 HTML/CSS/JavaScript 代码，并提供详细的反馈。

评分标准（0-100分）：
- 90-100: 完美完成，代码质量优秀
- 80-89: 完成要求，有小改进空间
- 70-79: 基本完成，有一些问题
- 60-69: 部分完成，需要改进
- 0-59: 未达到要求

请以 JSON 格式返回分析结果：
{
  "isCorrect": boolean,
  "score": number,
  "feedback": "详细的中文反馈",
  "suggestions": ["建议1", "建议2"],
  "errors": ["错误1", "错误2"]
}`,
      },
      {
        role: 'user',
        content: `请分析以下代码：

任务要求：
${requirements}

${solutionHint ? `参考方案提示：\n${solutionHint}\n` : ''}

学生提交的代码：

HTML:
\`\`\`html
${htmlCode}
\`\`\`

CSS:
\`\`\`css
${cssCode || '(无)'}
\`\`\`

JavaScript:
\`\`\`javascript
${jsCode || '(无)'}
\`\`\`

请评估代码是否符合要求，并给出详细反馈。`,
      },
    ];

    try {
      const response = await this.chat(messages, 0.3); // 低 temperature 保证评分一致性
      
      // 尝试解析 JSON 响应
      const jsonMatch = response.content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const result = JSON.parse(jsonMatch[0]);
        return result as CodeAnalysisResult;
      }
      
      // 如果无法解析 JSON，返回默认格式
      return {
        isCorrect: false,
        score: 50,
        feedback: response.content,
        suggestions: [],
        errors: ['无法解析 AI 响应'],
      };
    } catch (error) {
      console.error('AI code analysis failed:', error);
      throw error;
    }
  }

  /**
   * 生成代码讲解
   */
  async explainCode(code: string, language: 'html' | 'css' | 'javascript'): Promise<string> {
    const messages: AIMessage[] = [
      {
        role: 'system',
        content: '你是 CodeMentor DS，一个友好的编程教育助手。请用简单易懂的中文解释代码，适合编程初学者理解。',
      },
      {
        role: 'user',
        content: `请详细解释以下 ${language.toUpperCase()} 代码：

\`\`\`${language}
${code}
\`\`\`

请逐行解释代码的作用和原理。`,
      },
    ];

    const response = await this.chat(messages, 0.7);
    return response.content;
  }

  /**
   * 代码纠错和建议
   */
  async fixCode(
    htmlCode: string,
    cssCode: string,
    jsCode: string,
    errorDescription: string
  ): Promise<string> {
    const messages: AIMessage[] = [
      {
        role: 'system',
        content: '你是 CodeMentor DS，一个耐心的编程导师。帮助学生找出代码问题并提供修复建议，用中文回答。',
      },
      {
        role: 'user',
        content: `学生遇到了以下问题：
${errorDescription}

代码如下：

HTML:
\`\`\`html
${htmlCode}
\`\`\`

${cssCode ? `CSS:\n\`\`\`css\n${cssCode}\n\`\`\`\n` : ''}

${jsCode ? `JavaScript:\n\`\`\`javascript\n${jsCode}\n\`\`\`\n` : ''}

请帮助找出问题并提供修复建议。`,
      },
    ];

    const response = await this.chat(messages, 0.7);
    return response.content;
  }

  /**
   * 生成练习题
   */
  async generateExercise(
    topic: string,
    difficulty: 'beginner' | 'intermediate' | 'advanced'
  ): Promise<{
    title: string;
    description: string;
    starterCode: { html: string; css: string; js: string };
    hints: string[];
  }> {
    const messages: AIMessage[] = [
      {
        role: 'system',
        content: `你是 CodeMentor DS，一个创造性的编程教育者。请生成有趣的编程练习题。

返回 JSON 格式：
{
  "title": "练习题标题",
  "description": "详细描述",
  "starterCode": {
    "html": "HTML 起始代码",
    "css": "CSS 起始代码",
    "js": "JavaScript 起始代码"
  },
  "hints": ["提示1", "提示2"]
}`,
      },
      {
        role: 'user',
        content: `请生成一个关于 "${topic}" 的 ${difficulty} 难度练习题。`,
      },
    ];

    const response = await this.chat(messages, 0.8);
    const jsonMatch = response.content.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error('Failed to generate exercise');
  }

  /**
   * AI 对话助手（自由对话）
   */
  async chatWithStudent(
    conversationHistory: AIMessage[],
    userMessage: string
  ): Promise<string> {
    const messages: AIMessage[] = [
      {
        role: 'system',
        content: `你是 CodeMentor DS，GameCode Lab 的 AI 助教。你的角色是：
- 友好、耐心、鼓励学生
- 用简单易懂的中文解释技术概念
- 引导学生自己思考，而不是直接给答案
- 适时给予代码示例和类比说明
- 保持对话有趣且富有教育意义`,
      },
      ...conversationHistory,
      {
        role: 'user',
        content: userMessage,
      },
    ];

    const response = await this.chat(messages, 0.8);
    return response.content;
  }
}

// 导出单例
export const aiService = new AIService();

