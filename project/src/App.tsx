import React, { useState } from 'react';
import Layout from './components/Layout';
import UploadSection from './components/UploadSection';
import Dashboard from './components/Dashboard';
import AnalyticsSection from './components/AnalyticsSection';
import { useResumeSystem } from './hooks/useResumeSystem';

function App() {
  const [activeTab, setActiveTab] = useState('upload');
  const {
    resumes,
    jobs,
    scores,
    uploadStatus,
    handleResumeUpload,
    handleJobUpload,
  } = useResumeSystem();

  const renderContent = () => {
    switch (activeTab) {
      case 'upload':
        return (
          <UploadSection
            onResumeUpload={handleResumeUpload}
            onJobUpload={handleJobUpload}
            uploadStatus={uploadStatus}
            recentUploads={resumes.slice(-10)}
          />
        );
      case 'dashboard':
        return (
          <Dashboard
            scores={scores}
            resumes={resumes}
            jobs={jobs}
          />
        );
      case 'analytics':
        return (
          <AnalyticsSection
            scores={scores}
            resumes={resumes}
            jobs={jobs}
          />
        );
      case 'jobs':
        return (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Job Management</h2>
            <div className="space-y-4">
              {jobs.map(job => (
                <div key={job.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-lg">{job.title}</h3>
                      <p className="text-gray-600">{job.location}</p>
                      <div className="mt-2">
                        <p className="text-sm text-gray-700">
                          <strong>Must-have:</strong> {job.requirements.mustHave.join(', ')}
                        </p>
                        <p className="text-sm text-gray-700">
                          <strong>Experience:</strong> {job.requirements.experience}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      job.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'candidates':
        return (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Candidate Profiles</h2>
            <div className="grid gap-4">
              {resumes.map(resume => (
                <div key={resume.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-lg">{resume.candidateName}</h3>
                      <p className="text-gray-600">{resume.email}</p>
                      <p className="text-sm text-gray-700">
                        <strong>Experience:</strong> {resume.experience} years
                      </p>
                      <p className="text-sm text-gray-700">
                        <strong>Skills:</strong> {resume.skills.join(', ')}
                      </p>
                      <p className="text-sm text-gray-700">
                        <strong>Location:</strong> {resume.location}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      resume.status === 'analyzed' ? 'bg-green-100 text-green-800' :
                      resume.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {resume.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return <div>Content for {activeTab}</div>;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default App;