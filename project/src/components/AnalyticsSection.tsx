import React from 'react';
import { TrendingUp, Users, FileText, MapPin, Award } from 'lucide-react';
import { RelevanceScore, Resume, JobDescription } from '../types';

interface AnalyticsSectionProps {
  scores: RelevanceScore[];
  resumes: Resume[];
  jobs: JobDescription[];
}

const AnalyticsSection: React.FC<AnalyticsSectionProps> = ({ scores, resumes, jobs }) => {
  const calculateAnalytics = () => {
    const totalResumes = resumes.length;
    const totalJobs = jobs.length;
    const averageScore = scores.length > 0 ? Math.round(scores.reduce((sum, s) => sum + s.overallScore, 0) / scores.length) : 0;
    
    const fitBreakdown = {
      High: scores.filter(s => s.fitVerdict === 'High').length,
      Medium: scores.filter(s => s.fitVerdict === 'Medium').length,
      Low: scores.filter(s => s.fitVerdict === 'Low').length,
    };

    const locationBreakdown = jobs.reduce((acc, job) => {
      const jobScores = scores.filter(s => s.jobId === job.id);
      acc[job.location] = (acc[job.location] || 0) + jobScores.length;
      return acc;
    }, {} as Record<string, number>);

    const skillsAnalysis = scores.reduce((acc, score) => {
      score.missingSkills.forEach(skill => {
        acc[skill] = (acc[skill] || 0) + 1;
      });
      return acc;
    }, {} as Record<string, number>);

    const topMissingSkills = Object.entries(skillsAnalysis)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10);

    const scoreDistribution = {
      '90-100': scores.filter(s => s.overallScore >= 90).length,
      '80-89': scores.filter(s => s.overallScore >= 80 && s.overallScore < 90).length,
      '70-79': scores.filter(s => s.overallScore >= 70 && s.overallScore < 80).length,
      '60-69': scores.filter(s => s.overallScore >= 60 && s.overallScore < 70).length,
      '50-59': scores.filter(s => s.overallScore >= 50 && s.overallScore < 60).length,
      'Below 50': scores.filter(s => s.overallScore < 50).length,
    };

    return {
      totalResumes,
      totalJobs,
      averageScore,
      fitBreakdown,
      locationBreakdown,
      topMissingSkills,
      scoreDistribution
    };
  };

  const analytics = calculateAnalytics();

  const getPercentage = (value: number, total: number) => {
    return total > 0 ? Math.round((value / total) * 100) : 0;
  };

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Total Evaluations</p>
              <p className="text-2xl font-bold text-gray-900">{scores.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Average Score</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.averageScore}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Award className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">High Fit Rate</p>
              <p className="text-2xl font-bold text-gray-900">
                {getPercentage(analytics.fitBreakdown.High, scores.length)}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-indigo-600" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-gray-500">Active Positions</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.totalJobs}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Fit Level Distribution */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Fit Level Distribution</h3>
          <div className="space-y-4">
            {Object.entries(analytics.fitBreakdown).map(([level, count]) => (
              <div key={level} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-4 h-4 rounded mr-3 ${
                    level === 'High' ? 'bg-green-500' :
                    level === 'Medium' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}></div>
                  <span className="text-sm font-medium text-gray-700">{level} Fit</span>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-gray-900 mr-3">{count}</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        level === 'High' ? 'bg-green-500' :
                        level === 'Medium' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${getPercentage(count, scores.length)}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500 ml-2">
                    {getPercentage(count, scores.length)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Score Distribution */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Score Distribution</h3>
          <div className="space-y-4">
            {Object.entries(analytics.scoreDistribution).map(([range, count]) => (
              <div key={range} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">{range}%</span>
                <div className="flex items-center">
                  <span className="text-sm text-gray-900 mr-3">{count}</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 bg-blue-500 rounded-full"
                      style={{ width: `${getPercentage(count, scores.length)}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500 ml-2">
                    {getPercentage(count, scores.length)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Location Breakdown */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Applications by Location</h3>
          <div className="space-y-4">
            {Object.entries(analytics.locationBreakdown).map(([location, count]) => (
              <div key={location} className="flex items-center justify-between">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 text-gray-500 mr-2" />
                  <span className="text-sm font-medium text-gray-700">{location}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-gray-900 mr-3">{count}</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 bg-indigo-500 rounded-full"
                      style={{ width: `${getPercentage(count, Object.values(analytics.locationBreakdown).reduce((a, b) => a + b, 0))}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Missing Skills */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Most Common Missing Skills</h3>
          <div className="space-y-3">
            {analytics.topMissingSkills.slice(0, 8).map(([skill, count]) => (
              <div key={skill} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">{skill}</span>
                <div className="flex items-center">
                  <span className="text-sm text-red-600 mr-3">{count} candidates</span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 bg-red-500 rounded-full"
                      style={{ width: `${Math.min(100, (count / scores.length) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Processing Efficiency */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">System Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {scores.length > 0 ? Math.round(scores.reduce((sum, s) => sum + s.processingTime, 0) / scores.length / 1000) : 0}s
            </div>
            <p className="text-sm text-gray-500">Avg Processing Time</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {Math.round((scores.filter(s => s.overallScore >= 70).length / Math.max(scores.length, 1)) * 100)}%
            </div>
            <p className="text-sm text-gray-500">Quality Match Rate</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-600">
              {scores.length}
            </div>
            <p className="text-sm text-gray-500">Total Evaluations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsSection;