import React, { useState } from 'react';
import { Search, Download, Eye, TrendingUp, Users, FileText, Award } from 'lucide-react';
import { RelevanceScore, Resume, JobDescription } from '../types';

interface DashboardProps {
  scores: RelevanceScore[];
  resumes: Resume[];
  jobs: JobDescription[];
}

const Dashboard: React.FC<DashboardProps> = ({ scores, resumes, jobs }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState<string>('all');
  const [selectedFit, setSelectedFit] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('score');

  const filteredScores = scores.filter(score => {
    const resume = resumes.find(r => r.id === score.resumeId);
    const job = jobs.find(j => j.id === score.jobId);
    
    const matchesSearch = !searchTerm || 
      (resume?.candidateName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (job?.title.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesJob = selectedJob === 'all' || score.jobId === selectedJob;
    const matchesFit = selectedFit === 'all' || score.fitVerdict === selectedFit;
    
    return matchesSearch && matchesJob && matchesFit;
  });

  const sortedScores = [...filteredScores].sort((a, b) => {
    switch (sortBy) {
      case 'score':
        return b.overallScore - a.overallScore;
      case 'name': {
        const resumeA = resumes.find(r => r.id === a.resumeId);
        const resumeB = resumes.find(r => r.id === b.resumeId);
        return (resumeA?.candidateName || '').localeCompare(resumeB?.candidateName || '');
      }
      case 'date':
        return new Date(b.analysisDate).getTime() - new Date(a.analysisDate).getTime();
      default:
        return 0;
    }
  });

  const stats = {
    totalCandidates: resumes.length,
    totalJobs: jobs.length,
    averageScore: scores.length > 0 ? Math.round(scores.reduce((sum, s) => sum + s.overallScore, 0) / scores.length) : 0,
    highFit: scores.filter(s => s.fitVerdict === 'High').length
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getFitColor = (fit: string) => {
    switch (fit) {
      case 'High':
        return 'text-green-800 bg-green-100';
      case 'Medium':
        return 'text-yellow-800 bg-yellow-100';
      case 'Low':
        return 'text-red-800 bg-red-100';
      default:
        return 'text-gray-800 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Candidates
                </dt>
                <dd className="text-2xl font-bold text-gray-900">
                  {stats.totalCandidates.toLocaleString()}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="h-8 w-8 text-indigo-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Active Jobs
                </dt>
                <dd className="text-2xl font-bold text-gray-900">
                  {stats.totalJobs}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Average Score
                </dt>
                <dd className="text-2xl font-bold text-gray-900">
                  {stats.averageScore}%
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Award className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  High Fit Candidates
                </dt>
                <dd className="text-2xl font-bold text-gray-900">
                  {stats.highFit}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Search candidates or job titles..."
              />
            </div>
          </div>

          <div className="flex space-x-4">
            <select
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Jobs</option>
              {jobs.map(job => (
                <option key={job.id} value={job.id}>{job.title}</option>
              ))}
            </select>

            <select
              value={selectedFit}
              onChange={(e) => setSelectedFit(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Fit Levels</option>
              <option value="High">High Fit</option>
              <option value="Medium">Medium Fit</option>
              <option value="Low">Low Fit</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="score">Sort by Score</option>
              <option value="name">Sort by Name</option>
              <option value="date">Sort by Date</option>
            </select>

            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Resume Analysis Results ({sortedScores.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Candidate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Job Position
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fit Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Skills Match
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Missing Skills
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedScores.map((score) => {
                const resume = resumes.find(r => r.id === score.resumeId);
                const job = jobs.find(j => j.id === score.jobId);
                
                return (
                  <tr key={score.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {resume?.candidateName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {resume?.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {job?.title}
                      </div>
                      <div className="text-sm text-gray-500">
                        {job?.location}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreColor(score.overallScore)}`}>
                        {score.overallScore}%
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getFitColor(score.fitVerdict)}`}>
                        {score.fitVerdict}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {score.breakdown.skillMatch}%
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {score.missingSkills.length > 0 ? (
                          <div className="space-y-1">
                            {score.missingSkills.slice(0, 3).map((skill, idx) => (
                              <span key={idx} className="inline-block bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full mr-1">
                                {skill}
                              </span>
                            ))}
                            {score.missingSkills.length > 3 && (
                              <span className="text-xs text-gray-500">
                                +{score.missingSkills.length - 3} more
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-green-600 text-sm">All skills matched</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Download className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {sortedScores.length === 0 && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No results found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your search criteria or upload more resumes.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;