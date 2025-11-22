// Projects Gallery Page Component
import { useState, useEffect } from 'react';
import { Heart, Eye, User, Star, Filter } from 'lucide-react';
import { supabaseHelpers } from '../../lib/supabase';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [featuredProjects, setFeaturedProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'featured' | 'popular'>('all');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const [publicProjects, featured] = await Promise.all([
        supabaseHelpers.getPublicProjects(20, 0),
        supabaseHelpers.getFeaturedProjects(6),
      ]);
      
      setProjects(publicProjects || []);
      setFeaturedProjects(featured || []);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = () => {
    if (filter === 'featured') return featuredProjects;
    if (filter === 'popular') return [...projects].sort((a, b) => b.likes_count - a.likes_count);
    return projects;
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
            <a href="/projects" className="text-blue-600 font-medium">作品展示</a>
            <a href="/leaderboard" className="text-gray-700 hover:text-blue-600">排行榜</a>
            <a href="/profile" className="text-gray-700 hover:text-blue-600">个人中心</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">作品展示墙</h1>
          <p className="text-gray-600 text-lg">
            欣赏社区成员的精彩创作，获取灵感
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-4 mb-8">
          <Filter className="text-gray-600" size={20} />
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              全部作品
            </button>
            <button
              onClick={() => setFilter('featured')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'featured'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              ⭐ 精选作品
            </button>
            <button
              onClick={() => setFilter('popular')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'popular'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              🔥 最受欢迎
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">加载中...</p>
          </div>
        ) : filteredProjects().length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-lg">
            <p className="text-gray-600">暂无作品展示</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects().map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition group"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden">
                  {project.thumbnail_url ? (
                    <img
                      src={project.thumbnail_url}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <div className="text-6xl">🎨</div>
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <a
                      href={`/project/${project.id}`}
                      className="px-6 py-3 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100"
                    >
                      查看作品
                    </a>
                  </div>

                  {/* Featured Badge */}
                  {project.is_featured && (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full flex items-center gap-1">
                      <Star size={12} fill="currentColor" />
                      精选
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1">
                    {project.title}
                  </h3>
                  
                  {project.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {project.description}
                    </p>
                  )}

                  {/* Author */}
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
                    <User size={16} />
                    <span className="font-medium">
                      {project.users?.display_name || project.users?.username}
                    </span>
                    {project.users?.level && (
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
                        Lv.{project.users.level}
                      </span>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Heart size={16} className="text-red-500" />
                      <span>{project.likes_count || 0}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye size={16} />
                      <span>{project.views_count || 0}</span>
                    </div>
                    {project.ai_score && (
                      <div className="ml-auto px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-bold">
                        AI 评分: {project.ai_score}
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  {project.tags && project.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag: string, index: number) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

