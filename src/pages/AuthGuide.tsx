import React, { useState } from 'react';
import EducationVerification from '../components/common/EducationVerification';

const AuthGuide: React.FC = () => {
  const [showVerificationForm, setShowVerificationForm] = useState(false);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        {!showVerificationForm ? (
          <>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">学历认证</h1>
            <div className="space-y-6">
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-primary-900 mb-2">为什么需要认证?</h2>
                <ul className="list-disc list-inside text-primary-800 space-y-2">
                  <li>解锁更多匹配结果(每日20条)</li>
                  <li>查看候选人详细信息</li>
                  <li>使用高级筛选功能</li>
                  <li>提升匹配可信度</li>
                </ul>
              </div>
              <div className="bg-accent-cyan-50 border border-accent-cyan-200 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-accent-cyan-900 mb-2">认证流程</h2>
                <ol className="list-decimal list-inside text-accent-cyan-800 space-y-2">
                  <li>选择您的毕业院校(985/Q20)</li>
                  <li>填写学历信息</li>
                  <li>上传毕业证/学位证/学信网截图</li>
                  <li>等待审核(1-3个工作日)</li>
                </ol>
              </div>
              <button
                onClick={() => setShowVerificationForm(true)}
                className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
              >
                开始认证
              </button>
            </div>
          </>
        ) : (
          <EducationVerification />
        )}
      </div>
    </div>
  );
};

export default AuthGuide;
