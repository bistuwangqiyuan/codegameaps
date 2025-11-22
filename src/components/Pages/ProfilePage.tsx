// Profile Page Component - 个人中心
import { useState, useEffect } from 'react';
import { useUserStore } from '../../store/userStore';
import { useGameStore } from '../../store/gameStore';
import { signOut } from '../../lib/auth';
import LevelProgress from '../GameUI/LevelProgress';
import AchievementBadge from '../GameUI/AchievementBadge';
import { User, Settings, LogOut, Calendar, Flame, Target, Award, Code } from 'lucide-react';

export default function ProfilePage() {
  const { user, isAuthenticated } = useUserStore();
  const { streakDays } = useGameStore();
  const [stats, setStats] = useState({
    lessonsCompleted: 0,
    totalTimeSpent: 0,
    projectsCreated: 0,
    achievementsUnlocked: 0,
  });

  useEffect(() => {
    if (!isAuthenticated) {
      window.location.href = '/';
    }
  }, [isAuthenticated]);

  const handleLogout = async () => {
    if (confirm('确定要退出登录吗？')) {
      await signOut();
      window.location.href = '/';
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>加载中...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold text-blue-600">
            GameCode Lab
          </a>
          
          <nav className="flex items-center gap-6">
            <a href="/learn" className="text-gray-700 hover:text-blue-600">学习路径</a>
            <a href="/projects" className="text-gray-700 hover:text-blue-600">作品展示</a>
            <a href="/leaderboard" className="text-gray-700 hover:text-blue-600">排行榜</a>
            <a href="/profile" className="text-blue-600 font-medium">个人中心</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
                  {user.display_name?.charAt(0).toUpperCase() || user.username.charAt(0).toUpperCase()}
                </div>
                
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  {user.display_name || user.username}
                </h2>
                
                <p className="text-gray-500 mb-2">@{user.username}</p>

                {user.is_guest && user.guest_expires_at && (
                  <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm">
                    <p className="text-yellow-800 font-medium mb-1">游客试用</p>
                    <p className="text-yellow-700">
                      到期时间: {new Date(user.guest_expires_at).toLocaleDateString()}
                    </p>
                    <button className="mt-2 w-full py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 font-medium">
                      升级为正式用户
                    </button>
                  </div>
                )}

                <div className="flex gap-2 mt-4">
                  <button className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center justify-center gap-2">
                    <Settings size={18} />
                    设置
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex-1 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition flex items-center justify-center gap-2"
                  >
                    <LogOut size={18} />
                    退出
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">快速统计</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                  <Flame className="text-orange-500" size={24} />
                  <div>
                    <div className="text-sm text-gray-600">连续学习</div>
                    <div className="text-xl font-bold text-orange-600">{streakDays} 天</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <Target className="text-blue-500" size={24} />
                  <div>
                    <div className="text-sm text-gray-600">完成关卡</div>
                    <div className="text-xl font-bold text-blue-600">{stats.lessonsCompleted}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <Code className="text-purple-500" size={24} />
                  <div>
                    <div className="text-sm text-gray-600">创建作品</div>
                    <div className="text-xl font-bold text-purple-600">{stats.projectsCreated}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <Award className="text-green-500" size={24} />
                  <div>
                    <div className="text-sm text-gray-600">解锁成就</div>
                    <div className="text-xl font-bold text-green-600">{stats.achievementsUnlocked}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Level Progress */}
            <LevelProgress />

            {/* Achievements */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">我的成就</h3>
                <a href="/achievements" className="text-blue-600 hover:text-blue-700 font-medium">
                  查看全部 →
                </a>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* Sample achievements */}
                <AchievementBadge
                  title="初次尝试"
                  description="完成第一个编程任务"
                  icon="🎯"
                  rarity="common"
                  unlocked={true}
                />
                <AchievementBadge
                  title="连续学习者"
                  description="连续 7 天学习编程"
                  icon="🔥"
                  rarity="rare"
                  unlocked={false}
                  progress={40}
                />
                <AchievementBadge
                  title="完美主义"
                  description="以满分完成 10 个关卡"
                  icon="⭐"
                  rarity="epic"
                  unlocked={false}
                  progress={20}
                />
                <AchievementBadge
                  title="编程大师"
                  description="达到 10 级"
                  icon="👑"
                  rarity="legendary"
                  unlocked={false}
                  progress={0}
                />
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">最近活动</h3>
              
              <div className="space-y-4">
                {/* Sample activities */}
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Target className="text-green-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">完成了关卡：HTML5 基础 - 第一个 HTML 页面</p>
                    <p className="text-sm text-gray-500">获得 50 XP · 2 小时前</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Code className="text-purple-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">创建了新作品：我的个人主页</p>
                    <p className="text-sm text-gray-500">昨天</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="text-yellow-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">解锁成就：初次尝试</p>
                    <p className="text-sm text-gray-500">2 天前</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

