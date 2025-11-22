// Leaderboard Page Component - 排行榜
import { useState, useEffect } from 'react';
import { Trophy, Medal, Crown, Star, TrendingUp } from 'lucide-react';
import { supabaseHelpers } from '../../lib/supabase';

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState<'xp' | 'projects'>('xp');
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, [activeTab]);

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const data = await supabaseHelpers.getLeaderboard(activeTab);
      setLeaderboard(data || []);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="text-yellow-500" size={24} />;
    if (rank === 2) return <Medal className="text-gray-400" size={24} />;
    if (rank === 3) return <Medal className="text-orange-400" size={24} />;
    return <span className="text-gray-600 font-bold">{rank}</span>;
  };

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-400 to-yellow-600';
    if (rank === 2) return 'from-gray-300 to-gray-500';
    if (rank === 3) return 'from-orange-400 to-orange-600';
    return 'from-blue-400 to-blue-600';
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
            <a href="/learn" className="text-gray-700 hover:text-blue-600">学习路径</a>
            <a href="/projects" className="text-gray-700 hover:text-blue-600">作品展示</a>
            <a href="/leaderboard" className="text-blue-600 font-medium">排行榜</a>
            <a href="/profile" className="text-gray-700 hover:text-blue-600">个人中心</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-12">
        {/* Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <Trophy className="text-yellow-500" size={48} />
            <h1 className="text-4xl font-bold text-gray-900">全球排行榜</h1>
          </div>
          <p className="text-gray-600 text-lg">
            与全球学习者一起竞技，展示你的编程技能
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white rounded-lg p-2 shadow-lg">
          <button
            onClick={() => setActiveTab('xp')}
            className={`flex-1 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
              activeTab === 'xp'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <TrendingUp size={20} />
            经验值排行
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex-1 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 ${
              activeTab === 'projects'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Star size={20} />
            作品排行
          </button>
        </div>

        {/* Leaderboard */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">加载中...</p>
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-lg">
            <p className="text-gray-600">暂无排行数据</p>
          </div>
        ) : (
          <div className="space-y-3">
            {leaderboard.map((entry, index) => {
              const rank = entry.rank || index + 1;
              const isTopThree = rank <= 3;

              return (
                <div
                  key={entry.id}
                  className={`bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden ${
                    isTopThree ? 'ring-2 ring-yellow-400' : ''
                  }`}
                >
                  <div className="flex items-center gap-4 p-4">
                    {/* Rank */}
                    <div className="w-16 flex items-center justify-center">
                      {getRankIcon(rank)}
                    </div>

                    {/* Avatar */}
                    <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${getRankBadgeColor(rank)} flex items-center justify-center text-white font-bold text-xl`}>
                      {entry.username.charAt(0).toUpperCase()}
                    </div>

                    {/* User Info */}
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg">
                        {entry.display_name || entry.username}
                      </h3>
                      <p className="text-sm text-gray-500">@{entry.username}</p>
                    </div>

                    {/* Stats */}
                    <div className="text-right">
                      {activeTab === 'xp' ? (
                        <>
                          <div className="text-2xl font-bold text-blue-600">
                            {entry.total_xp?.toLocaleString() || 0}
                          </div>
                          <div className="text-sm text-gray-500">
                            Level {entry.level}
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-2xl font-bold text-purple-600">
                            {entry.project_count || 0}
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-1">
                            <Star size={14} className="text-yellow-500" />
                            {entry.total_likes || 0} 点赞
                          </div>
                        </>
                      )}
                    </div>

                    {/* Top 3 Badge */}
                    {isTopThree && (
                      <div className={`ml-2 px-3 py-1 bg-gradient-to-r ${getRankBadgeColor(rank)} text-white text-xs font-bold rounded-full`}>
                        TOP {rank}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

