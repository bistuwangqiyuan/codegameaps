// Home Page Component
import { useState, useEffect } from 'react';
import { useUserStore } from '../../store/userStore';
import { checkAuthStatus } from '../../lib/auth';
import LoginModal from '../Auth/LoginModal';
import LevelProgress from '../GameUI/LevelProgress';
import { Play, Trophy, Users, Sparkles, Code, Award } from 'lucide-react';

export default function HomePage() {
  const { user, isAuthenticated, setUser } = useUserStore();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 检查认证状态
    checkAuthStatus().then((userData) => {
      if (userData) {
        setUser(userData);
      }
      setIsLoading(false);
    });
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code className="text-blue-600" size={32} />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              GameCode Lab
            </h1>
          </div>

          <nav className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <a href="/learn" className="text-gray-700 hover:text-blue-600 font-medium">
                  学习路径
                </a>
                <a href="/projects" className="text-gray-700 hover:text-blue-600 font-medium">
                  作品展示
                </a>
                <a href="/leaderboard" className="text-gray-700 hover:text-blue-600 font-medium">
                  排行榜
                </a>
                <a href="/profile" className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition">
                  {user?.display_name || user?.username}
                </a>
              </>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition"
              >
                开始学习
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="inline-block mb-4 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
          🎮 游戏化学习体验
        </div>
        
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          边玩边学
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {' '}HTML5 编程
          </span>
        </h2>
        
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          通过游戏化的方式学习 HTML、CSS 和 JavaScript。<br />
          完成任务闯关，获得经验值，解锁成就，成为编程大师！
        </p>

        <div className="flex gap-4 justify-center">
          {isAuthenticated ? (
            <a
              href="/learn"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-xl hover:shadow-2xl transition flex items-center gap-2"
            >
              <Play size={24} />
              继续学习
            </a>
          ) : (
            <button
              onClick={() => setShowLoginModal(true)}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-xl hover:shadow-2xl transition flex items-center gap-2"
            >
              <Play size={24} />
              免费试用 30 天
            </button>
          )}
          
          <a
            href="/demo"
            className="px-8 py-4 bg-white text-gray-700 text-lg font-semibold rounded-xl hover:shadow-xl transition border-2 border-gray-200"
          >
            查看演示
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">为什么选择 GameCode Lab？</h3>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Trophy className="text-blue-600" size={28} />
            </div>
            <h4 className="text-xl font-bold mb-2">游戏化学习</h4>
            <p className="text-gray-600">
              通过任务闯关、等级系统、成就徽章等游戏机制，让学习变得有趣又有动力。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <Sparkles className="text-purple-600" size={28} />
            </div>
            <h4 className="text-xl font-bold mb-2">AI 智能助教</h4>
            <p className="text-gray-600">
              DeepSeek AI 提供实时代码讲解、智能纠错和个性化学习建议，24/7 陪伴你。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <Code className="text-green-600" size={28} />
            </div>
            <h4 className="text-xl font-bold mb-2">实时代码环境</h4>
            <p className="text-gray-600">
              浏览器内置代码编辑器和实时预览，无需安装任何软件即可开始编程。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-4">
              <Award className="text-yellow-600" size={28} />
            </div>
            <h4 className="text-xl font-bold mb-2">成就系统</h4>
            <p className="text-gray-600">
              解锁各种稀有成就，展示你的编程技能，与好友分享你的进步。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-4">
              <Users className="text-red-600" size={28} />
            </div>
            <h4 className="text-xl font-bold mb-2">社区互动</h4>
            <p className="text-gray-600">
              分享你的作品，查看其他学习者的创意，在社区中互相学习成长。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
              <Play className="text-indigo-600" size={28} />
            </div>
            <h4 className="text-xl font-bold mb-2">循序渐进</h4>
            <p className="text-gray-600">
              从 HTML 基础到 JavaScript 高级，精心设计的课程体系让你稳步提升。
            </p>
          </div>
        </div>
      </section>

      {/* Learning Path Preview */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">学习路径</h3>
        
        <div className="grid md:grid-cols-5 gap-4">
          {[
            { title: 'HTML5 基础', icon: '📄', level: 1, color: 'from-orange-400 to-orange-600' },
            { title: 'CSS 样式', icon: '🎨', level: 2, color: 'from-blue-400 to-blue-600' },
            { title: 'JavaScript', icon: '⚡', level: 3, color: 'from-yellow-400 to-yellow-600' },
            { title: 'DOM 操作', icon: '🔧', level: 5, color: 'from-purple-400 to-purple-600' },
            { title: '实战项目', icon: '🎮', level: 8, color: 'from-pink-400 to-pink-600' },
          ].map((module, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${module.color} text-white rounded-2xl p-6 text-center hover:scale-105 transition cursor-pointer`}
            >
              <div className="text-5xl mb-2">{module.icon}</div>
              <h4 className="font-bold mb-1">{module.title}</h4>
              <p className="text-sm opacity-90">Level {module.level}+</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
          <h3 className="text-4xl font-bold mb-4">准备好开始你的编程之旅了吗？</h3>
          <p className="text-xl mb-8 opacity-90">
            免费试用 30 天，无需信用卡，随时可以升级
          </p>
          <button
            onClick={() => setShowLoginModal(true)}
            className="px-10 py-4 bg-white text-blue-600 text-lg font-bold rounded-xl hover:shadow-2xl transition"
          >
            立即开始学习
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2025 GameCode Lab. Powered by Astro + Supabase + DeepSeek AI
          </p>
          <div className="mt-4 flex gap-6 justify-center text-sm">
            <a href="/about" className="hover:text-blue-400">关于我们</a>
            <a href="/terms" className="hover:text-blue-400">服务条款</a>
            <a href="/privacy" className="hover:text-blue-400">隐私政策</a>
            <a href="/contact" className="hover:text-blue-400">联系我们</a>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </div>
  );
}

