// Reward Toast - 奖励提示组件
import { useEffect, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Coins, Award } from 'lucide-react';

export default function RewardToast() {
  const { recentRewards, clearRecentRewards } = useGameStore();
  const [visibleRewards, setVisibleRewards] = useState<typeof recentRewards>([]);

  useEffect(() => {
    if (recentRewards.length > 0) {
      setVisibleRewards(recentRewards);

      // 5秒后自动清除
      const timer = setTimeout(() => {
        clearRecentRewards();
        setVisibleRewards([]);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [recentRewards]);

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2">
      <AnimatePresence>
        {visibleRewards.map((reward, index) => (
          <motion.div
            key={reward.timestamp + index}
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-lg shadow-xl p-4 min-w-[200px]"
          >
            <div className="flex items-center gap-3">
              {reward.type === 'xp' && (
                <>
                  <Zap size={24} className="text-yellow-100" />
                  <div>
                    <div className="font-bold">获得经验!</div>
                    <div className="text-sm">+{reward.amount} XP</div>
                  </div>
                </>
              )}
              {reward.type === 'coin' && (
                <>
                  <Coins size={24} className="text-yellow-100" />
                  <div>
                    <div className="font-bold">获得金币!</div>
                    <div className="text-sm">+{reward.amount} 金币</div>
                  </div>
                </>
              )}
              {reward.type === 'achievement' && (
                <>
                  <Award size={24} className="text-yellow-100" />
                  <div>
                    <div className="font-bold">🎉 新成就!</div>
                    <div className="text-sm">{reward.title}</div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

