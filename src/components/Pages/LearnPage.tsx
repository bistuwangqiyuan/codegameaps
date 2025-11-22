// Learning Path Page Component
import { useState, useEffect } from 'react';
import { useUserStore } from '../../store/userStore';
import { useGameStore } from '../../store/gameStore';
import { coursesData } from '../../data/courses';
import LevelProgress from '../GameUI/LevelProgress';
import RewardToast from '../GameUI/RewardToast';
import { Lock, CheckCircle, PlayCircle, Star } from 'lucide-react';

export default function LearnPage() {
  const { user, isAuthenticated } = useUserStore();
  const { currentLevel } = useGameStore();
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  useEffect(() => {
    // 如果未登录，跳转到首页
    if (!isAuthenticated) {
      window.location.href = '/';
    }
  }, [isAuthenticated]);

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>请先登录...</p>
      </div>
    );
  }

  const modules = coursesData.modules;

  const isModuleLocked = (module: any) => {
    return currentLevel < module.required_level;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold text-blue-600">
            GameCode Lab
          </a>
          
          <nav className="flex items-center gap-6">
            <a href="/learn" className="text-blue-600 font-medium">学习路径</a>
            <a href="/projects" className="text-gray-700 hover:text-blue-600">作品展示</a>
            <a href="/leaderboard" className="text-gray-700 hover:text-blue-600">排行榜</a>
            <a href="/profile" className="text-gray-700 hover:text-blue-600">
              {user.display_name || user.username}
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Level Progress */}
        <div className="mb-8">
          <LevelProgress />
        </div>

        {/* Welcome Message */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            欢迎回来，{user.display_name || user.username}！
          </h1>
          <p className="text-gray-600 text-lg">
            继续你的编程学习之旅，完成更多任务解锁新关卡
          </p>
        </div>

        {/* Course Modules */}
        <div className="space-y-6">
          {modules.map((module) => {
            const isLocked = isModuleLocked(module);
            const completedLessons = 0; // TODO: 从用户进度获取
            const totalLessons = module.lessons.length;
            const progress = (completedLessons / totalLessons) * 100;

            return (
              <div
                key={module.id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all ${
                  isLocked ? 'opacity-60' : 'hover:shadow-xl'
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="text-5xl">{module.icon}</div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-2xl font-bold text-gray-900">
                            {module.title}
                          </h3>
                          {isLocked && <Lock className="text-gray-400" size={20} />}
                          {progress === 100 && <CheckCircle className="text-green-500" size={24} />}
                        </div>
                        
                        <p className="text-gray-600 mb-3">{module.description}</p>
                        
                        <div className="flex items-center gap-4 text-sm">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                            {module.difficulty === 'beginner' && '初级'}
                            {module.difficulty === 'intermediate' && '中级'}
                            {module.difficulty === 'advanced' && '高级'}
                          </span>
                          <span className="text-gray-500">
                            需要等级 {module.required_level}
                          </span>
                          <span className="text-gray-500">
                            {totalLessons} 个关卡
                          </span>
                        </div>

                        {/* Progress Bar */}
                        {!isLocked && (
                          <div className="mt-4">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-gray-600">进度</span>
                              <span className="font-medium text-blue-600">
                                {completedLessons} / {totalLessons}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      {isLocked ? (
                        <button
                          disabled
                          className="px-6 py-3 bg-gray-300 text-gray-500 rounded-lg font-medium cursor-not-allowed"
                        >
                          已锁定
                        </button>
                      ) : (
                        <a
                          href={`/lesson/${module.lessons[0].id}`}
                          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition flex items-center gap-2"
                        >
                          <PlayCircle size={20} />
                          {progress > 0 ? '继续学习' : '开始学习'}
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Lessons List (Expandable) */}
                  {!isLocked && selectedModule === module.id && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="grid md:grid-cols-2 gap-4">
                        {module.lessons.map((lesson, index) => (
                          <a
                            key={lesson.id}
                            href={`/lesson/${lesson.id}`}
                            className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                          >
                            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">{lesson.title}</h4>
                              <p className="text-sm text-gray-500">
                                {lesson.estimated_time} 分钟 · {lesson.xp_reward} XP
                              </p>
                            </div>
                            {false && <CheckCircle className="text-green-500" size={20} />}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Toggle Lessons */}
                {!isLocked && (
                  <button
                    onClick={() => setSelectedModule(selectedModule === module.id ? null : module.id)}
                    className="w-full py-3 bg-gray-50 text-gray-600 hover:bg-gray-100 transition text-sm font-medium"
                  >
                    {selectedModule === module.id ? '收起关卡' : '查看所有关卡'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </main>

      {/* Reward Toast */}
      <RewardToast />
    </div>
  );
}

