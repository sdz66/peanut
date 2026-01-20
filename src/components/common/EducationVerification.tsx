import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react';

interface EducationVerificationProps {
  onSubmit?: () => void;
}

const EducationVerification: React.FC<EducationVerificationProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    school: '',
    major: '',
    degree: '学士',
    graduationYear: '',
    graduationMonth: '6',
  });
  
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 模拟 API 调用
    setTimeout(() => {
      setIsSubmitting(false);
      if (onSubmit) {
        onSubmit();
      }
      alert('认证申请已提交，我们将在1-3个工作日内审核');
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">学历认证</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-primary-900 mb-3 sm:mb-4">基本学历信息</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label htmlFor="school" className="block text-sm font-medium text-gray-700 mb-2">
                  毕业院校 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="school"
                  name="school"
                  value={formData.school}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  placeholder="请输入毕业院校名称"
                />
              </div>
              
              <div>
                <label htmlFor="major" className="block text-sm font-medium text-gray-700 mb-2">
                  专业 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="major"
                  name="major"
                  value={formData.major}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  placeholder="请输入专业名称"
                />
              </div>
              
              <div>
                <label htmlFor="degree" className="block text-sm font-medium text-gray-700 mb-2">
                  学位 <span className="text-red-500">*</span>
                </label>
                <select
                  id="degree"
                  name="degree"
                  value={formData.degree}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                >
                  <option value="学士">学士</option>
                  <option value="硕士">硕士</option>
                  <option value="博士">博士</option>
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="graduationYear" className="block text-sm font-medium text-gray-700 mb-2">
                    毕业年份 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    id="graduationYear"
                    name="graduationYear"
                    value={formData.graduationYear}
                    onChange={handleInputChange}
                    required
                    min="1970"
                    max={new Date().getFullYear()}
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                    placeholder="YYYY"
                  />
                </div>
                
                <div>
                  <label htmlFor="graduationMonth" className="block text-sm font-medium text-gray-700 mb-2">
                    毕业月份 <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="graduationMonth"
                    name="graduationMonth"
                    value={formData.graduationMonth}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  >
                    {Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0')).map(month => (
                      <option key={month} value={month}>{month}月</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-accent-cyan-50 border border-accent-cyan-200 rounded-lg p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-accent-cyan-900 mb-3 sm:mb-4">上传证明文件</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-center w-full">
                <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-48 sm:h-64 border-2 border-dashed border-accent-cyan-300 rounded-lg cursor-pointer bg-white hover:bg-accent-cyan-50 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 sm:w-10 sm:h-10 text-accent-cyan-500 mb-3" />
                    <p className="mb-2 text-sm text-accent-cyan-500"><span className="font-semibold">点击上传</span> 或拖拽文件</p>
                    <p className="text-xs text-accent-cyan-400">支持 JPG, PNG, PDF 格式 (最大 5MB)</p>
                  </div>
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".jpg,.jpeg,.png,.pdf"
                  />
                </label>
              </div>
              
              {files.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">已选择文件:</h3>
                  <ul className="space-y-2">
                    {files.map((file, index) => (
                      <li key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center">
                          <CheckCircle2 className="w-5 h-5 text-green-500 mr-2" />
                          <span className="text-sm text-gray-700 truncate max-w-xs">{file.name}</span>
                        </div>
                        <span className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-yellow-800">
              请确保上传的文件清晰可辨，否则可能导致审核不通过。我们会严格保护您的个人信息，审核完成后将立即删除您的文件。
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto px-4 py-2 sm:px-6 sm:py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-4 py-2 sm:px-6 sm:py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? '提交中...' : '提交认证'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EducationVerification;
