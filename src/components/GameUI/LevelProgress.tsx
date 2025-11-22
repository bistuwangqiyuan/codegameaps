// Level Progress Component - 显示等级和经验进度
import { useGameStore } from '../../store/gameStore';
import { Trophy, Coins, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function LevelProgress() {
  const { currentLevel, currentXP, coins, getProgressToNextLevel, getXPForLevel } = useGameStore();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const newProgress = getProgressToNextLevel();
    setProgress(newProgress);
  }, [currentXP, currentLevel]);

  const nextLevelXP = getXPForLevel(currentLevel + 1);

  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-4 text-white shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 rounded-full p-2">
            <Trophy size={24} className="text-yellow-300" />
          </div>
          <div>
            <div className="text-2xl font-bold">Level {currentLevel}</div>
            <div className="text-sm text-white/80">
              {currentXP} / {nextLevelXP} XP
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1.5">
            <Zap size={18} className="text-yellow-300" />
            <span className="font-semibold">{currentXP}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1.5">
            <Coins size={18} className="text-yellow-300" />
            <span className="font-semibold">{coins}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative">
        <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 transition-all duration-500 ease-out rounded-full"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <div className="absolute -top-6 right-0 text-xs text-white/90 font-medium">
          {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
}

