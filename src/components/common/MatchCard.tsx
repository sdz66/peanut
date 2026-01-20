import React from 'react';
import { Match } from '../../types';
import Badge from './Badge';

interface MatchCardProps {
  match: Match;
  onViewDetail?: (id: string) => void;
  onContact?: (id: string) => void;
  showContactButton?: boolean;
}

const MatchCard: React.FC<MatchCardProps> = ({
  match,
  onViewDetail,
  onContact,
  showContactButton = false,
}) => {
  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-accent-green-600';
    if (score >= 80) return 'text-accent-cyan-600';
    return 'text-primary-600';
  };

  const getMatchScoreBg = (score: number) => {
    if (score >= 90) return 'bg-accent-green-100';
    if (score >= 80) return 'bg-accent-cyan-100';
    return 'bg-primary-100';
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      job: '职位',
      candidate: '候选人',
      project: '项目',
      investor: '投资人',
    };
    return labels[type as keyof typeof labels] || type;
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <img
            src={match.avatar || 'https://api.dicebear.com/7.x/identicon/svg?seed=' + match.id}
            alt={match.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{match.name}</h3>
            {match.title && (
              <p className="text-sm text-gray-600">{match.title}</p>
            )}
          </div>
        </div>
        <div className={`flex items-center space-x-1 ${getMatchScoreBg(match.matchScore)} px-3 py-1 rounded-full`}>
          <span className={`text-lg font-bold ${getMatchScoreColor(match.matchScore)}`}>
            {match.matchScore}%
          </span>
        </div>
      </div>

      <div className="mb-3">
        <Badge type="identity" text={getTypeLabel(match.type)} />
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {match.tags.slice(0, 4).map((tag, index) => (
          <Badge key={index} type="skill" text={tag} size="sm" />
        ))}
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{match.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          {match.location && (
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {match.location}
            </span>
          )}
          {match.salary && (
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.657 0-3-.895-3-2m0 8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {match.salary}
            </span>
          )}
        </div>

        <div className="flex space-x-2">
          {onViewDetail && (
            <button
              onClick={() => onViewDetail(match.id)}
              className="px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
            >
              查看详情
            </button>
          )}
          {showContactButton && onContact && (
            <button
              onClick={() => onContact(match.id)}
              className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
            >
              立即沟通
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MatchCard;
