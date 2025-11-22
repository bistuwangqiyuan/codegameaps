// Lesson Page Component - 关卡学习页面
import { useState, useEffect } from 'react';
import { useUserStore } from '../../store/userStore';
import { useEditorStore } from '../../store/editorStore';
import { coursesData } from '../../data/courses';
import CodeEditor from '../CodeEditor/CodeEditor';
import { MessageCircle, Lightbulb, CheckCircle, XCircle, Loader } from 'lucide-react';

export default function LessonPage() {
  const { user } = useUserStore();
  const { setAllCode } = useEditorStore();
  
  const [lesson, setLesson] = useState<any>(null);
  const [showHints, setShowHints] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);

  useEffect(() => {
    // 从 URL 获取关卡 ID
    const pathParts = window.location.pathname.split('/');
    const lessonId = pathParts[pathParts.length - 1];
    
    // 查找关卡
    let foundLesson = null;
    for (const module of coursesData.modules) {
      const found = module.lessons.find(l => l.id === lessonId);
      if (found) {
        foundLesson = found;
        break;
      }
    }
    
    if (foundLesson) {
      setLesson(foundLesson);
      // 设置起始代码
      setAllCode(
        foundLesson.starter_code_html || '',
        foundLesson.starter_code_css || '',
        foundLesson.starter_code_js || ''
      );
    }
  }, []);

  const handleSubmit = async () => {
    if (!lesson || !user) return;

    setIsSubmitting(true);
    setFeedback(null);

    const { htmlCode, cssCode, jsCode } = useEditorStore.getState();

    try {
      const response = await fetch('/api/ai/analyze-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          htmlCode,
          cssCode,
          jsCode,
          requirements: lesson.content.instructions,
          lessonId: lesson.id,
          userId: user.id,
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setFeedback(data.analysis);
      } else {
        setFeedback({
          isCorrect: false,
          score: 0,
          feedback: '提交失败，请重试',
          suggestions: [],
          errors: [data.error || '未知错误'],
        });
      }
    } catch (error) {
      console.error('Submit error:', error);
      setFeedback({
        isCorrect: false,
        score: 0,
        feedback: '网络错误，请检查连接后重试',
        suggestions: [],
        errors: ['网络错误'],
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAIChat = async () => {
    if (!aiMessage.trim()) return;

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: aiMessage,
          conversationHistory: [],
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setAiResponse(data.response);
      }
    } catch (error) {
      console.error('AI chat error:', error);
      setAiResponse('AI 助教暂时无法响应，请稍后再试。');
    }
  };

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin mx-auto mb-4" size={48} />
          <p className="text-gray-600">加载关卡中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <a
            href="/learn"
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            ← 返回学习路径
          </a>
          <div className="border-l border-gray-300 pl-4">
            <h1 className="text-lg font-bold text-gray-900">{lesson.title}</h1>
            <p className="text-sm text-gray-500">
              {lesson.xp_reward} XP · {lesson.coin_reward} 金币
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHints(!showHints)}
            className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg font-medium hover:bg-yellow-200 transition flex items-center gap-2"
          >
            <Lightbulb size={18} />
            提示
          </button>
          <button
            onClick={() => setShowAIChat(!showAIChat)}
            className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg font-medium hover:bg-purple-200 transition flex items-center gap-2"
          >
            <MessageCircle size={18} />
            AI 助教
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition disabled:opacity-50"
          >
            {isSubmitting ? '提交中...' : '提交答案'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Instructions */}
        <div className="w-96 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6">
            <h2 className="text-xl font-bold mb-4">任务说明</h2>
            <div className="prose prose-sm mb-6">
              <p className="text-gray-700 leading-relaxed">
                {lesson.content.instructions}
              </p>
            </div>

            {/* Hints */}
            {showHints && (
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h3 className="font-bold text-yellow-900 mb-2 flex items-center gap-2">
                  <Lightbulb size={18} />
                  提示
                </h3>
                <ul className="space-y-2 text-sm text-yellow-800">
                  {lesson.content.hints.map((hint: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-yellow-600">•</span>
                      <span>{hint}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* AI Chat */}
            {showAIChat && (
              <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <h3 className="font-bold text-purple-900 mb-3 flex items-center gap-2">
                  <MessageCircle size={18} />
                  CodeMentor DS
                </h3>
                
                {aiResponse && (
                  <div className="mb-3 p-3 bg-white rounded-lg text-sm text-gray-700">
                    {aiResponse}
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={aiMessage}
                    onChange={(e) => setAiMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAIChat()}
                    placeholder="向 AI 助教提问..."
                    className="flex-1 px-3 py-2 border border-purple-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleAIChat}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700"
                  >
                    发送
                  </button>
                </div>
              </div>
            )}

            {/* Feedback */}
            {feedback && (
              <div
                className={`p-4 rounded-lg border ${
                  feedback.isCorrect
                    ? 'bg-green-50 border-green-200'
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  {feedback.isCorrect ? (
                    <>
                      <CheckCircle className="text-green-600" size={24} />
                      <h3 className="font-bold text-green-900">太棒了！</h3>
                    </>
                  ) : (
                    <>
                      <XCircle className="text-red-600" size={24} />
                      <h3 className="font-bold text-red-900">继续加油！</h3>
                    </>
                  )}
                  <span
                    className={`ml-auto px-3 py-1 rounded-full text-sm font-bold ${
                      feedback.isCorrect ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                    }`}
                  >
                    {feedback.score} 分
                  </span>
                </div>

                <p
                  className={`text-sm mb-3 ${
                    feedback.isCorrect ? 'text-green-800' : 'text-red-800'
                  }`}
                >
                  {feedback.feedback}
                </p>

                {feedback.suggestions.length > 0 && (
                  <div className="mb-3">
                    <h4 className="font-semibold text-sm mb-2">改进建议：</h4>
                    <ul className="space-y-1 text-sm">
                      {feedback.suggestions.map((suggestion: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <span>•</span>
                          <span>{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {feedback.errors.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-red-800">发现的问题：</h4>
                    <ul className="space-y-1 text-sm text-red-700">
                      {feedback.errors.map((error: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <span>⚠</span>
                          <span>{error}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {feedback.isCorrect && (
                  <div className="mt-4 pt-4 border-t border-green-200">
                    <a
                      href="/learn"
                      className="block w-full py-2 bg-green-600 text-white text-center rounded-lg font-medium hover:bg-green-700"
                    >
                      继续下一关 →
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="flex-1">
          <CodeEditor onRun={() => {}} onSave={() => {}} />
        </div>
      </div>
    </div>
  );
}

