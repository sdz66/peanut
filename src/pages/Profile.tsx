import React, { useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { Education, Experience } from '../types';

const Profile: React.FC = () => {
  const { user, updateUser } = useAuthStore();
  
  // 初始化表单数据
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || '',
    university: user?.university || '',
    degree: user?.degree || '',
    major: user?.major || '',
    graduationYear: user?.graduationYear || 0,
  });
  
  // 简历上传状态
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [resume, setResume] = useState(user?.resume);
  
  // 教育经历状态
  const [educationList, setEducationList] = useState<Education[]>(user?.education || []);
  const [currentEducation, setCurrentEducation] = useState<Partial<Education>>({});
  const [editingEducationId, setEditingEducationId] = useState<string | null>(null);
  
  // 工作经历状态
  const [experienceList, setExperienceList] = useState<Experience[]>(user?.experience || []);
  const [currentExperience, setCurrentExperience] = useState<Partial<Experience>>({ current: false });
  const [editingExperienceId, setEditingExperienceId] = useState<string | null>(null);
  
  // 通用状态
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showEducationForm, setShowEducationForm] = useState(false);
  const [showExperienceForm, setShowExperienceForm] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || 0 : value
    }));
  };

  // 保存个人信息
  const handleSaveProfile = () => {
    setLoading(true);
    updateUser({
      ...user,
      ...formData
    });
    setIsEditing(false);
    setLoading(false);
  };
  
  // 处理简历文件选择
  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };
  
  // 处理简历上传
  const handleResumeUpload = async () => {
    if (!resumeFile) return;
    
    setUploading(true);
    try {
      // 模拟文件上传
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 模拟上传成功后的简历数据
      const newResume = {
        url: `https://example.com/resumes/${resumeFile.name}`,
        filename: resumeFile.name,
        uploadDate: new Date()
      };
      
      setResume(newResume);
      updateUser({ ...user, resume: newResume });
      setResumeFile(null);
    } catch (error) {
      console.error('简历上传失败:', error);
    } finally {
      setUploading(false);
    }
  };
  
  // 删除简历
  const handleResumeDelete = () => {
    setResume(undefined);
    updateUser({ ...user, resume: undefined });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">个人中心</h1>
      
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-8">
        {/* 个人信息头部 */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-3 sm:space-x-4">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-14 h-14 sm:w-20 sm:h-20 rounded-full object-cover"
              />
            ) : (
              <div className="w-14 h-14 sm:w-20 sm:h-20 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-2xl sm:text-3xl font-bold text-primary-600">
                  {user?.name?.charAt(0) || '用'}
                </span>
              </div>
            )}
            <div>
              <h2 className="text-lg sm:text-2xl font-semibold text-gray-900">{user?.name}</h2>
              <p className="text-sm sm:text-base text-gray-600">
                {user?.university} · {user?.degree} · {user?.major}
              </p>
            </div>
          </div>
          
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors text-sm sm:text-base"
            >
              编辑信息
            </button>
          ) : (
            <button
              onClick={handleSaveProfile}
              disabled={loading}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              {loading ? '保存中...' : '保存'}
            </button>
          )}
        </div>
        
        {/* 会员和认证状态 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-1">会员状态</h3>
            <p className="text-base sm:text-lg font-semibold text-gray-900">
              {user?.membership === 'free' ? '免费用户' : user?.membership === 'elite' ? '精英会员' : user?.membership === 'recruiting_service' ? '招聘服务' : '融资服务'}
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-1">认证状态</h3>
            <p className={`text-base sm:text-lg font-semibold ${user?.isVerified ? 'text-accent-green-600' : 'text-accent-orange-600'}`}>
              {user?.isVerified ? '已认证' : '未认证'}
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-1">今日剩余消息</h3>
            <p className="text-base sm:text-lg font-semibold text-gray-900">{user?.remainingMessages || 5}条</p>
          </div>
        </div>
        
        {/* 个人信息表单 */}
        <form onSubmit={handleSaveProfile} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* 基本信息 */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">基本信息</h3>
              
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">姓名</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className={`w-full px-3 py-2 border ${isEditing ? 'border-gray-300' : 'border-gray-200 bg-gray-50'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors text-sm`}
                  />
                </div>
                
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">邮箱</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className={`w-full px-3 py-2 border ${isEditing ? 'border-gray-300' : 'border-gray-200'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm`}
                  />
                </div>
                
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">头像URL</label>
                  <input
                    type="url"
                    name="avatar"
                    value={formData.avatar}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className={`w-full px-3 py-2 border ${isEditing ? 'border-gray-300' : 'border-gray-200'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm`}
                  />
                </div>
              </div>
            </div>
            
            {/* 学历信息 */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">学历信息</h3>
              
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">毕业院校</label>
                  <input
                    type="text"
                    name="university"
                    value={formData.university}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className={`w-full px-3 py-2 border ${isEditing ? 'border-gray-300' : 'border-gray-200'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm`}
                  />
                </div>
                
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">学位</label>
                  <select
                    name="degree"
                    value={formData.degree}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className={`w-full px-3 py-2 border ${isEditing ? 'border-gray-300' : 'border-gray-200'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm`}
                  >
                    <option value="">请选择学位</option>
                    <option value="学士">学士</option>
                    <option value="硕士">硕士</option>
                    <option value="博士">博士</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">专业</label>
                  <input
                    type="text"
                    name="major"
                    value={formData.major}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className={`w-full px-3 py-2 border ${isEditing ? 'border-gray-300' : 'border-gray-200'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm`}
                  />
                </div>
                
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">毕业年份</label>
                  <input
                    type="number"
                    name="graduationYear"
                    value={formData.graduationYear}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className={`w-full px-3 py-2 border ${isEditing ? 'border-gray-300' : 'border-gray-200'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm`}
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* 简历上传部分 */}
          <div className="mt-6 sm:mt-8">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">简历上传</h3>
            
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
              {resume ? (
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm sm:text-base">{resume.filename}</h4>
                      <p className="text-xs sm:text-sm text-gray-500">
                        上传于 {resume.uploadDate.toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                    <button
                      onClick={() => window.open(resume.url, '_blank')}
                      className="px-3 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors text-xs sm:text-sm"
                    >
                      查看简历
                    </button>
                    <button
                      onClick={handleResumeDelete}
                      className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-xs sm:text-sm"
                    >
                      删除
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col space-y-3 sm:space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-3">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeChange}
                      className="hidden"
                      id="resume-upload"
                    />
                    <label
                      htmlFor="resume-upload"
                      className="px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 hover:bg-primary-50 transition-colors flex items-center space-x-2 w-full sm:w-auto"
                    >
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <span className="text-xs sm:text-sm text-gray-600">选择简历文件 (PDF, DOC, DOCX)</span>
                    </label>
                    {resumeFile && (
                      <div className="flex-1 w-full">
                        <p className="text-xs sm:text-sm font-medium text-gray-900">{resumeFile.name}</p>
                        <p className="text-xs text-gray-500">{Math.round(resumeFile.size / 1024)} KB</p>
                      </div>
                    )}
                  </div>
                  
                  {resumeFile && (
                    <div className="flex justify-end">
                      <button
                        onClick={handleResumeUpload}
                        disabled={uploading}
                        className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                      >
                        {uploading ? '上传中...' : '上传简历'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          
          {/* 保存按钮 */}
          {isEditing && (
            <div className="flex justify-end space-x-3 sm:space-x-4">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 sm:px-6 py-2 sm:py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm sm:text-base"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 sm:px-6 py-2 sm:py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                {loading ? '保存中...' : '保存信息'}
              </button>
            </div>
          )}
        </form>
        
        {/* 教育经历部分 */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">教育经历</h3>
            <button
              onClick={() => {
                setCurrentEducation({});
                setEditingEducationId(null);
                setShowEducationForm(true);
              }}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              添加教育经历
            </button>
          </div>
          
          {showEducationForm && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-4">
              <h4 className="text-lg font-medium mb-4">{editingEducationId ? '编辑教育经历' : '添加教育经历'}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">院校名称</label>
                  <input
                    type="text"
                    value={currentEducation.institution || ''}
                    onChange={(e) => setCurrentEducation({ ...currentEducation, institution: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">学位</label>
                  <select
                    value={currentEducation.degree || ''}
                    onChange={(e) => setCurrentEducation({ ...currentEducation, degree: e.target.value })}   
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">请选择学位</option>
                    <option value="学士">学士</option>
                    <option value="硕士">硕士</option>
                    <option value="博士">博士</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">专业</label>
                  <input
                    type="text"
                    value={currentEducation.major || ''}
                    onChange={(e) => setCurrentEducation({ ...currentEducation, major: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">GPA</label>
                  <input
                    type="text"
                    value={currentEducation.gpa || ''}
                    onChange={(e) => setCurrentEducation({ ...currentEducation, gpa: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">开始年份</label>
                  <input
                    type="number"
                    min="1970"
                    max={new Date().getFullYear()}
                    value={currentEducation.startYear || new Date().getFullYear()}
                    onChange={(e) => setCurrentEducation({ ...currentEducation, startYear: e.target.valueAsNumber || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">结束年份</label>
                  <input
                    type="number"
                    min="1970"
                    max={new Date().getFullYear()}
                    value={currentEducation.endYear || new Date().getFullYear()}
                    onChange={(e) => setCurrentEducation({ ...currentEducation, endYear: e.target.valueAsNumber || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">描述</label>
                  <textarea
                    value={currentEducation.description || ''}
                    onChange={(e) => setCurrentEducation({ ...currentEducation, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    rows={3}
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-4 mt-4">
                <button
                  onClick={() => setShowEducationForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    const updatedEducation = [...educationList];
                    if (editingEducationId) {
                      // 编辑现有教育经历
                      const index = updatedEducation.findIndex(edu => edu.id === editingEducationId);
                      if (index >= 0) {
                        updatedEducation[index] = currentEducation as Education;
                      }
                    } else {
                      // 添加新的教育经历
                      updatedEducation.push({
                        ...currentEducation,
                        id: Date.now().toString(),
                      } as Education);
                    }
                    setEducationList(updatedEducation);
                    updateUser({ ...user, education: updatedEducation });
                    setShowEducationForm(false);
                  }}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
                >
                  保存教育经历
                </button>
              </div>
            </div>
          )}
          
          {/* 教育经历列表 */}
          <div className="space-y-4">
            {educationList.map((edu) => (
              <div key={edu.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900">{edu.institution}</h4>
                    <p className="text-sm text-gray-600">{edu.degree} · {edu.major}</p>
                    <p className="text-sm text-gray-500">{edu.startYear} - {edu.endYear}</p>
                    {edu.gpa && (
                      <p className="text-sm text-gray-500 mt-1">GPA: {edu.gpa}</p>
                    )}
                    {edu.description && (
                      <p className="text-sm text-gray-600 mt-2">{edu.description}</p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setCurrentEducation(edu);
                        setEditingEducationId(edu.id);
                        setShowEducationForm(true);
                      }}
                      className="px-3 py-1 text-sm bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
                    >
                      编辑
                    </button>
                    <button
                      onClick={() => {
                        const updatedList = educationList.filter(e => e.id !== edu.id);
                        setEducationList(updatedList);
                        updateUser({ ...user, education: updatedList });
                      }}
                      className="px-3 py-1 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      删除
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {educationList.length === 0 && !showEducationForm && (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                <p className="text-gray-500">暂无教育经历，点击上方按钮添加</p>
              </div>
            )}
          </div>
        </div>
        
        {/* 工作经历部分 */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">工作经历</h3>
            <button
              onClick={() => {
                setCurrentExperience({ current: false });
                setEditingExperienceId(null);
                setShowExperienceForm(true);
              }}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              添加工作经历
            </button>
          </div>
          
          {showExperienceForm && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-4">
              <h4 className="text-lg font-medium text-gray-900 mb-4">{editingExperienceId ? '编辑工作经历' : '添加工作经历'}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">公司名称</label>
                  <input
                    type="text"
                    value={currentExperience.company || ''}
                    onChange={(e) => setCurrentExperience({ ...currentExperience, company: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">职位名称</label>
                  <input
                    type="text"
                    value={currentExperience.position || ''}
                    onChange={(e) => setCurrentExperience({ ...currentExperience, position: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">工作地点</label>
                  <input
                    type="text"
                    value={currentExperience.location || ''}
                    onChange={(e) => setCurrentExperience({ ...currentExperience, location: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="currentJob"
                    checked={currentExperience.current || false}
                    onChange={(e) => setCurrentExperience({ ...currentExperience, current: e.target.checked })}
                  />
                  <label htmlFor="currentJob" className="text-sm font-medium text-gray-700">
                    当前在职
                  </label>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">开始日期</label>
                  <input
                    type="month"
                    value={currentExperience.startDate || ''}
                    onChange={(e) => setCurrentExperience({ ...currentExperience, startDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">结束日期</label>
                  <input
                    type="month"
                    value={currentExperience.endDate || ''}
                    onChange={(e) => setCurrentExperience({ ...currentExperience, endDate: e.target.value })}
                    disabled={currentExperience.current}
                    className={`w-full px-3 py-2 border ${currentExperience.current ? 'bg-gray-100 cursor-not-allowed' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">工作描述</label>
                  <textarea
                    value={currentExperience.description || ''}
                    onChange={(e) => setCurrentExperience({ ...currentExperience, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    rows={3}
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-4 mt-4">
                <button
                  onClick={() => setShowExperienceForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    const updatedExperience = [...experienceList];
                    if (editingExperienceId) {
                      // 编辑现有工作经历
                      const index = updatedExperience.findIndex(exp => exp.id === editingExperienceId);
                      if (index >= 0) {
                        updatedExperience[index] = currentExperience as Experience;
                      }
                    } else {
                      // 添加新的工作经历
                      updatedExperience.push({
                        ...currentExperience,
                        id: Date.now().toString(),
                      } as Experience);
                    }
                    setExperienceList(updatedExperience);
                    updateUser({ ...user, experience: updatedExperience });
                    setShowExperienceForm(false);
                  }}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
                >
                  保存工作经历
                </button>
              </div>
            </div>
          )}
          
          {/* 工作经历列表 */}
          <div className="space-y-4">
            {experienceList.map((exp) => (
              <div key={exp.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900">{exp.company}</h4>
                    <p className="text-sm text-gray-600">{exp.position}</p>
                    <p className="text-sm text-gray-500">
                      {exp.location && <span className="mr-2">📍 {exp.location}</span>}
                      {exp.current ? (
                        <span className="text-accent-green-600">当前在职</span>
                      ) : (
                        <span>{exp.startDate} - {exp.endDate}</span>
                      )}
                    </p>
                    {exp.description && (
                      <p className="text-sm text-gray-600 mt-2">{exp.description}</p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setCurrentExperience(exp);
                        setEditingExperienceId(exp.id);
                        setShowExperienceForm(true);
                      }}
                      className="px-3 py-1 text-sm bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
                    >
                      编辑
                    </button>
                    <button
                      onClick={() => {
                        const updatedList = experienceList.filter(e => e.id !== exp.id);
                        setExperienceList(updatedList);
                        updateUser({ ...user, experience: updatedList });
                      }}
                      className="px-3 py-1 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      删除
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {experienceList.length === 0 && !showExperienceForm && (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                <p className="text-gray-500">暂无工作经历，点击上方按钮添加</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
