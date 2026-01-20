import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { Match, MatchType } from '../types';
import { matchAPI } from '../services/api';
import MatchCard from '../components/common/MatchCard';

const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeMatchType, setActiveMatchType] = useState<MatchType | 'all'>('all');

  // 获取匹配类型选项
  const getMatchTypeOptions = () => {
    switch (user?.role) {
      case 'candidate':
        return [
          { value: 'job' as MatchType, label: '职位推荐' }
        ];
      case 'recruiter':
        return [
          { value: 'candidate' as MatchType, label: '人才推荐' }
        ];
      case 'founder':
        return [
          { value: 'investor' as MatchType, label: '投资人推荐' }
        ];
      case 'investor':
        return [
          { value: 'project' as MatchType, label: '项目推荐' }
        ];
      default:
        return [
          { value: 'job' as MatchType, label: '职位' },
          { value: 'candidate' as MatchType, label: '候选人' },
          { value: 'project' as MatchType, label: '项目' },
          { value: 'investor' as MatchType, label: '投资人' }
        ];
    }
  };

  // 获取匹配结果
  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        let matchType = undefined;
        if (activeMatchType !== 'all') {
          matchType = activeMatchType;
        }
        const data = await matchAPI.getMatches(matchType);
        setMatches(data);
      } catch (error) {
        console.error('获取匹配结果失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [activeMatchType]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">匹配中心</h1>
      
      {/* 数据统计卡片 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
          <h2 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">匹配成功率</h2>
          <p className="text-2xl sm:text-3xl font-bold text-primary-600">85%</p>
          <p className="text-xs sm:text-sm text-gray-600 mt-2">高于行业平均12%</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
          <h2 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">响应率</h2>
          <p className="text-2xl sm:text-3xl font-bold text-accent-cyan-600">72%</p>
          <p className="text-xs sm:text-sm text-gray-600 mt-2">高于行业平均8%</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
          <h2 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">今日匹配</h2>
          <p className="text-2xl sm:text-3xl font-bold text-accent-green-600">20</p>
          <p className="text-xs sm:text-sm text-gray-600 mt-2">已达到上限</p>
        </div>
      </div>

      {/* 匹配类型筛选 */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveMatchType('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeMatchType === 'all' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
          >
            全部
          </button>
          {getMatchTypeOptions().map(option => (
            <button
              key={option.value}
              onClick={() => setActiveMatchType(option.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeMatchType === option.value ? 'bg-primary-600 text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* 匹配结果列表 */}
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">智能匹配结果</h2>
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-500">加载中...</div>
          </div>
        ) : matches.length === 0 ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-500">暂无匹配结果</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {matches.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
