import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PostContent: React.FC = () => {
  const navigate = useNavigate();
  
  // 内容类型：简历、岗位或内推
  const [contentType, setContentType] = useState<'resume' | 'job' | 'referral'>('resume');
  
  // 表单数据
  const [formData, setFormData] = useState({
    // 共用字段
    title: '',
    description: '',
    tags: [] as string[],
    
    // 简历字段
    skills: [] as string[],
    experience: '',
    education: '',
    
    // 岗位字段
    company: '',
    location: '',
    salary: '',
    requirements: '',
    benefits: '',
    
    // 内推字段
    referralCompany: '',
    referralJobTitle: '',
    referralLocation: '',
    referralSalary: '',
    referralLink: '',
    referralReward: '',
  });
  
  // 临时输入状态
  const [tagInput, setTagInput] = useState('');
  const [skillInput, setSkillInput] = useState('');
  
  // 状态
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // 添加标签
  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };
  
  // 删除标签
  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };
  
  // 添加技能
  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()]
      }));
      setSkillInput('');
    }
  };
  
  // 删除技能
  const removeSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // 模拟API调用
    setTimeout(() => {
      console.log('发布成功:', {
        contentType,
        ...formData
      });
      navigate('/profile');
      setLoading(false);
    }, 1500);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">发布{contentType === 'resume' ? '简历' : contentType === 'job' ? '岗位' : '内推'}</h1>
      
      <div className="bg-white rounded-lg shadow-md p-8">
        {/* 选择内容类型 */}
        <div className="mb-8">
          <div className="flex border-b border-gray-200">
            <button
              type="button"
              className={`py-3 px-6 border-b-2 font-medium ${contentType === 'resume' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              onClick={() => setContentType('resume')}
            >
              发布简历
            </button>
            <button
              type="button"
              className={`py-3 px-6 border-b-2 font-medium ${contentType === 'job' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              onClick={() => setContentType('job')}
            >
              发布岗位
            </button>
            <button
              type="button"
              className={`py-3 px-6 border-b-2 font-medium ${contentType === 'referral' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              onClick={() => setContentType('referral')}
            >
              发布内推
            </button>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 共用字段 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {contentType === 'resume' ? '简历标题' : '岗位标题'} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder={contentType === 'resume' ? '例如：计算机科学硕士 · 5年全栈开发经验' : '例如：高级前端工程师 · 北京 · 15-25K'}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {contentType === 'resume' ? '个人简介' : '岗位描述'} <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder={contentType === 'resume' ? '介绍您的专业背景、技能和经验...' : '详细描述岗位职责和要求...'}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">标签 <span className="text-red-500">*</span></label>
            <div className="flex items-center space-x-2 mb-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTag()}
                placeholder="输入标签后按回车添加"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={addTag}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
              >
                添加
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="ml-2 text-primary-600 hover:text-primary-800"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          </div>
          
          {/* 简历特有字段 */}
          {contentType === 'resume' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">技能 <span className="text-red-500">*</span></label>
                <div className="flex items-center space-x-2 mb-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    placeholder="输入技能后按回车添加"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
                  >
                    添加
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 bg-accent-green-100 text-accent-green-800 rounded-full text-sm"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="ml-2 text-accent-green-600 hover:text-accent-green-800"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">工作经验</label>
                <textarea
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="描述您的工作经验..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">教育背景</label>
                <textarea
                  name="education"
                  value={formData.education}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="描述您的教育背景..."
                />
              </div>
            </>
          )}
          
          {/* 岗位特有字段 */}
          {contentType === 'job' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">公司名称 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="输入公司名称"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">工作地点 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="例如：北京 · 远程"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">薪资范围</label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="例如：15-25K · 13薪"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">岗位要求</label>
                <textarea
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="描述岗位要求..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">福利待遇</label>
                <textarea
                  name="benefits"
                  value={formData.benefits}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="描述福利待遇..."
                />
              </div>
            </>
          )}
          
          {/* 内推特有字段 */}
          {contentType === 'referral' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">公司名称 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="referralCompany"
                  value={formData.referralCompany}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="输入公司名称"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">职位名称 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="referralJobTitle"
                  value={formData.referralJobTitle}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="例如：高级前端工程师"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">工作地点 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="referralLocation"
                  value={formData.referralLocation}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="例如：北京 · 远程"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">薪资范围</label>
                <input
                  type="text"
                  name="referralSalary"
                  value={formData.referralSalary}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="例如：15-25K · 13薪"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">内推链接 <span className="text-red-500">*</span></label>
                <input
                  type="url"
                  name="referralLink"
                  value={formData.referralLink}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="例如：https://example.com/referral/xxx"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">奖励金额</label>
                <input
                  type="text"
                  name="referralReward"
                  value={formData.referralReward}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="例如：5000元 · 成功入职"
                />
              </div>
            </>
          )}
          
          {/* 提交按钮 */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '发布中...' : `发布${contentType === 'resume' ? '简历' : contentType === 'job' ? '岗位' : '内推'}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostContent;
