import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Target, Shield, Zap, ArrowRight, Filter } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { Match, MatchType } from '../types';
import { matchAPI } from '../services/api';
import MatchCard from '../components/common/MatchCard';
import MetricCard from '../components/common/MetricCard';

const Home: React.FC = () => {
  const { isAuthenticated, user } = useAuthStore();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMatchType, setSelectedMatchType] = useState<MatchType | 'all'>('all');

  useEffect(() => {
    if (isAuthenticated) {
      loadMatches();
    }
  }, [isAuthenticated]);

  const loadMatches = async () => {
    setLoading(true);
    try {
      const data = await matchAPI.getMatches();
      setMatches(data);
    } catch (error) {
      console.error('Failed to load matches:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen">
        <section className="py-16 md:py-24 text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              连接顶尖人才与{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-cyan-600">
                优质机会
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              花生是国内领先的985/Q20顶尖院校人才智能匹配平台,通过AI算法精准连接求职者、创业者与招聘方、投资人
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center justify-center"
              >
                立即注册
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/login"
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary-600 text-primary-600 rounded-lg font-medium hover:bg-primary-50 transition-colors"
              >
                登录
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-8 md:mb-12">为什么选择花生?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="text-center p-5 md:p-6">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-7 h-7 md:w-8 md:h-8 text-primary-600" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">顶尖人才库</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  聚集国内985院校和海外Q20名校的毕业生,确保人才质量
                </p>
              </div>
              <div className="text-center p-5 md:p-6">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-accent-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-7 h-7 md:w-8 md:h-8 text-accent-cyan-600" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">AI智能匹配</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  基于深度学习的匹配算法,精准推荐最适合的人才和机会
                </p>
              </div>
              <div className="text-center p-5 md:p-6">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-accent-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-7 h-7 md:w-8 md:h-8 text-accent-green-600" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">实名认证</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  学历实名认证,确保信息的真实性和可信度
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-gradient-to-br from-primary-50 to-accent-cyan-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-8 md:mb-12">核心功能</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="bg-white rounded-lg p-5 md:p-6 shadow-md">
                <Zap className="w-7 h-7 md:w-8 md:h-8 text-primary-600 mb-4" />
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">智能匹配</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  AI算法根据您的背景和需求,精准推荐最适合的匹配结果,匹配度高达95%以上
                </p>
              </div>
              <div className="bg-white rounded-lg p-5 md:p-6 shadow-md">
                <Target className="w-7 h-7 md:w-8 md:h-8 text-accent-cyan-600 mb-4" />
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">精准筛选</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  多维度筛选条件,快速找到符合要求的人才或机会,提高匹配效率
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">准备好开始了吗?</h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8">
              加入花生,开启您的职业新篇章
            </p>
            <Link
              to="/register"
              className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              免费注册
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const isPayingClient = user?.isVerified && user?.membership !== 'free';
  const dailyLimit = isPayingClient ? 20 : 5;

  // 根据用户角色获取可查看的匹配类型
  const getAvailableMatchTypes = (): MatchType[] => {
    switch (user?.role) {
      case 'candidate':
        return ['job', 'project'];
      case 'recruiter':
        return ['candidate'];
      case 'founder':
        return ['investor', 'candidate'];
      case 'investor':
        return ['project'];
      default:
        return ['job', 'candidate', 'project', 'investor'];
    }
  };

  // 过滤匹配结果
  const filteredMatches = matches.filter(match => {
    if (selectedMatchType === 'all') {
      return getAvailableMatchTypes().includes(match.type);
    }
    return match.type === selectedMatchType;
  });

  // 获取匹配类型的显示名称
  const getMatchTypeName = (type: MatchType | 'all'): string => {
    switch (type) {
      case 'all':
        return '全部类型';
      case 'job':
        return '职位';
      case 'candidate':
        return '候选人';
      case 'project':
        return '项目';
      case 'investor':
        return '投资人';
      default:
        return '全部类型';
    }
  };

  // 获取页面标题
  const getPageTitle = (): string => {
    switch (user?.role) {
      case 'candidate':
        return '推荐职位/项目';
      case 'recruiter':
        return '推荐候选人';
      case 'founder':
        return '推荐投资人和人才';
      case 'investor':
        return '推荐项目';
      default:
        return '推荐匹配';
    }
  };

  return (
    <div className="space-y-6">
      {/* 页面标题和描述 */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          {isPayingClient ? `为您推荐的Top 10匹配` : getPageTitle()}
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          {isPayingClient
            ? `基于AI算法为您精准匹配,今日可查看 ${dailyLimit} 条匹配结果`
            : `每日限 ${dailyLimit} 条,认证后解锁更多匹配`}
        </p>
      </div>

      {/* 指标卡片 */}
      {isPayingClient && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
          <MetricCard title="匹配成功率" value="85%" change={12} icon={<Target className="w-5 h-5" />} />
          <MetricCard title="响应率" value="72%" change={8} icon={<Zap className="w-5 h-5" />} />
          <MetricCard title="今日匹配" value={`${filteredMatches.length}条`} icon={<GraduationCap className="w-5 h-5" />} />
        </div>
      )}

      {/* 筛选区域 */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center space-x-3 flex-wrap">
          <button className="flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base">
            <Filter className="w-4 h-4 mr-2" />
            筛选
          </button>
          <select 
            className="px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm sm:text-base min-w-[120px]"
            value={selectedMatchType}
            onChange={(e) => setSelectedMatchType(e.target.value as MatchType | 'all')}
          >
            <option value="all">全部类型</option>
            {getAvailableMatchTypes().map(type => (
              <option key={type} value={type}>{getMatchTypeName(type)}</option>
            ))}
          </select>
        </div>
        <div className="text-xs sm:text-sm text-gray-600">
          已显示 {filteredMatches.slice(0, dailyLimit).length} / {Math.min(filteredMatches.length, dailyLimit)} 条
        </div>
      </div>

      {/* 匹配结果 */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      ) : filteredMatches.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-lg">
          <Target className="w-10 h-10 text-gray-400 mx-auto mb-4" />
          <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">暂无匹配结果</h3>
          <p className="text-gray-600 text-sm sm:text-base">尝试调整筛选条件或稍后重试</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredMatches.slice(0, dailyLimit).map((match) => (
            <MatchCard
              key={match.id}
              match={match}
              showContactButton={isPayingClient}
              onViewDetail={(id) => console.log('View detail:', id)}
              onContact={(id) => console.log('Contact:', id)}
            />
          ))}
        </div>
      )}

      {/* 升级提示 */}
      {!isPayingClient && filteredMatches.length > dailyLimit && (
        <div className="mt-6">
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-5 sm:p-6">
            <p className="text-primary-800 text-sm sm:text-base mb-4">
              今日已达到免费用户查看上限,认证后可查看更多匹配结果
            </p>
            <Link
              to="/auth/guide"
              className="inline-flex items-center px-5 sm:px-6 py-2 sm:py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors text-sm sm:text-base"
            >
              立即认证
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
