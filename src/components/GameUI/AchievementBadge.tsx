// Achievement Badge Component - 成就徽章
import { Award } from 'lucide-react';

interface AchievementBadgeProps {
  title: string;
  description: string;
  icon?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlocked: boolean;
  progress?: number;
}

const rarityColors = {
  common: 'from-gray-400 to-gray-600',
  rare: 'from-blue-400 to-blue-600',
  epic: 'from-purple-400 to-purple-600',
  legendary: 'from-yellow-400 to-orange-600',
};

const rarityNames = {
  common: '普通',
  rare: '稀有',
  epic: '史诗',
  legendary: '传说',
};

export default function AchievementBadge({
  title,
  description,
  icon,
  rarity,
  unlocked,
  progress = 0,
}: AchievementBadgeProps) {
  return (
    <div
      className={`relative rounded-lg p-4 transition-all duration-300 ${
        unlocked
          ? `bg-gradient-to-br ${rarityColors[rarity]} text-white shadow-lg hover:scale-105 cursor-pointer`
          : 'bg-gray-200 text-gray-500 opacity-60'
      }`}
    >
      {/* Rarity Badge */}
      <div className="absolute top-2 right-2 text-xs font-bold uppercase tracking-wider opacity-80">
        {rarityNames[rarity]}
      </div>

      {/* Icon */}
      <div className="flex items-center gap-3 mb-2">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
            unlocked ? 'bg-white/20' : 'bg-gray-300'
          }`}
        >
          {icon || <Award size={24} />}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg">{title}</h3>
          {!unlocked && progress > 0 && (
            <div className="mt-1">
              <div className="w-full bg-gray-300 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="text-xs mt-0.5">{progress}%</div>
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm opacity-90">{description}</p>

      {/* Locked Overlay */}
      {!unlocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 rounded-lg">
          <div className="text-4xl">🔒</div>
        </div>
      )}
    </div>
  );
}

