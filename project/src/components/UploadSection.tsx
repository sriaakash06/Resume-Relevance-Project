import React, { useCallback, useState } from 'react';
import { Upload, FileText, Briefcase, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { Resume, JobDescription } from '../types';

interface UploadSectionProps {
  onResumeUpload: (files: FileList) => void;
  onJobUpload: (job: JobDescription) => void;
  uploadStatus: 'idle' | 'uploading' | 'success' | 'error';
  recentUploads: Resume[];
}

const UploadSection: React.FC<UploadSectionProps> = ({
  onResumeUpload,
  onJobUpload,
  uploadStatus,
  recentUploads
}) => {
  const [dragOver, setDragOver] = useState(false);
  const [jobForm, setJobForm] = useState<{
    title: string;
    company: string;
    location: JobDescription['location'];
    mustHave: string;
    goodToHave: string;
    experience: string;
    qualifications: string;
    certifications: string;
    description: string;
  }>({
    title: '',
    company: 'Innomatics Research Labs',
    location: 'Hyderabad',
    mustHave: '',
    goodToHave: '',
    experience: '',
    qualifications: '',
    certifications: '',
    description: ''
  });

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onResumeUpload(files);
    }
  }, [onResumeUpload]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      onResumeUpload(files);
    }
  };

  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const job: JobDescription = {
      id: Date.now().toString(),
      title: jobForm.title,
      company: jobForm.company,
      location: jobForm.location,
      uploadDate: new Date().toISOString(),
      requirements: {
        mustHave: jobForm.mustHave.split(',').map(s => s.trim()).filter(Boolean),
        goodToHave: jobForm.goodToHave.split(',').map(s => s.trim()).filter(Boolean),
        experience: jobForm.experience,
        qualifications: jobForm.qualifications.split(',').map(s => s.trim()).filter(Boolean),
        certifications: jobForm.certifications.split(',').map(s => s.trim()).filter(Boolean),
      },
      description: jobForm.description,
      status: 'active'
    };
    onJobUpload(job);
    setJobForm({
      title: '',
      company: 'Innomatics Research Labs',
      location: 'Hyderabad',
      mustHave: '',
      goodToHave: '',
      experience: '',
      qualifications: '',
      certifications: '',
      description: ''
    });
  };

  const getStatusIcon = (status: typeof uploadStatus) => {
    switch (status) {
      case 'uploading':
        return <Clock className="w-5 h-5 text-blue-500 animate-spin" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Resume Upload */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3 mb-6">
            <FileText className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">Upload Resumes</h2>
            {getStatusIcon(uploadStatus)}
          </div>

          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragOver
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Drop resume files here
            </h3>
            <p className="text-gray-500 mb-4">
              Support for PDF and DOCX files up to 10MB each
            </p>
            <input
              type="file"
              multiple
              accept=".pdf,.docx"
              onChange={handleFileSelect}
              className="hidden"
              id="resume-upload"
            />
            <label
              htmlFor="resume-upload"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
            >
              Browse Files
            </label>
          </div>

          {recentUploads.length > 0 && (
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-900 mb-3">Recent Uploads</h4>
              <div className="space-y-2">
                {recentUploads.slice(0, 5).map((resume) => (
                  <div key={resume.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-4 h-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{resume.fileName}</p>
                        <p className="text-xs text-gray-500">{resume.candidateName}</p>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      resume.status === 'analyzed' ? 'bg-green-100 text-green-800' :
                      resume.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      resume.status === 'error' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {resume.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Job Description Upload */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Briefcase className="w-6 h-6 text-indigo-600" />
            <h2 className="text-xl font-semibold text-gray-900">Add Job Requirements</h2>
          </div>

          <form onSubmit={handleJobSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Title
              </label>
              <input
                type="text"
                value={jobForm.title}
                onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="e.g., Data Scientist, Full Stack Developer"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <select
                value={jobForm.location}
                onChange={(e) => setJobForm({ ...jobForm, location: e.target.value as JobDescription['location'] })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="Hyderabad">Hyderabad</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Pune">Pune</option>
                <option value="Delhi NCR">Delhi NCR</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Must-Have Skills
              </label>
              <input
                type="text"
                value={jobForm.mustHave}
                onChange={(e) => setJobForm({ ...jobForm, mustHave: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Python, Machine Learning, SQL (comma separated)"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Good-to-Have Skills
              </label>
              <input
                type="text"
                value={jobForm.goodToHave}
                onChange={(e) => setJobForm({ ...jobForm, goodToHave: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="AWS, Docker, React (comma separated)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Experience Required
              </label>
              <input
                type="text"
                value={jobForm.experience}
                onChange={(e) => setJobForm({ ...jobForm, experience: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="2-4 years"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Required Qualifications
              </label>
              <input
                type="text"
                value={jobForm.qualifications}
                onChange={(e) => setJobForm({ ...jobForm, qualifications: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Bachelor's in CS, Master's preferred (comma separated)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Description
              </label>
              <textarea
                value={jobForm.description}
                onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Brief job description..."
              />
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Create Job Requirement
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadSection;